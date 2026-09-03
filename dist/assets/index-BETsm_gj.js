const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/Login-C0EbQuxP.js","assets/auth-DG8t7l1T.js","assets/AppLayout-DoPsbHrD.js","assets/projects-Di8FQ2-e.js","assets/client-ByebM_ga.js","assets/books-BPNOyfK_.js","assets/studies-Bm_QPlu9.js","assets/todos-DNgqlMiN.js","assets/quotes-DV0VPpyb.js","assets/Dashboard-Did4g0Db.js","assets/ProgressBar-BoNq4U3B.js","assets/Projects-CQupzNT2.js","assets/StatusBadge-DT7fJerq.js","assets/ProjectDetail-Mu5My18C.js","assets/Books-Ch7B0hMB.js","assets/BookDetail-DuwK6vLC.js","assets/BookReader-B4gkrD9r.js","assets/BookReader-DNMWzGmA.css","assets/Studies-C7H7Y65n.js","assets/StudyDetail-BT4O6KGB.js","assets/Todos-DQI_Fnv1.js","assets/Frases-BzZy8rk9.js"])))=>i.map(i=>d[i]);
(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))r(s);new MutationObserver(s=>{for(const i of s)if(i.type==="childList")for(const o of i.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&r(o)}).observe(document,{childList:!0,subtree:!0});function n(s){const i={};return s.integrity&&(i.integrity=s.integrity),s.referrerPolicy&&(i.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?i.credentials="include":s.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function r(s){if(s.ep)return;s.ep=!0;const i=n(s);fetch(s.href,i)}})();/**
* @vue/shared v3.5.32
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function hi(e){const t=Object.create(null);for(const n of e.split(","))t[n]=1;return n=>n in t}const ce={},mn=[],ot=()=>{},Da=()=>!1,Jr=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&(e.charCodeAt(2)>122||e.charCodeAt(2)<97),Yr=e=>e.startsWith("onUpdate:"),_e=Object.assign,pi=(e,t)=>{const n=e.indexOf(t);n>-1&&e.splice(n,1)},fu=Object.prototype.hasOwnProperty,re=(e,t)=>fu.call(e,t),B=Array.isArray,_n=e=>or(e)==="[object Map]",Xr=e=>or(e)==="[object Set]",Yi=e=>or(e)==="[object Date]",G=e=>typeof e=="function",he=e=>typeof e=="string",He=e=>typeof e=="symbol",se=e=>e!==null&&typeof e=="object",La=e=>(se(e)||G(e))&&G(e.then)&&G(e.catch),xa=Object.prototype.toString,or=e=>xa.call(e),du=e=>or(e).slice(8,-1),Ma=e=>or(e)==="[object Object]",Qr=e=>he(e)&&e!=="NaN"&&e[0]!=="-"&&""+parseInt(e,10)===e,Un=hi(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),Zr=e=>{const t=Object.create(null);return(n=>t[n]||(t[n]=e(n)))},hu=/-\w/g,Re=Zr(e=>e.replace(hu,t=>t.slice(1).toUpperCase())),pu=/\B([A-Z])/g,jt=Zr(e=>e.replace(pu,"-$1").toLowerCase()),es=Zr(e=>e.charAt(0).toUpperCase()+e.slice(1)),vs=Zr(e=>e?`on${es(e)}`:""),it=(e,t)=>!Object.is(e,t),Ir=(e,...t)=>{for(let n=0;n<e.length;n++)e[n](...t)},Ua=(e,t,n,r=!1)=>{Object.defineProperty(e,t,{configurable:!0,enumerable:!1,writable:r,value:n})},ts=e=>{const t=parseFloat(e);return isNaN(t)?e:t},gu=e=>{const t=he(e)?Number(e):NaN;return isNaN(t)?e:t};let Xi;const ns=()=>Xi||(Xi=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function gi(e){if(B(e)){const t={};for(let n=0;n<e.length;n++){const r=e[n],s=he(r)?yu(r):gi(r);if(s)for(const i in s)t[i]=s[i]}return t}else if(he(e)||se(e))return e}const mu=/;(?![^(]*\))/g,_u=/:([^]+)/,vu=/\/\*[^]*?\*\//g;function yu(e){const t={};return e.replace(vu,"").split(mu).forEach(n=>{if(n){const r=n.split(_u);r.length>1&&(t[r[0].trim()]=r[1].trim())}}),t}function mi(e){let t="";if(he(e))t=e;else if(B(e))for(let n=0;n<e.length;n++){const r=mi(e[n]);r&&(t+=r+" ")}else if(se(e))for(const n in e)e[n]&&(t+=n+" ");return t.trim()}const bu="itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly",Eu=hi(bu);function Fa(e){return!!e||e===""}function Iu(e,t){if(e.length!==t.length)return!1;let n=!0;for(let r=0;n&&r<e.length;r++)n=ar(e[r],t[r]);return n}function ar(e,t){if(e===t)return!0;let n=Yi(e),r=Yi(t);if(n||r)return n&&r?e.getTime()===t.getTime():!1;if(n=He(e),r=He(t),n||r)return e===t;if(n=B(e),r=B(t),n||r)return n&&r?Iu(e,t):!1;if(n=se(e),r=se(t),n||r){if(!n||!r)return!1;const s=Object.keys(e).length,i=Object.keys(t).length;if(s!==i)return!1;for(const o in e){const a=e.hasOwnProperty(o),c=t.hasOwnProperty(o);if(a&&!c||!a&&c||!ar(e[o],t[o]))return!1}}return String(e)===String(t)}function wu(e,t){return e.findIndex(n=>ar(n,t))}const Ba=e=>!!(e&&e.__v_isRef===!0),Su=e=>he(e)?e:e==null?"":B(e)||se(e)&&(e.toString===xa||!G(e.toString))?Ba(e)?Su(e.value):JSON.stringify(e,Va,2):String(e),Va=(e,t)=>Ba(t)?Va(e,t.value):_n(t)?{[`Map(${t.size})`]:[...t.entries()].reduce((n,[r,s],i)=>(n[ys(r,i)+" =>"]=s,n),{})}:Xr(t)?{[`Set(${t.size})`]:[...t.values()].map(n=>ys(n))}:He(t)?ys(t):se(t)&&!B(t)&&!Ma(t)?String(t):t,ys=(e,t="")=>{var n;return He(e)?`Symbol(${(n=e.description)!=null?n:t})`:e};/**
* @vue/reactivity v3.5.32
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let ye;class Ha{constructor(t=!1){this.detached=t,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this.__v_skip=!0,this.parent=ye,!t&&ye&&(this.index=(ye.scopes||(ye.scopes=[])).push(this)-1)}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let t,n;if(this.scopes)for(t=0,n=this.scopes.length;t<n;t++)this.scopes[t].pause();for(t=0,n=this.effects.length;t<n;t++)this.effects[t].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let t,n;if(this.scopes)for(t=0,n=this.scopes.length;t<n;t++)this.scopes[t].resume();for(t=0,n=this.effects.length;t<n;t++)this.effects[t].resume()}}run(t){if(this._active){const n=ye;try{return ye=this,t()}finally{ye=n}}}on(){++this._on===1&&(this.prevScope=ye,ye=this)}off(){this._on>0&&--this._on===0&&(ye=this.prevScope,this.prevScope=void 0)}stop(t){if(this._active){this._active=!1;let n,r;for(n=0,r=this.effects.length;n<r;n++)this.effects[n].stop();for(this.effects.length=0,n=0,r=this.cleanups.length;n<r;n++)this.cleanups[n]();if(this.cleanups.length=0,this.scopes){for(n=0,r=this.scopes.length;n<r;n++)this.scopes[n].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!t){const s=this.parent.scopes.pop();s&&s!==this&&(this.parent.scopes[this.index]=s,s.index=this.index)}this.parent=void 0}}}function ja(e){return new Ha(e)}function $a(){return ye}function Tu(e,t=!1){ye&&ye.cleanups.push(e)}let ue;const bs=new WeakSet;class Wa{constructor(t){this.fn=t,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,ye&&ye.active&&ye.effects.push(this)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,bs.has(this)&&(bs.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||Ga(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,Qi(this),za(this);const t=ue,n=We;ue=this,We=!0;try{return this.fn()}finally{qa(this),ue=t,We=n,this.flags&=-3}}stop(){if(this.flags&1){for(let t=this.deps;t;t=t.nextDep)yi(t);this.deps=this.depsTail=void 0,Qi(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?bs.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){Hs(this)&&this.run()}get dirty(){return Hs(this)}}let Ka=0,Fn,Bn;function Ga(e,t=!1){if(e.flags|=8,t){e.next=Bn,Bn=e;return}e.next=Fn,Fn=e}function _i(){Ka++}function vi(){if(--Ka>0)return;if(Bn){let t=Bn;for(Bn=void 0;t;){const n=t.next;t.next=void 0,t.flags&=-9,t=n}}let e;for(;Fn;){let t=Fn;for(Fn=void 0;t;){const n=t.next;if(t.next=void 0,t.flags&=-9,t.flags&1)try{t.trigger()}catch(r){e||(e=r)}t=n}}if(e)throw e}function za(e){for(let t=e.deps;t;t=t.nextDep)t.version=-1,t.prevActiveLink=t.dep.activeLink,t.dep.activeLink=t}function qa(e){let t,n=e.depsTail,r=n;for(;r;){const s=r.prevDep;r.version===-1?(r===n&&(n=s),yi(r),Au(r)):t=r,r.dep.activeLink=r.prevActiveLink,r.prevActiveLink=void 0,r=s}e.deps=t,e.depsTail=n}function Hs(e){for(let t=e.deps;t;t=t.nextDep)if(t.dep.version!==t.version||t.dep.computed&&(Ja(t.dep.computed)||t.dep.version!==t.version))return!0;return!!e._dirty}function Ja(e){if(e.flags&4&&!(e.flags&16)||(e.flags&=-17,e.globalVersion===qn)||(e.globalVersion=qn,!e.isSSR&&e.flags&128&&(!e.deps&&!e._dirty||!Hs(e))))return;e.flags|=2;const t=e.dep,n=ue,r=We;ue=e,We=!0;try{za(e);const s=e.fn(e._value);(t.version===0||it(s,e._value))&&(e.flags|=128,e._value=s,t.version++)}catch(s){throw t.version++,s}finally{ue=n,We=r,qa(e),e.flags&=-3}}function yi(e,t=!1){const{dep:n,prevSub:r,nextSub:s}=e;if(r&&(r.nextSub=s,e.prevSub=void 0),s&&(s.prevSub=r,e.nextSub=void 0),n.subs===e&&(n.subs=r,!r&&n.computed)){n.computed.flags&=-5;for(let i=n.computed.deps;i;i=i.nextDep)yi(i,!0)}!t&&!--n.sc&&n.map&&n.map.delete(n.key)}function Au(e){const{prevDep:t,nextDep:n}=e;t&&(t.nextDep=n,e.prevDep=void 0),n&&(n.prevDep=t,e.nextDep=void 0)}let We=!0;const Ya=[];function Et(){Ya.push(We),We=!1}function It(){const e=Ya.pop();We=e===void 0?!0:e}function Qi(e){const{cleanup:t}=e;if(e.cleanup=void 0,t){const n=ue;ue=void 0;try{t()}finally{ue=n}}}let qn=0;class Cu{constructor(t,n){this.sub=t,this.dep=n,this.version=n.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}}class bi{constructor(t){this.computed=t,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(t){if(!ue||!We||ue===this.computed)return;let n=this.activeLink;if(n===void 0||n.sub!==ue)n=this.activeLink=new Cu(ue,this),ue.deps?(n.prevDep=ue.depsTail,ue.depsTail.nextDep=n,ue.depsTail=n):ue.deps=ue.depsTail=n,Xa(n);else if(n.version===-1&&(n.version=this.version,n.nextDep)){const r=n.nextDep;r.prevDep=n.prevDep,n.prevDep&&(n.prevDep.nextDep=r),n.prevDep=ue.depsTail,n.nextDep=void 0,ue.depsTail.nextDep=n,ue.depsTail=n,ue.deps===n&&(ue.deps=r)}return n}trigger(t){this.version++,qn++,this.notify(t)}notify(t){_i();try{for(let n=this.subs;n;n=n.prevSub)n.sub.notify()&&n.sub.dep.notify()}finally{vi()}}}function Xa(e){if(e.dep.sc++,e.sub.flags&4){const t=e.dep.computed;if(t&&!e.dep.subs){t.flags|=20;for(let r=t.deps;r;r=r.nextDep)Xa(r)}const n=e.dep.subs;n!==e&&(e.prevSub=n,n&&(n.nextSub=e)),e.dep.subs=e}}const Nr=new WeakMap,sn=Symbol(""),js=Symbol(""),Jn=Symbol("");function be(e,t,n){if(We&&ue){let r=Nr.get(e);r||Nr.set(e,r=new Map);let s=r.get(n);s||(r.set(n,s=new bi),s.map=r,s.key=n),s.track()}}function pt(e,t,n,r,s,i){const o=Nr.get(e);if(!o){qn++;return}const a=c=>{c&&c.trigger()};if(_i(),t==="clear")o.forEach(a);else{const c=B(e),l=c&&Qr(n);if(c&&n==="length"){const u=Number(r);o.forEach((f,p)=>{(p==="length"||p===Jn||!He(p)&&p>=u)&&a(f)})}else switch((n!==void 0||o.has(void 0))&&a(o.get(n)),l&&a(o.get(Jn)),t){case"add":c?l&&a(o.get("length")):(a(o.get(sn)),_n(e)&&a(o.get(js)));break;case"delete":c||(a(o.get(sn)),_n(e)&&a(o.get(js)));break;case"set":_n(e)&&a(o.get(sn));break}}vi()}function Ru(e,t){const n=Nr.get(e);return n&&n.get(t)}function dn(e){const t=Q(e);return t===e?t:(be(t,"iterate",Jn),xe(e)?t:t.map(Ge))}function rs(e){return be(e=Q(e),"iterate",Jn),e}function nt(e,t){return wt(e)?Sn(yt(e)?Ge(t):t):Ge(t)}const Pu={__proto__:null,[Symbol.iterator](){return Es(this,Symbol.iterator,e=>nt(this,e))},concat(...e){return dn(this).concat(...e.map(t=>B(t)?dn(t):t))},entries(){return Es(this,"entries",e=>(e[1]=nt(this,e[1]),e))},every(e,t){return lt(this,"every",e,t,void 0,arguments)},filter(e,t){return lt(this,"filter",e,t,n=>n.map(r=>nt(this,r)),arguments)},find(e,t){return lt(this,"find",e,t,n=>nt(this,n),arguments)},findIndex(e,t){return lt(this,"findIndex",e,t,void 0,arguments)},findLast(e,t){return lt(this,"findLast",e,t,n=>nt(this,n),arguments)},findLastIndex(e,t){return lt(this,"findLastIndex",e,t,void 0,arguments)},forEach(e,t){return lt(this,"forEach",e,t,void 0,arguments)},includes(...e){return Is(this,"includes",e)},indexOf(...e){return Is(this,"indexOf",e)},join(e){return dn(this).join(e)},lastIndexOf(...e){return Is(this,"lastIndexOf",e)},map(e,t){return lt(this,"map",e,t,void 0,arguments)},pop(){return On(this,"pop")},push(...e){return On(this,"push",e)},reduce(e,...t){return Zi(this,"reduce",e,t)},reduceRight(e,...t){return Zi(this,"reduceRight",e,t)},shift(){return On(this,"shift")},some(e,t){return lt(this,"some",e,t,void 0,arguments)},splice(...e){return On(this,"splice",e)},toReversed(){return dn(this).toReversed()},toSorted(e){return dn(this).toSorted(e)},toSpliced(...e){return dn(this).toSpliced(...e)},unshift(...e){return On(this,"unshift",e)},values(){return Es(this,"values",e=>nt(this,e))}};function Es(e,t,n){const r=rs(e),s=r[t]();return r!==e&&!xe(e)&&(s._next=s.next,s.next=()=>{const i=s._next();return i.done||(i.value=n(i.value)),i}),s}const Ou=Array.prototype;function lt(e,t,n,r,s,i){const o=rs(e),a=o!==e&&!xe(e),c=o[t];if(c!==Ou[t]){const f=c.apply(e,i);return a?Ge(f):f}let l=n;o!==e&&(a?l=function(f,p){return n.call(this,nt(e,f),p,e)}:n.length>2&&(l=function(f,p){return n.call(this,f,p,e)}));const u=c.call(o,l,r);return a&&s?s(u):u}function Zi(e,t,n,r){const s=rs(e),i=s!==e&&!xe(e);let o=n,a=!1;s!==e&&(i?(a=r.length===0,o=function(l,u,f){return a&&(a=!1,l=nt(e,l)),n.call(this,l,nt(e,u),f,e)}):n.length>3&&(o=function(l,u,f){return n.call(this,l,u,f,e)}));const c=s[t](o,...r);return a?nt(e,c):c}function Is(e,t,n){const r=Q(e);be(r,"iterate",Jn);const s=r[t](...n);return(s===-1||s===!1)&&ss(n[0])?(n[0]=Q(n[0]),r[t](...n)):s}function On(e,t,n=[]){Et(),_i();const r=Q(e)[t].apply(e,n);return vi(),It(),r}const Nu=hi("__proto__,__v_isRef,__isVue"),Qa=new Set(Object.getOwnPropertyNames(Symbol).filter(e=>e!=="arguments"&&e!=="caller").map(e=>Symbol[e]).filter(He));function ku(e){He(e)||(e=String(e));const t=Q(this);return be(t,"has",e),t.hasOwnProperty(e)}class Za{constructor(t=!1,n=!1){this._isReadonly=t,this._isShallow=n}get(t,n,r){if(n==="__v_skip")return t.__v_skip;const s=this._isReadonly,i=this._isShallow;if(n==="__v_isReactive")return!s;if(n==="__v_isReadonly")return s;if(n==="__v_isShallow")return i;if(n==="__v_raw")return r===(s?i?ju:rc:i?nc:tc).get(t)||Object.getPrototypeOf(t)===Object.getPrototypeOf(r)?t:void 0;const o=B(t);if(!s){let c;if(o&&(c=Pu[n]))return c;if(n==="hasOwnProperty")return ku}const a=Reflect.get(t,n,de(t)?t:r);if((He(n)?Qa.has(n):Nu(n))||(s||be(t,"get",n),i))return a;if(de(a)){const c=o&&Qr(n)?a:a.value;return s&&se(c)?Ws(c):c}return se(a)?s?Ws(a):cr(a):a}}class ec extends Za{constructor(t=!1){super(!1,t)}set(t,n,r,s){let i=t[n];const o=B(t)&&Qr(n);if(!this._isShallow){const l=wt(i);if(!xe(r)&&!wt(r)&&(i=Q(i),r=Q(r)),!o&&de(i)&&!de(r))return l||(i.value=r),!0}const a=o?Number(n)<t.length:re(t,n),c=Reflect.set(t,n,r,de(t)?t:s);return t===Q(s)&&(a?it(r,i)&&pt(t,"set",n,r):pt(t,"add",n,r)),c}deleteProperty(t,n){const r=re(t,n);t[n];const s=Reflect.deleteProperty(t,n);return s&&r&&pt(t,"delete",n,void 0),s}has(t,n){const r=Reflect.has(t,n);return(!He(n)||!Qa.has(n))&&be(t,"has",n),r}ownKeys(t){return be(t,"iterate",B(t)?"length":sn),Reflect.ownKeys(t)}}class Du extends Za{constructor(t=!1){super(!0,t)}set(t,n){return!0}deleteProperty(t,n){return!0}}const Lu=new ec,xu=new Du,Mu=new ec(!0);const $s=e=>e,vr=e=>Reflect.getPrototypeOf(e);function Uu(e,t,n){return function(...r){const s=this.__v_raw,i=Q(s),o=_n(i),a=e==="entries"||e===Symbol.iterator&&o,c=e==="keys"&&o,l=s[e](...r),u=n?$s:t?Sn:Ge;return!t&&be(i,"iterate",c?js:sn),_e(Object.create(l),{next(){const{value:f,done:p}=l.next();return p?{value:f,done:p}:{value:a?[u(f[0]),u(f[1])]:u(f),done:p}}})}}function yr(e){return function(...t){return e==="delete"?!1:e==="clear"?void 0:this}}function Fu(e,t){const n={get(s){const i=this.__v_raw,o=Q(i),a=Q(s);e||(it(s,a)&&be(o,"get",s),be(o,"get",a));const{has:c}=vr(o),l=t?$s:e?Sn:Ge;if(c.call(o,s))return l(i.get(s));if(c.call(o,a))return l(i.get(a));i!==o&&i.get(s)},get size(){const s=this.__v_raw;return!e&&be(Q(s),"iterate",sn),s.size},has(s){const i=this.__v_raw,o=Q(i),a=Q(s);return e||(it(s,a)&&be(o,"has",s),be(o,"has",a)),s===a?i.has(s):i.has(s)||i.has(a)},forEach(s,i){const o=this,a=o.__v_raw,c=Q(a),l=t?$s:e?Sn:Ge;return!e&&be(c,"iterate",sn),a.forEach((u,f)=>s.call(i,l(u),l(f),o))}};return _e(n,e?{add:yr("add"),set:yr("set"),delete:yr("delete"),clear:yr("clear")}:{add(s){const i=Q(this),o=vr(i),a=Q(s),c=!t&&!xe(s)&&!wt(s)?a:s;return o.has.call(i,c)||it(s,c)&&o.has.call(i,s)||it(a,c)&&o.has.call(i,a)||(i.add(c),pt(i,"add",c,c)),this},set(s,i){!t&&!xe(i)&&!wt(i)&&(i=Q(i));const o=Q(this),{has:a,get:c}=vr(o);let l=a.call(o,s);l||(s=Q(s),l=a.call(o,s));const u=c.call(o,s);return o.set(s,i),l?it(i,u)&&pt(o,"set",s,i):pt(o,"add",s,i),this},delete(s){const i=Q(this),{has:o,get:a}=vr(i);let c=o.call(i,s);c||(s=Q(s),c=o.call(i,s)),a&&a.call(i,s);const l=i.delete(s);return c&&pt(i,"delete",s,void 0),l},clear(){const s=Q(this),i=s.size!==0,o=s.clear();return i&&pt(s,"clear",void 0,void 0),o}}),["keys","values","entries",Symbol.iterator].forEach(s=>{n[s]=Uu(s,e,t)}),n}function Ei(e,t){const n=Fu(e,t);return(r,s,i)=>s==="__v_isReactive"?!e:s==="__v_isReadonly"?e:s==="__v_raw"?r:Reflect.get(re(n,s)&&s in r?n:r,s,i)}const Bu={get:Ei(!1,!1)},Vu={get:Ei(!1,!0)},Hu={get:Ei(!0,!1)};const tc=new WeakMap,nc=new WeakMap,rc=new WeakMap,ju=new WeakMap;function $u(e){switch(e){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function Wu(e){return e.__v_skip||!Object.isExtensible(e)?0:$u(du(e))}function cr(e){return wt(e)?e:Ii(e,!1,Lu,Bu,tc)}function sc(e){return Ii(e,!1,Mu,Vu,nc)}function Ws(e){return Ii(e,!0,xu,Hu,rc)}function Ii(e,t,n,r,s){if(!se(e)||e.__v_raw&&!(t&&e.__v_isReactive))return e;const i=Wu(e);if(i===0)return e;const o=s.get(e);if(o)return o;const a=new Proxy(e,i===2?r:n);return s.set(e,a),a}function yt(e){return wt(e)?yt(e.__v_raw):!!(e&&e.__v_isReactive)}function wt(e){return!!(e&&e.__v_isReadonly)}function xe(e){return!!(e&&e.__v_isShallow)}function ss(e){return e?!!e.__v_raw:!1}function Q(e){const t=e&&e.__v_raw;return t?Q(t):e}function wi(e){return!re(e,"__v_skip")&&Object.isExtensible(e)&&Ua(e,"__v_skip",!0),e}const Ge=e=>se(e)?cr(e):e,Sn=e=>se(e)?Ws(e):e;function de(e){return e?e.__v_isRef===!0:!1}function Si(e){return ic(e,!1)}function Ku(e){return ic(e,!0)}function ic(e,t){return de(e)?e:new Gu(e,t)}class Gu{constructor(t,n){this.dep=new bi,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=n?t:Q(t),this._value=n?t:Ge(t),this.__v_isShallow=n}get value(){return this.dep.track(),this._value}set value(t){const n=this._rawValue,r=this.__v_isShallow||xe(t)||wt(t);t=r?t:Q(t),it(t,n)&&(this._rawValue=t,this._value=r?t:Ge(t),this.dep.trigger())}}function on(e){return de(e)?e.value:e}const zu={get:(e,t,n)=>t==="__v_raw"?e:on(Reflect.get(e,t,n)),set:(e,t,n,r)=>{const s=e[t];return de(s)&&!de(n)?(s.value=n,!0):Reflect.set(e,t,n,r)}};function oc(e){return yt(e)?e:new Proxy(e,zu)}function qu(e){const t=B(e)?new Array(e.length):{};for(const n in e)t[n]=Yu(e,n);return t}class Ju{constructor(t,n,r){this._object=t,this._defaultValue=r,this.__v_isRef=!0,this._value=void 0,this._key=He(n)?n:String(n),this._raw=Q(t);let s=!0,i=t;if(!B(t)||He(this._key)||!Qr(this._key))do s=!ss(i)||xe(i);while(s&&(i=i.__v_raw));this._shallow=s}get value(){let t=this._object[this._key];return this._shallow&&(t=on(t)),this._value=t===void 0?this._defaultValue:t}set value(t){if(this._shallow&&de(this._raw[this._key])){const n=this._object[this._key];if(de(n)){n.value=t;return}}this._object[this._key]=t}get dep(){return Ru(this._raw,this._key)}}function Yu(e,t,n){return new Ju(e,t,n)}class Xu{constructor(t,n,r){this.fn=t,this.setter=n,this._value=void 0,this.dep=new bi(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=qn-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!n,this.isSSR=r}notify(){if(this.flags|=16,!(this.flags&8)&&ue!==this)return Ga(this,!0),!0}get value(){const t=this.dep.track();return Ja(this),t&&(t.version=this.dep.version),this._value}set value(t){this.setter&&this.setter(t)}}function Qu(e,t,n=!1){let r,s;return G(e)?r=e:(r=e.get,s=e.set),new Xu(r,s,n)}const br={},kr=new WeakMap;let Qt;function Zu(e,t=!1,n=Qt){if(n){let r=kr.get(n);r||kr.set(n,r=[]),r.push(e)}}function ef(e,t,n=ce){const{immediate:r,deep:s,once:i,scheduler:o,augmentJob:a,call:c}=n,l=k=>s?k:xe(k)||s===!1||s===0?gt(k,1):gt(k);let u,f,p,m,I=!1,w=!1;if(de(e)?(f=()=>e.value,I=xe(e)):yt(e)?(f=()=>l(e),I=!0):B(e)?(w=!0,I=e.some(k=>yt(k)||xe(k)),f=()=>e.map(k=>{if(de(k))return k.value;if(yt(k))return l(k);if(G(k))return c?c(k,2):k()})):G(e)?t?f=c?()=>c(e,2):e:f=()=>{if(p){Et();try{p()}finally{It()}}const k=Qt;Qt=u;try{return c?c(e,3,[m]):e(m)}finally{Qt=k}}:f=ot,t&&s){const k=f,H=s===!0?1/0:s;f=()=>gt(k(),H)}const M=$a(),x=()=>{u.stop(),M&&M.active&&pi(M.effects,u)};if(i&&t){const k=t;t=(...H)=>{k(...H),x()}}let A=w?new Array(e.length).fill(br):br;const D=k=>{if(!(!(u.flags&1)||!u.dirty&&!k))if(t){const H=u.run();if(s||I||(w?H.some((Z,q)=>it(Z,A[q])):it(H,A))){p&&p();const Z=Qt;Qt=u;try{const q=[H,A===br?void 0:w&&A[0]===br?[]:A,m];A=H,c?c(t,3,q):t(...q)}finally{Qt=Z}}}else u.run()};return a&&a(D),u=new Wa(f),u.scheduler=o?()=>o(D,!1):D,m=k=>Zu(k,!1,u),p=u.onStop=()=>{const k=kr.get(u);if(k){if(c)c(k,4);else for(const H of k)H();kr.delete(u)}},t?r?D(!0):A=u.run():o?o(D.bind(null,!0),!0):u.run(),x.pause=u.pause.bind(u),x.resume=u.resume.bind(u),x.stop=x,x}function gt(e,t=1/0,n){if(t<=0||!se(e)||e.__v_skip||(n=n||new Map,(n.get(e)||0)>=t))return e;if(n.set(e,t),t--,de(e))gt(e.value,t,n);else if(B(e))for(let r=0;r<e.length;r++)gt(e[r],t,n);else if(Xr(e)||_n(e))e.forEach(r=>{gt(r,t,n)});else if(Ma(e)){for(const r in e)gt(e[r],t,n);for(const r of Object.getOwnPropertySymbols(e))Object.prototype.propertyIsEnumerable.call(e,r)&&gt(e[r],t,n)}return e}/**
* @vue/runtime-core v3.5.32
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function lr(e,t,n,r){try{return r?e(...r):e()}catch(s){is(s,t,n)}}function ze(e,t,n,r){if(G(e)){const s=lr(e,t,n,r);return s&&La(s)&&s.catch(i=>{is(i,t,n)}),s}if(B(e)){const s=[];for(let i=0;i<e.length;i++)s.push(ze(e[i],t,n,r));return s}}function is(e,t,n,r=!0){const s=t?t.vnode:null,{errorHandler:i,throwUnhandledErrorInProduction:o}=t&&t.appContext.config||ce;if(t){let a=t.parent;const c=t.proxy,l=`https://vuejs.org/error-reference/#runtime-${n}`;for(;a;){const u=a.ec;if(u){for(let f=0;f<u.length;f++)if(u[f](e,c,l)===!1)return}a=a.parent}if(i){Et(),lr(i,null,10,[e,c,l]),It();return}}tf(e,n,s,r,o)}function tf(e,t,n,r=!0,s=!1){if(s)throw e;console.error(e)}const Te=[];let et=-1;const vn=[];let Dt=null,pn=0;const ac=Promise.resolve();let Dr=null;function os(e){const t=Dr||ac;return e?t.then(this?e.bind(this):e):t}function nf(e){let t=et+1,n=Te.length;for(;t<n;){const r=t+n>>>1,s=Te[r],i=Yn(s);i<e||i===e&&s.flags&2?t=r+1:n=r}return t}function Ti(e){if(!(e.flags&1)){const t=Yn(e),n=Te[Te.length-1];!n||!(e.flags&2)&&t>=Yn(n)?Te.push(e):Te.splice(nf(t),0,e),e.flags|=1,cc()}}function cc(){Dr||(Dr=ac.then(uc))}function rf(e){B(e)?vn.push(...e):Dt&&e.id===-1?Dt.splice(pn+1,0,e):e.flags&1||(vn.push(e),e.flags|=1),cc()}function eo(e,t,n=et+1){for(;n<Te.length;n++){const r=Te[n];if(r&&r.flags&2){if(e&&r.id!==e.uid)continue;Te.splice(n,1),n--,r.flags&4&&(r.flags&=-2),r(),r.flags&4||(r.flags&=-2)}}}function lc(e){if(vn.length){const t=[...new Set(vn)].sort((n,r)=>Yn(n)-Yn(r));if(vn.length=0,Dt){Dt.push(...t);return}for(Dt=t,pn=0;pn<Dt.length;pn++){const n=Dt[pn];n.flags&4&&(n.flags&=-2),n.flags&8||n(),n.flags&=-2}Dt=null,pn=0}}const Yn=e=>e.id==null?e.flags&2?-1:1/0:e.id;function uc(e){try{for(et=0;et<Te.length;et++){const t=Te[et];t&&!(t.flags&8)&&(t.flags&4&&(t.flags&=-2),lr(t,t.i,t.i?15:14),t.flags&4||(t.flags&=-2))}}finally{for(;et<Te.length;et++){const t=Te[et];t&&(t.flags&=-2)}et=-1,Te.length=0,lc(),Dr=null,(Te.length||vn.length)&&uc()}}let De=null,fc=null;function Lr(e){const t=De;return De=e,fc=e&&e.type.__scopeId||null,t}function sf(e,t=De,n){if(!t||e._n)return e;const r=(...s)=>{r._d&&Ur(-1);const i=Lr(t);let o;try{o=e(...s)}finally{Lr(i),r._d&&Ur(1)}return o};return r._n=!0,r._c=!0,r._d=!0,r}function iv(e,t){if(De===null)return e;const n=fs(De),r=e.dirs||(e.dirs=[]);for(let s=0;s<t.length;s++){let[i,o,a,c=ce]=t[s];i&&(G(i)&&(i={mounted:i,updated:i}),i.deep&&gt(o),r.push({dir:i,instance:n,value:o,oldValue:void 0,arg:a,modifiers:c}))}return e}function qt(e,t,n,r){const s=e.dirs,i=t&&t.dirs;for(let o=0;o<s.length;o++){const a=s[o];i&&(a.oldValue=i[o].value);let c=a.dir[r];c&&(Et(),ze(c,n,8,[e.el,a,e,t]),It())}}function wr(e,t){if(Ee){let n=Ee.provides;const r=Ee.parent&&Ee.parent.provides;r===n&&(n=Ee.provides=Object.create(r)),n[e]=t}}function Ve(e,t,n=!1){const r=Pi();if(r||an){let s=an?an._context.provides:r?r.parent==null||r.ce?r.vnode.appContext&&r.vnode.appContext.provides:r.parent.provides:void 0;if(s&&e in s)return s[e];if(arguments.length>1)return n&&G(t)?t.call(r&&r.proxy):t}}function of(){return!!(Pi()||an)}const af=Symbol.for("v-scx"),cf=()=>Ve(af);function Vn(e,t,n){return dc(e,t,n)}function dc(e,t,n=ce){const{immediate:r,deep:s,flush:i,once:o}=n,a=_e({},n),c=t&&r||!t&&i!=="post";let l;if(Zn){if(i==="sync"){const m=cf();l=m.__watcherHandles||(m.__watcherHandles=[])}else if(!c){const m=()=>{};return m.stop=ot,m.resume=ot,m.pause=ot,m}}const u=Ee;a.call=(m,I,w)=>ze(m,u,I,w);let f=!1;i==="post"?a.scheduler=m=>{Ne(m,u&&u.suspense)}:i!=="sync"&&(f=!0,a.scheduler=(m,I)=>{I?m():Ti(m)}),a.augmentJob=m=>{t&&(m.flags|=4),f&&(m.flags|=2,u&&(m.id=u.uid,m.i=u))};const p=ef(e,t,a);return Zn&&(l?l.push(p):c&&p()),p}function lf(e,t,n){const r=this.proxy,s=he(e)?e.includes(".")?hc(r,e):()=>r[e]:e.bind(r,r);let i;G(t)?i=t:(i=t.handler,n=t);const o=ur(this),a=dc(s,i.bind(r),n);return o(),a}function hc(e,t){const n=t.split(".");return()=>{let r=e;for(let s=0;s<n.length&&r;s++)r=r[n[s]];return r}}const uf=Symbol("_vte"),pc=e=>e.__isTeleport,tt=Symbol("_leaveCb"),Nn=Symbol("_enterCb");function ff(){const e={isMounted:!1,isLeaving:!1,isUnmounting:!1,leavingVNodes:new Map};return wc(()=>{e.isMounted=!0}),Sc(()=>{e.isUnmounting=!0}),e}const Ue=[Function,Array],gc={mode:String,appear:Boolean,persisted:Boolean,onBeforeEnter:Ue,onEnter:Ue,onAfterEnter:Ue,onEnterCancelled:Ue,onBeforeLeave:Ue,onLeave:Ue,onAfterLeave:Ue,onLeaveCancelled:Ue,onBeforeAppear:Ue,onAppear:Ue,onAfterAppear:Ue,onAppearCancelled:Ue},mc=e=>{const t=e.subTree;return t.component?mc(t.component):t},df={name:"BaseTransition",props:gc,setup(e,{slots:t}){const n=Pi(),r=ff();return()=>{const s=t.default&&yc(t.default(),!0);if(!s||!s.length)return;const i=_c(s),o=Q(e),{mode:a}=o;if(r.isLeaving)return ws(i);const c=to(i);if(!c)return ws(i);let l=Ks(c,o,r,n,f=>l=f);c.type!==Ae&&Xn(c,l);let u=n.subTree&&to(n.subTree);if(u&&u.type!==Ae&&!en(u,c)&&mc(n).type!==Ae){let f=Ks(u,o,r,n);if(Xn(u,f),a==="out-in"&&c.type!==Ae)return r.isLeaving=!0,f.afterLeave=()=>{r.isLeaving=!1,n.job.flags&8||n.update(),delete f.afterLeave,u=void 0},ws(i);a==="in-out"&&c.type!==Ae?f.delayLeave=(p,m,I)=>{const w=vc(r,u);w[String(u.key)]=u,p[tt]=()=>{m(),p[tt]=void 0,delete l.delayedLeave,u=void 0},l.delayedLeave=()=>{I(),delete l.delayedLeave,u=void 0}}:u=void 0}else u&&(u=void 0);return i}}};function _c(e){let t=e[0];if(e.length>1){for(const n of e)if(n.type!==Ae){t=n;break}}return t}const hf=df;function vc(e,t){const{leavingVNodes:n}=e;let r=n.get(t.type);return r||(r=Object.create(null),n.set(t.type,r)),r}function Ks(e,t,n,r,s){const{appear:i,mode:o,persisted:a=!1,onBeforeEnter:c,onEnter:l,onAfterEnter:u,onEnterCancelled:f,onBeforeLeave:p,onLeave:m,onAfterLeave:I,onLeaveCancelled:w,onBeforeAppear:M,onAppear:x,onAfterAppear:A,onAppearCancelled:D}=t,k=String(e.key),H=vc(n,e),Z=(C,$)=>{C&&ze(C,r,9,$)},q=(C,$)=>{const X=$[1];Z(C,$),B(C)?C.every(O=>O.length<=1)&&X():C.length<=1&&X()},K={mode:o,persisted:a,beforeEnter(C){let $=c;if(!n.isMounted)if(i)$=M||c;else return;C[tt]&&C[tt](!0);const X=H[k];X&&en(e,X)&&X.el[tt]&&X.el[tt](),Z($,[C])},enter(C){if(H[k]===e)return;let $=l,X=u,O=f;if(!n.isMounted)if(i)$=x||l,X=A||u,O=D||f;else return;let J=!1;C[Nn]=Ie=>{J||(J=!0,Ie?Z(O,[C]):Z(X,[C]),K.delayedLeave&&K.delayedLeave(),C[Nn]=void 0)};const pe=C[Nn].bind(null,!1);$?q($,[C,pe]):pe()},leave(C,$){const X=String(e.key);if(C[Nn]&&C[Nn](!0),n.isUnmounting)return $();Z(p,[C]);let O=!1;C[tt]=pe=>{O||(O=!0,$(),pe?Z(w,[C]):Z(I,[C]),C[tt]=void 0,H[X]===e&&delete H[X])};const J=C[tt].bind(null,!1);H[X]=e,m?q(m,[C,J]):J()},clone(C){const $=Ks(C,t,n,r,s);return s&&s($),$}};return K}function ws(e){if(as(e))return e=Ht(e),e.children=null,e}function to(e){if(!as(e))return pc(e.type)&&e.children?_c(e.children):e;if(e.component)return e.component.subTree;const{shapeFlag:t,children:n}=e;if(n){if(t&16)return n[0];if(t&32&&G(n.default))return n.default()}}function Xn(e,t){e.shapeFlag&6&&e.component?(e.transition=t,Xn(e.component.subTree,t)):e.shapeFlag&128?(e.ssContent.transition=t.clone(e.ssContent),e.ssFallback.transition=t.clone(e.ssFallback)):e.transition=t}function yc(e,t=!1,n){let r=[],s=0;for(let i=0;i<e.length;i++){let o=e[i];const a=n==null?o.key:String(n)+String(o.key!=null?o.key:i);o.type===rt?(o.patchFlag&128&&s++,r=r.concat(yc(o.children,t,a))):(t||o.type!==Ae)&&r.push(a!=null?Ht(o,{key:a}):o)}if(s>1)for(let i=0;i<r.length;i++)r[i].patchFlag=-2;return r}function bc(e,t){return G(e)?_e({name:e.name},t,{setup:e}):e}function Ec(e){e.ids=[e.ids[0]+e.ids[2]+++"-",0,0]}function no(e,t){let n;return!!((n=Object.getOwnPropertyDescriptor(e,t))&&!n.configurable)}const xr=new WeakMap;function Hn(e,t,n,r,s=!1){if(B(e)){e.forEach((w,M)=>Hn(w,t&&(B(t)?t[M]:t),n,r,s));return}if(jn(r)&&!s){r.shapeFlag&512&&r.type.__asyncResolved&&r.component.subTree.component&&Hn(e,t,n,r.component.subTree);return}const i=r.shapeFlag&4?fs(r.component):r.el,o=s?null:i,{i:a,r:c}=e,l=t&&t.r,u=a.refs===ce?a.refs={}:a.refs,f=a.setupState,p=Q(f),m=f===ce?Da:w=>no(u,w)?!1:re(p,w),I=(w,M)=>!(M&&no(u,M));if(l!=null&&l!==c){if(ro(t),he(l))u[l]=null,m(l)&&(f[l]=null);else if(de(l)){const w=t;I(l,w.k)&&(l.value=null),w.k&&(u[w.k]=null)}}if(G(c))lr(c,a,12,[o,u]);else{const w=he(c),M=de(c);if(w||M){const x=()=>{if(e.f){const A=w?m(c)?f[c]:u[c]:I()||!e.k?c.value:u[e.k];if(s)B(A)&&pi(A,i);else if(B(A))A.includes(i)||A.push(i);else if(w)u[c]=[i],m(c)&&(f[c]=u[c]);else{const D=[i];I(c,e.k)&&(c.value=D),e.k&&(u[e.k]=D)}}else w?(u[c]=o,m(c)&&(f[c]=o)):M&&(I(c,e.k)&&(c.value=o),e.k&&(u[e.k]=o))};if(o){const A=()=>{x(),xr.delete(e)};A.id=-1,xr.set(e,A),Ne(A,n)}else ro(e),x()}}}function ro(e){const t=xr.get(e);t&&(t.flags|=8,xr.delete(e))}ns().requestIdleCallback;ns().cancelIdleCallback;const jn=e=>!!e.type.__asyncLoader,as=e=>e.type.__isKeepAlive;function pf(e,t){Ic(e,"a",t)}function gf(e,t){Ic(e,"da",t)}function Ic(e,t,n=Ee){const r=e.__wdc||(e.__wdc=()=>{let s=n;for(;s;){if(s.isDeactivated)return;s=s.parent}return e()});if(cs(t,r,n),n){let s=n.parent;for(;s&&s.parent;)as(s.parent.vnode)&&mf(r,t,n,s),s=s.parent}}function mf(e,t,n,r){const s=cs(t,e,r,!0);Tc(()=>{pi(r[t],s)},n)}function cs(e,t,n=Ee,r=!1){if(n){const s=n[e]||(n[e]=[]),i=t.__weh||(t.__weh=(...o)=>{Et();const a=ur(n),c=ze(t,n,e,o);return a(),It(),c});return r?s.unshift(i):s.push(i),i}}const At=e=>(t,n=Ee)=>{(!Zn||e==="sp")&&cs(e,(...r)=>t(...r),n)},_f=At("bm"),wc=At("m"),vf=At("bu"),yf=At("u"),Sc=At("bum"),Tc=At("um"),bf=At("sp"),Ef=At("rtg"),If=At("rtc");function wf(e,t=Ee){cs("ec",e,t)}const Ac="components";function Sf(e,t){return Rc(Ac,e,!0,t)||e}const Cc=Symbol.for("v-ndc");function ov(e){return he(e)?Rc(Ac,e,!1)||e:e||Cc}function Rc(e,t,n=!0,r=!1){const s=De||Ee;if(s){const i=s.type;{const a=fd(i,!1);if(a&&(a===t||a===Re(t)||a===es(Re(t))))return i}const o=so(s[e]||i[e],t)||so(s.appContext[e],t);return!o&&r?i:o}}function so(e,t){return e&&(e[t]||e[Re(t)]||e[es(Re(t))])}function av(e,t,n,r){let s;const i=n,o=B(e);if(o||he(e)){const a=o&&yt(e);let c=!1,l=!1;a&&(c=!xe(e),l=wt(e),e=rs(e)),s=new Array(e.length);for(let u=0,f=e.length;u<f;u++)s[u]=t(c?l?Sn(Ge(e[u])):Ge(e[u]):e[u],u,void 0,i)}else if(typeof e=="number"){s=new Array(e);for(let a=0;a<e;a++)s[a]=t(a+1,a,void 0,i)}else if(se(e))if(e[Symbol.iterator])s=Array.from(e,(a,c)=>t(a,c,void 0,i));else{const a=Object.keys(e);s=new Array(a.length);for(let c=0,l=a.length;c<l;c++){const u=a[c];s[c]=t(e[u],u,c,i)}}else s=[];return s}const Gs=e=>e?Yc(e)?fs(e):Gs(e.parent):null,$n=_e(Object.create(null),{$:e=>e,$el:e=>e.vnode.el,$data:e=>e.data,$props:e=>e.props,$attrs:e=>e.attrs,$slots:e=>e.slots,$refs:e=>e.refs,$parent:e=>Gs(e.parent),$root:e=>Gs(e.root),$host:e=>e.ce,$emit:e=>e.emit,$options:e=>Oc(e),$forceUpdate:e=>e.f||(e.f=()=>{Ti(e.update)}),$nextTick:e=>e.n||(e.n=os.bind(e.proxy)),$watch:e=>lf.bind(e)}),Ss=(e,t)=>e!==ce&&!e.__isScriptSetup&&re(e,t),Tf={get({_:e},t){if(t==="__v_skip")return!0;const{ctx:n,setupState:r,data:s,props:i,accessCache:o,type:a,appContext:c}=e;if(t[0]!=="$"){const p=o[t];if(p!==void 0)switch(p){case 1:return r[t];case 2:return s[t];case 4:return n[t];case 3:return i[t]}else{if(Ss(r,t))return o[t]=1,r[t];if(s!==ce&&re(s,t))return o[t]=2,s[t];if(re(i,t))return o[t]=3,i[t];if(n!==ce&&re(n,t))return o[t]=4,n[t];zs&&(o[t]=0)}}const l=$n[t];let u,f;if(l)return t==="$attrs"&&be(e.attrs,"get",""),l(e);if((u=a.__cssModules)&&(u=u[t]))return u;if(n!==ce&&re(n,t))return o[t]=4,n[t];if(f=c.config.globalProperties,re(f,t))return f[t]},set({_:e},t,n){const{data:r,setupState:s,ctx:i}=e;return Ss(s,t)?(s[t]=n,!0):r!==ce&&re(r,t)?(r[t]=n,!0):re(e.props,t)||t[0]==="$"&&t.slice(1)in e?!1:(i[t]=n,!0)},has({_:{data:e,setupState:t,accessCache:n,ctx:r,appContext:s,props:i,type:o}},a){let c;return!!(n[a]||e!==ce&&a[0]!=="$"&&re(e,a)||Ss(t,a)||re(i,a)||re(r,a)||re($n,a)||re(s.config.globalProperties,a)||(c=o.__cssModules)&&c[a])},defineProperty(e,t,n){return n.get!=null?e._.accessCache[t]=0:re(n,"value")&&this.set(e,t,n.value,null),Reflect.defineProperty(e,t,n)}};function io(e){return B(e)?e.reduce((t,n)=>(t[n]=null,t),{}):e}let zs=!0;function Af(e){const t=Oc(e),n=e.proxy,r=e.ctx;zs=!1,t.beforeCreate&&oo(t.beforeCreate,e,"bc");const{data:s,computed:i,methods:o,watch:a,provide:c,inject:l,created:u,beforeMount:f,mounted:p,beforeUpdate:m,updated:I,activated:w,deactivated:M,beforeDestroy:x,beforeUnmount:A,destroyed:D,unmounted:k,render:H,renderTracked:Z,renderTriggered:q,errorCaptured:K,serverPrefetch:C,expose:$,inheritAttrs:X,components:O,directives:J,filters:pe}=t;if(l&&Cf(l,r,null),o)for(const z in o){const te=o[z];G(te)&&(r[z]=te.bind(n))}if(s){const z=s.call(n,n);se(z)&&(e.data=cr(z))}if(zs=!0,i)for(const z in i){const te=i[z],ct=G(te)?te.bind(n,n):G(te.get)?te.get.bind(n,n):ot,Rt=!G(te)&&G(te.set)?te.set.bind(n):ot,Je=Be({get:ct,set:Rt});Object.defineProperty(r,z,{enumerable:!0,configurable:!0,get:()=>Je.value,set:Oe=>Je.value=Oe})}if(a)for(const z in a)Pc(a[z],r,n,z);if(c){const z=G(c)?c.call(n):c;Reflect.ownKeys(z).forEach(te=>{wr(te,z[te])})}u&&oo(u,e,"c");function ie(z,te){B(te)?te.forEach(ct=>z(ct.bind(n))):te&&z(te.bind(n))}if(ie(_f,f),ie(wc,p),ie(vf,m),ie(yf,I),ie(pf,w),ie(gf,M),ie(wf,K),ie(If,Z),ie(Ef,q),ie(Sc,A),ie(Tc,k),ie(bf,C),B($))if($.length){const z=e.exposed||(e.exposed={});$.forEach(te=>{Object.defineProperty(z,te,{get:()=>n[te],set:ct=>n[te]=ct,enumerable:!0})})}else e.exposed||(e.exposed={});H&&e.render===ot&&(e.render=H),X!=null&&(e.inheritAttrs=X),O&&(e.components=O),J&&(e.directives=J),C&&Ec(e)}function Cf(e,t,n=ot){B(e)&&(e=qs(e));for(const r in e){const s=e[r];let i;se(s)?"default"in s?i=Ve(s.from||r,s.default,!0):i=Ve(s.from||r):i=Ve(s),de(i)?Object.defineProperty(t,r,{enumerable:!0,configurable:!0,get:()=>i.value,set:o=>i.value=o}):t[r]=i}}function oo(e,t,n){ze(B(e)?e.map(r=>r.bind(t.proxy)):e.bind(t.proxy),t,n)}function Pc(e,t,n,r){let s=r.includes(".")?hc(n,r):()=>n[r];if(he(e)){const i=t[e];G(i)&&Vn(s,i)}else if(G(e))Vn(s,e.bind(n));else if(se(e))if(B(e))e.forEach(i=>Pc(i,t,n,r));else{const i=G(e.handler)?e.handler.bind(n):t[e.handler];G(i)&&Vn(s,i,e)}}function Oc(e){const t=e.type,{mixins:n,extends:r}=t,{mixins:s,optionsCache:i,config:{optionMergeStrategies:o}}=e.appContext,a=i.get(t);let c;return a?c=a:!s.length&&!n&&!r?c=t:(c={},s.length&&s.forEach(l=>Mr(c,l,o,!0)),Mr(c,t,o)),se(t)&&i.set(t,c),c}function Mr(e,t,n,r=!1){const{mixins:s,extends:i}=t;i&&Mr(e,i,n,!0),s&&s.forEach(o=>Mr(e,o,n,!0));for(const o in t)if(!(r&&o==="expose")){const a=Rf[o]||n&&n[o];e[o]=a?a(e[o],t[o]):t[o]}return e}const Rf={data:ao,props:co,emits:co,methods:Ln,computed:Ln,beforeCreate:we,created:we,beforeMount:we,mounted:we,beforeUpdate:we,updated:we,beforeDestroy:we,beforeUnmount:we,destroyed:we,unmounted:we,activated:we,deactivated:we,errorCaptured:we,serverPrefetch:we,components:Ln,directives:Ln,watch:Of,provide:ao,inject:Pf};function ao(e,t){return t?e?function(){return _e(G(e)?e.call(this,this):e,G(t)?t.call(this,this):t)}:t:e}function Pf(e,t){return Ln(qs(e),qs(t))}function qs(e){if(B(e)){const t={};for(let n=0;n<e.length;n++)t[e[n]]=e[n];return t}return e}function we(e,t){return e?[...new Set([].concat(e,t))]:t}function Ln(e,t){return e?_e(Object.create(null),e,t):t}function co(e,t){return e?B(e)&&B(t)?[...new Set([...e,...t])]:_e(Object.create(null),io(e),io(t??{})):t}function Of(e,t){if(!e)return t;if(!t)return e;const n=_e(Object.create(null),e);for(const r in t)n[r]=we(e[r],t[r]);return n}function Nc(){return{app:null,config:{isNativeTag:Da,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let Nf=0;function kf(e,t){return function(r,s=null){G(r)||(r=_e({},r)),s!=null&&!se(s)&&(s=null);const i=Nc(),o=new WeakSet,a=[];let c=!1;const l=i.app={_uid:Nf++,_component:r,_props:s,_container:null,_context:i,_instance:null,version:hd,get config(){return i.config},set config(u){},use(u,...f){return o.has(u)||(u&&G(u.install)?(o.add(u),u.install(l,...f)):G(u)&&(o.add(u),u(l,...f))),l},mixin(u){return i.mixins.includes(u)||i.mixins.push(u),l},component(u,f){return f?(i.components[u]=f,l):i.components[u]},directive(u,f){return f?(i.directives[u]=f,l):i.directives[u]},mount(u,f,p){if(!c){const m=l._ceVNode||Ce(r,s);return m.appContext=i,p===!0?p="svg":p===!1&&(p=void 0),e(m,u,p),c=!0,l._container=u,u.__vue_app__=l,fs(m.component)}},onUnmount(u){a.push(u)},unmount(){c&&(ze(a,l._instance,16),e(null,l._container),delete l._container.__vue_app__)},provide(u,f){return i.provides[u]=f,l},runWithContext(u){const f=an;an=l;try{return u()}finally{an=f}}};return l}}let an=null;const Df=(e,t)=>t==="modelValue"||t==="model-value"?e.modelModifiers:e[`${t}Modifiers`]||e[`${Re(t)}Modifiers`]||e[`${jt(t)}Modifiers`];function Lf(e,t,...n){if(e.isUnmounted)return;const r=e.vnode.props||ce;let s=n;const i=t.startsWith("update:"),o=i&&Df(r,t.slice(7));o&&(o.trim&&(s=n.map(u=>he(u)?u.trim():u)),o.number&&(s=n.map(ts)));let a,c=r[a=vs(t)]||r[a=vs(Re(t))];!c&&i&&(c=r[a=vs(jt(t))]),c&&ze(c,e,6,s);const l=r[a+"Once"];if(l){if(!e.emitted)e.emitted={};else if(e.emitted[a])return;e.emitted[a]=!0,ze(l,e,6,s)}}const xf=new WeakMap;function kc(e,t,n=!1){const r=n?xf:t.emitsCache,s=r.get(e);if(s!==void 0)return s;const i=e.emits;let o={},a=!1;if(!G(e)){const c=l=>{const u=kc(l,t,!0);u&&(a=!0,_e(o,u))};!n&&t.mixins.length&&t.mixins.forEach(c),e.extends&&c(e.extends),e.mixins&&e.mixins.forEach(c)}return!i&&!a?(se(e)&&r.set(e,null),null):(B(i)?i.forEach(c=>o[c]=null):_e(o,i),se(e)&&r.set(e,o),o)}function ls(e,t){return!e||!Jr(t)?!1:(t=t.slice(2).replace(/Once$/,""),re(e,t[0].toLowerCase()+t.slice(1))||re(e,jt(t))||re(e,t))}function lo(e){const{type:t,vnode:n,proxy:r,withProxy:s,propsOptions:[i],slots:o,attrs:a,emit:c,render:l,renderCache:u,props:f,data:p,setupState:m,ctx:I,inheritAttrs:w}=e,M=Lr(e);let x,A;try{if(n.shapeFlag&4){const k=s||r,H=k;x=st(l.call(H,k,u,f,m,p,I)),A=a}else{const k=t;x=st(k.length>1?k(f,{attrs:a,slots:o,emit:c}):k(f,null)),A=t.props?a:Mf(a)}}catch(k){Wn.length=0,is(k,e,1),x=Ce(Ae)}let D=x;if(A&&w!==!1){const k=Object.keys(A),{shapeFlag:H}=D;k.length&&H&7&&(i&&k.some(Yr)&&(A=Uf(A,i)),D=Ht(D,A,!1,!0))}return n.dirs&&(D=Ht(D,null,!1,!0),D.dirs=D.dirs?D.dirs.concat(n.dirs):n.dirs),n.transition&&Xn(D,n.transition),x=D,Lr(M),x}const Mf=e=>{let t;for(const n in e)(n==="class"||n==="style"||Jr(n))&&((t||(t={}))[n]=e[n]);return t},Uf=(e,t)=>{const n={};for(const r in e)(!Yr(r)||!(r.slice(9)in t))&&(n[r]=e[r]);return n};function Ff(e,t,n){const{props:r,children:s,component:i}=e,{props:o,children:a,patchFlag:c}=t,l=i.emitsOptions;if(t.dirs||t.transition)return!0;if(n&&c>=0){if(c&1024)return!0;if(c&16)return r?uo(r,o,l):!!o;if(c&8){const u=t.dynamicProps;for(let f=0;f<u.length;f++){const p=u[f];if(Dc(o,r,p)&&!ls(l,p))return!0}}}else return(s||a)&&(!a||!a.$stable)?!0:r===o?!1:r?o?uo(r,o,l):!0:!!o;return!1}function uo(e,t,n){const r=Object.keys(t);if(r.length!==Object.keys(e).length)return!0;for(let s=0;s<r.length;s++){const i=r[s];if(Dc(t,e,i)&&!ls(n,i))return!0}return!1}function Dc(e,t,n){const r=e[n],s=t[n];return n==="style"&&se(r)&&se(s)?!ar(r,s):r!==s}function Bf({vnode:e,parent:t,suspense:n},r){for(;t;){const s=t.subTree;if(s.suspense&&s.suspense.activeBranch===e&&(s.suspense.vnode.el=s.el=r,e=s),s===e)(e=t.vnode).el=r,t=t.parent;else break}n&&n.activeBranch===e&&(n.vnode.el=r)}const Lc={},xc=()=>Object.create(Lc),Mc=e=>Object.getPrototypeOf(e)===Lc;function Vf(e,t,n,r=!1){const s={},i=xc();e.propsDefaults=Object.create(null),Uc(e,t,s,i);for(const o in e.propsOptions[0])o in s||(s[o]=void 0);n?e.props=r?s:sc(s):e.type.props?e.props=s:e.props=i,e.attrs=i}function Hf(e,t,n,r){const{props:s,attrs:i,vnode:{patchFlag:o}}=e,a=Q(s),[c]=e.propsOptions;let l=!1;if((r||o>0)&&!(o&16)){if(o&8){const u=e.vnode.dynamicProps;for(let f=0;f<u.length;f++){let p=u[f];if(ls(e.emitsOptions,p))continue;const m=t[p];if(c)if(re(i,p))m!==i[p]&&(i[p]=m,l=!0);else{const I=Re(p);s[I]=Js(c,a,I,m,e,!1)}else m!==i[p]&&(i[p]=m,l=!0)}}}else{Uc(e,t,s,i)&&(l=!0);let u;for(const f in a)(!t||!re(t,f)&&((u=jt(f))===f||!re(t,u)))&&(c?n&&(n[f]!==void 0||n[u]!==void 0)&&(s[f]=Js(c,a,f,void 0,e,!0)):delete s[f]);if(i!==a)for(const f in i)(!t||!re(t,f))&&(delete i[f],l=!0)}l&&pt(e.attrs,"set","")}function Uc(e,t,n,r){const[s,i]=e.propsOptions;let o=!1,a;if(t)for(let c in t){if(Un(c))continue;const l=t[c];let u;s&&re(s,u=Re(c))?!i||!i.includes(u)?n[u]=l:(a||(a={}))[u]=l:ls(e.emitsOptions,c)||(!(c in r)||l!==r[c])&&(r[c]=l,o=!0)}if(i){const c=Q(n),l=a||ce;for(let u=0;u<i.length;u++){const f=i[u];n[f]=Js(s,c,f,l[f],e,!re(l,f))}}return o}function Js(e,t,n,r,s,i){const o=e[n];if(o!=null){const a=re(o,"default");if(a&&r===void 0){const c=o.default;if(o.type!==Function&&!o.skipFactory&&G(c)){const{propsDefaults:l}=s;if(n in l)r=l[n];else{const u=ur(s);r=l[n]=c.call(null,t),u()}}else r=c;s.ce&&s.ce._setProp(n,r)}o[0]&&(i&&!a?r=!1:o[1]&&(r===""||r===jt(n))&&(r=!0))}return r}const jf=new WeakMap;function Fc(e,t,n=!1){const r=n?jf:t.propsCache,s=r.get(e);if(s)return s;const i=e.props,o={},a=[];let c=!1;if(!G(e)){const u=f=>{c=!0;const[p,m]=Fc(f,t,!0);_e(o,p),m&&a.push(...m)};!n&&t.mixins.length&&t.mixins.forEach(u),e.extends&&u(e.extends),e.mixins&&e.mixins.forEach(u)}if(!i&&!c)return se(e)&&r.set(e,mn),mn;if(B(i))for(let u=0;u<i.length;u++){const f=Re(i[u]);fo(f)&&(o[f]=ce)}else if(i)for(const u in i){const f=Re(u);if(fo(f)){const p=i[u],m=o[f]=B(p)||G(p)?{type:p}:_e({},p),I=m.type;let w=!1,M=!0;if(B(I))for(let x=0;x<I.length;++x){const A=I[x],D=G(A)&&A.name;if(D==="Boolean"){w=!0;break}else D==="String"&&(M=!1)}else w=G(I)&&I.name==="Boolean";m[0]=w,m[1]=M,(w||re(m,"default"))&&a.push(f)}}const l=[o,a];return se(e)&&r.set(e,l),l}function fo(e){return e[0]!=="$"&&!Un(e)}const Ai=e=>e==="_"||e==="_ctx"||e==="$stable",Ci=e=>B(e)?e.map(st):[st(e)],$f=(e,t,n)=>{if(t._n)return t;const r=sf((...s)=>Ci(t(...s)),n);return r._c=!1,r},Bc=(e,t,n)=>{const r=e._ctx;for(const s in e){if(Ai(s))continue;const i=e[s];if(G(i))t[s]=$f(s,i,r);else if(i!=null){const o=Ci(i);t[s]=()=>o}}},Vc=(e,t)=>{const n=Ci(t);e.slots.default=()=>n},Hc=(e,t,n)=>{for(const r in t)(n||!Ai(r))&&(e[r]=t[r])},Wf=(e,t,n)=>{const r=e.slots=xc();if(e.vnode.shapeFlag&32){const s=t._;s?(Hc(r,t,n),n&&Ua(r,"_",s,!0)):Bc(t,r)}else t&&Vc(e,t)},Kf=(e,t,n)=>{const{vnode:r,slots:s}=e;let i=!0,o=ce;if(r.shapeFlag&32){const a=t._;a?n&&a===1?i=!1:Hc(s,t,n):(i=!t.$stable,Bc(t,s)),o=t}else t&&(Vc(e,t),o={default:1});if(i)for(const a in s)!Ai(a)&&o[a]==null&&delete s[a]},Ne=Yf;function Gf(e){return zf(e)}function zf(e,t){const n=ns();n.__VUE__=!0;const{insert:r,remove:s,patchProp:i,createElement:o,createText:a,createComment:c,setText:l,setElementText:u,parentNode:f,nextSibling:p,setScopeId:m=ot,insertStaticContent:I}=e,w=(d,h,g,_=null,b=null,v=null,R=void 0,T=null,S=!!h.dynamicChildren)=>{if(d===h)return;d&&!en(d,h)&&(_=y(d),Oe(d,b,v,!0),d=null),h.patchFlag===-2&&(S=!1,h.dynamicChildren=null);const{type:E,ref:V,shapeFlag:N}=h;switch(E){case us:M(d,h,g,_);break;case Ae:x(d,h,g,_);break;case Sr:d==null&&A(h,g,_,R);break;case rt:O(d,h,g,_,b,v,R,T,S);break;default:N&1?H(d,h,g,_,b,v,R,T,S):N&6?J(d,h,g,_,b,v,R,T,S):(N&64||N&128)&&E.process(d,h,g,_,b,v,R,T,S,U)}V!=null&&b?Hn(V,d&&d.ref,v,h||d,!h):V==null&&d&&d.ref!=null&&Hn(d.ref,null,v,d,!0)},M=(d,h,g,_)=>{if(d==null)r(h.el=a(h.children),g,_);else{const b=h.el=d.el;h.children!==d.children&&l(b,h.children)}},x=(d,h,g,_)=>{d==null?r(h.el=c(h.children||""),g,_):h.el=d.el},A=(d,h,g,_)=>{[d.el,d.anchor]=I(d.children,h,g,_,d.el,d.anchor)},D=({el:d,anchor:h},g,_)=>{let b;for(;d&&d!==h;)b=p(d),r(d,g,_),d=b;r(h,g,_)},k=({el:d,anchor:h})=>{let g;for(;d&&d!==h;)g=p(d),s(d),d=g;s(h)},H=(d,h,g,_,b,v,R,T,S)=>{if(h.type==="svg"?R="svg":h.type==="math"&&(R="mathml"),d==null)Z(h,g,_,b,v,R,T,S);else{const E=d.el&&d.el._isVueCE?d.el:null;try{E&&E._beginPatch(),C(d,h,b,v,R,T,S)}finally{E&&E._endPatch()}}},Z=(d,h,g,_,b,v,R,T)=>{let S,E;const{props:V,shapeFlag:N,transition:F,dirs:W}=d;if(S=d.el=o(d.type,v,V&&V.is,V),N&8?u(S,d.children):N&16&&K(d.children,S,null,_,b,Ts(d,v),R,T),W&&qt(d,null,_,"created"),q(S,d,d.scopeId,R,_),V){for(const oe in V)oe!=="value"&&!Un(oe)&&i(S,oe,null,V[oe],v,_);"value"in V&&i(S,"value",null,V.value,v),(E=V.onVnodeBeforeMount)&&Ze(E,_,d)}W&&qt(d,null,_,"beforeMount");const ee=qf(b,F);ee&&F.beforeEnter(S),r(S,h,g),((E=V&&V.onVnodeMounted)||ee||W)&&Ne(()=>{try{E&&Ze(E,_,d),ee&&F.enter(S),W&&qt(d,null,_,"mounted")}finally{}},b)},q=(d,h,g,_,b)=>{if(g&&m(d,g),_)for(let v=0;v<_.length;v++)m(d,_[v]);if(b){let v=b.subTree;if(h===v||Kc(v.type)&&(v.ssContent===h||v.ssFallback===h)){const R=b.vnode;q(d,R,R.scopeId,R.slotScopeIds,b.parent)}}},K=(d,h,g,_,b,v,R,T,S=0)=>{for(let E=S;E<d.length;E++){const V=d[E]=T?ht(d[E]):st(d[E]);w(null,V,h,g,_,b,v,R,T)}},C=(d,h,g,_,b,v,R)=>{const T=h.el=d.el;let{patchFlag:S,dynamicChildren:E,dirs:V}=h;S|=d.patchFlag&16;const N=d.props||ce,F=h.props||ce;let W;if(g&&Jt(g,!1),(W=F.onVnodeBeforeUpdate)&&Ze(W,g,h,d),V&&qt(h,d,g,"beforeUpdate"),g&&Jt(g,!0),(N.innerHTML&&F.innerHTML==null||N.textContent&&F.textContent==null)&&u(T,""),E?$(d.dynamicChildren,E,T,g,_,Ts(h,b),v):R||te(d,h,T,null,g,_,Ts(h,b),v,!1),S>0){if(S&16)X(T,N,F,g,b);else if(S&2&&N.class!==F.class&&i(T,"class",null,F.class,b),S&4&&i(T,"style",N.style,F.style,b),S&8){const ee=h.dynamicProps;for(let oe=0;oe<ee.length;oe++){const le=ee[oe],ge=N[le],ve=F[le];(ve!==ge||le==="value")&&i(T,le,ge,ve,b,g)}}S&1&&d.children!==h.children&&u(T,h.children)}else!R&&E==null&&X(T,N,F,g,b);((W=F.onVnodeUpdated)||V)&&Ne(()=>{W&&Ze(W,g,h,d),V&&qt(h,d,g,"updated")},_)},$=(d,h,g,_,b,v,R)=>{for(let T=0;T<h.length;T++){const S=d[T],E=h[T],V=S.el&&(S.type===rt||!en(S,E)||S.shapeFlag&198)?f(S.el):g;w(S,E,V,null,_,b,v,R,!0)}},X=(d,h,g,_,b)=>{if(h!==g){if(h!==ce)for(const v in h)!Un(v)&&!(v in g)&&i(d,v,h[v],null,b,_);for(const v in g){if(Un(v))continue;const R=g[v],T=h[v];R!==T&&v!=="value"&&i(d,v,T,R,b,_)}"value"in g&&i(d,"value",h.value,g.value,b)}},O=(d,h,g,_,b,v,R,T,S)=>{const E=h.el=d?d.el:a(""),V=h.anchor=d?d.anchor:a("");let{patchFlag:N,dynamicChildren:F,slotScopeIds:W}=h;W&&(T=T?T.concat(W):W),d==null?(r(E,g,_),r(V,g,_),K(h.children||[],g,V,b,v,R,T,S)):N>0&&N&64&&F&&d.dynamicChildren&&d.dynamicChildren.length===F.length?($(d.dynamicChildren,F,g,b,v,R,T),(h.key!=null||b&&h===b.subTree)&&jc(d,h,!0)):te(d,h,g,V,b,v,R,T,S)},J=(d,h,g,_,b,v,R,T,S)=>{h.slotScopeIds=T,d==null?h.shapeFlag&512?b.ctx.activate(h,g,_,R,S):pe(h,g,_,b,v,R,S):Ie(d,h,S)},pe=(d,h,g,_,b,v,R)=>{const T=d.component=od(d,_,b);if(as(d)&&(T.ctx.renderer=U),ad(T,!1,R),T.asyncDep){if(b&&b.registerDep(T,ie,R),!d.el){const S=T.subTree=Ce(Ae);x(null,S,h,g),d.placeholder=S.el}}else ie(T,d,h,g,b,v,R)},Ie=(d,h,g)=>{const _=h.component=d.component;if(Ff(d,h,g))if(_.asyncDep&&!_.asyncResolved){z(_,h,g);return}else _.next=h,_.update();else h.el=d.el,_.vnode=h},ie=(d,h,g,_,b,v,R)=>{const T=()=>{if(d.isMounted){let{next:N,bu:F,u:W,parent:ee,vnode:oe}=d;{const Xe=$c(d);if(Xe){N&&(N.el=oe.el,z(d,N,R)),Xe.asyncDep.then(()=>{Ne(()=>{d.isUnmounted||E()},b)});return}}let le=N,ge;Jt(d,!1),N?(N.el=oe.el,z(d,N,R)):N=oe,F&&Ir(F),(ge=N.props&&N.props.onVnodeBeforeUpdate)&&Ze(ge,ee,N,oe),Jt(d,!0);const ve=lo(d),Ye=d.subTree;d.subTree=ve,w(Ye,ve,f(Ye.el),y(Ye),d,b,v),N.el=ve.el,le===null&&Bf(d,ve.el),W&&Ne(W,b),(ge=N.props&&N.props.onVnodeUpdated)&&Ne(()=>Ze(ge,ee,N,oe),b)}else{let N;const{el:F,props:W}=h,{bm:ee,m:oe,parent:le,root:ge,type:ve}=d,Ye=jn(h);Jt(d,!1),ee&&Ir(ee),!Ye&&(N=W&&W.onVnodeBeforeMount)&&Ze(N,le,h),Jt(d,!0);{ge.ce&&ge.ce._hasShadowRoot()&&ge.ce._injectChildStyle(ve,d.parent?d.parent.type:void 0);const Xe=d.subTree=lo(d);w(null,Xe,g,_,d,b,v),h.el=Xe.el}if(oe&&Ne(oe,b),!Ye&&(N=W&&W.onVnodeMounted)){const Xe=h;Ne(()=>Ze(N,le,Xe),b)}(h.shapeFlag&256||le&&jn(le.vnode)&&le.vnode.shapeFlag&256)&&d.a&&Ne(d.a,b),d.isMounted=!0,h=g=_=null}};d.scope.on();const S=d.effect=new Wa(T);d.scope.off();const E=d.update=S.run.bind(S),V=d.job=S.runIfDirty.bind(S);V.i=d,V.id=d.uid,S.scheduler=()=>Ti(V),Jt(d,!0),E()},z=(d,h,g)=>{h.component=d;const _=d.vnode.props;d.vnode=h,d.next=null,Hf(d,h.props,_,g),Kf(d,h.children,g),Et(),eo(d),It()},te=(d,h,g,_,b,v,R,T,S=!1)=>{const E=d&&d.children,V=d?d.shapeFlag:0,N=h.children,{patchFlag:F,shapeFlag:W}=h;if(F>0){if(F&128){Rt(E,N,g,_,b,v,R,T,S);return}else if(F&256){ct(E,N,g,_,b,v,R,T,S);return}}W&8?(V&16&&Me(E,b,v),N!==E&&u(g,N)):V&16?W&16?Rt(E,N,g,_,b,v,R,T,S):Me(E,b,v,!0):(V&8&&u(g,""),W&16&&K(N,g,_,b,v,R,T,S))},ct=(d,h,g,_,b,v,R,T,S)=>{d=d||mn,h=h||mn;const E=d.length,V=h.length,N=Math.min(E,V);let F;for(F=0;F<N;F++){const W=h[F]=S?ht(h[F]):st(h[F]);w(d[F],W,g,null,b,v,R,T,S)}E>V?Me(d,b,v,!0,!1,N):K(h,g,_,b,v,R,T,S,N)},Rt=(d,h,g,_,b,v,R,T,S)=>{let E=0;const V=h.length;let N=d.length-1,F=V-1;for(;E<=N&&E<=F;){const W=d[E],ee=h[E]=S?ht(h[E]):st(h[E]);if(en(W,ee))w(W,ee,g,null,b,v,R,T,S);else break;E++}for(;E<=N&&E<=F;){const W=d[N],ee=h[F]=S?ht(h[F]):st(h[F]);if(en(W,ee))w(W,ee,g,null,b,v,R,T,S);else break;N--,F--}if(E>N){if(E<=F){const W=F+1,ee=W<V?h[W].el:_;for(;E<=F;)w(null,h[E]=S?ht(h[E]):st(h[E]),g,ee,b,v,R,T,S),E++}}else if(E>F)for(;E<=N;)Oe(d[E],b,v,!0),E++;else{const W=E,ee=E,oe=new Map;for(E=ee;E<=F;E++){const ke=h[E]=S?ht(h[E]):st(h[E]);ke.key!=null&&oe.set(ke.key,E)}let le,ge=0;const ve=F-ee+1;let Ye=!1,Xe=0;const Pn=new Array(ve);for(E=0;E<ve;E++)Pn[E]=0;for(E=W;E<=N;E++){const ke=d[E];if(ge>=ve){Oe(ke,b,v,!0);continue}let Qe;if(ke.key!=null)Qe=oe.get(ke.key);else for(le=ee;le<=F;le++)if(Pn[le-ee]===0&&en(ke,h[le])){Qe=le;break}Qe===void 0?Oe(ke,b,v,!0):(Pn[Qe-ee]=E+1,Qe>=Xe?Xe=Qe:Ye=!0,w(ke,h[Qe],g,null,b,v,R,T,S),ge++)}const zi=Ye?Jf(Pn):mn;for(le=zi.length-1,E=ve-1;E>=0;E--){const ke=ee+E,Qe=h[ke],qi=h[ke+1],Ji=ke+1<V?qi.el||Wc(qi):_;Pn[E]===0?w(null,Qe,g,Ji,b,v,R,T,S):Ye&&(le<0||E!==zi[le]?Je(Qe,g,Ji,2):le--)}}},Je=(d,h,g,_,b=null)=>{const{el:v,type:R,transition:T,children:S,shapeFlag:E}=d;if(E&6){Je(d.component.subTree,h,g,_);return}if(E&128){d.suspense.move(h,g,_);return}if(E&64){R.move(d,h,g,U);return}if(R===rt){r(v,h,g);for(let N=0;N<S.length;N++)Je(S[N],h,g,_);r(d.anchor,h,g);return}if(R===Sr){D(d,h,g);return}if(_!==2&&E&1&&T)if(_===0)T.beforeEnter(v),r(v,h,g),Ne(()=>T.enter(v),b);else{const{leave:N,delayLeave:F,afterLeave:W}=T,ee=()=>{d.ctx.isUnmounted?s(v):r(v,h,g)},oe=()=>{v._isLeaving&&v[tt](!0),N(v,()=>{ee(),W&&W()})};F?F(v,ee,oe):oe()}else r(v,h,g)},Oe=(d,h,g,_=!1,b=!1)=>{const{type:v,props:R,ref:T,children:S,dynamicChildren:E,shapeFlag:V,patchFlag:N,dirs:F,cacheIndex:W,memo:ee}=d;if(N===-2&&(b=!1),T!=null&&(Et(),Hn(T,null,g,d,!0),It()),W!=null&&(h.renderCache[W]=void 0),V&256){h.ctx.deactivate(d);return}const oe=V&1&&F,le=!jn(d);let ge;if(le&&(ge=R&&R.onVnodeBeforeUnmount)&&Ze(ge,h,d),V&6)zt(d.component,g,_);else{if(V&128){d.suspense.unmount(g,_);return}oe&&qt(d,null,h,"beforeUnmount"),V&64?d.type.remove(d,h,g,U,_):E&&!E.hasOnce&&(v!==rt||N>0&&N&64)?Me(E,h,g,!1,!0):(v===rt&&N&384||!b&&V&16)&&Me(S,h,g),_&&un(d)}const ve=ee!=null&&W==null;(le&&(ge=R&&R.onVnodeUnmounted)||oe||ve)&&Ne(()=>{ge&&Ze(ge,h,d),oe&&qt(d,null,h,"unmounted"),ve&&(d.el=null)},g)},un=d=>{const{type:h,el:g,anchor:_,transition:b}=d;if(h===rt){fn(g,_);return}if(h===Sr){k(d);return}const v=()=>{s(g),b&&!b.persisted&&b.afterLeave&&b.afterLeave()};if(d.shapeFlag&1&&b&&!b.persisted){const{leave:R,delayLeave:T}=b,S=()=>R(g,v);T?T(d.el,v,S):S()}else v()},fn=(d,h)=>{let g;for(;d!==h;)g=p(d),s(d),d=g;s(h)},zt=(d,h,g)=>{const{bum:_,scope:b,job:v,subTree:R,um:T,m:S,a:E}=d;ho(S),ho(E),_&&Ir(_),b.stop(),v&&(v.flags|=8,Oe(R,d,h,g)),T&&Ne(T,h),Ne(()=>{d.isUnmounted=!0},h)},Me=(d,h,g,_=!1,b=!1,v=0)=>{for(let R=v;R<d.length;R++)Oe(d[R],h,g,_,b)},y=d=>{if(d.shapeFlag&6)return y(d.component.subTree);if(d.shapeFlag&128)return d.suspense.next();const h=p(d.anchor||d.el),g=h&&h[uf];return g?p(g):h};let L=!1;const P=(d,h,g)=>{let _;d==null?h._vnode&&(Oe(h._vnode,null,null,!0),_=h._vnode.component):w(h._vnode||null,d,h,null,null,null,g),h._vnode=d,L||(L=!0,eo(_),lc(),L=!1)},U={p:w,um:Oe,m:Je,r:un,mt:pe,mc:K,pc:te,pbc:$,n:y,o:e};return{render:P,hydrate:void 0,createApp:kf(P)}}function Ts({type:e,props:t},n){return n==="svg"&&e==="foreignObject"||n==="mathml"&&e==="annotation-xml"&&t&&t.encoding&&t.encoding.includes("html")?void 0:n}function Jt({effect:e,job:t},n){n?(e.flags|=32,t.flags|=4):(e.flags&=-33,t.flags&=-5)}function qf(e,t){return(!e||e&&!e.pendingBranch)&&t&&!t.persisted}function jc(e,t,n=!1){const r=e.children,s=t.children;if(B(r)&&B(s))for(let i=0;i<r.length;i++){const o=r[i];let a=s[i];a.shapeFlag&1&&!a.dynamicChildren&&((a.patchFlag<=0||a.patchFlag===32)&&(a=s[i]=ht(s[i]),a.el=o.el),!n&&a.patchFlag!==-2&&jc(o,a)),a.type===us&&(a.patchFlag===-1&&(a=s[i]=ht(a)),a.el=o.el),a.type===Ae&&!a.el&&(a.el=o.el)}}function Jf(e){const t=e.slice(),n=[0];let r,s,i,o,a;const c=e.length;for(r=0;r<c;r++){const l=e[r];if(l!==0){if(s=n[n.length-1],e[s]<l){t[r]=s,n.push(r);continue}for(i=0,o=n.length-1;i<o;)a=i+o>>1,e[n[a]]<l?i=a+1:o=a;l<e[n[i]]&&(i>0&&(t[r]=n[i-1]),n[i]=r)}}for(i=n.length,o=n[i-1];i-- >0;)n[i]=o,o=t[o];return n}function $c(e){const t=e.subTree.component;if(t)return t.asyncDep&&!t.asyncResolved?t:$c(t)}function ho(e){if(e)for(let t=0;t<e.length;t++)e[t].flags|=8}function Wc(e){if(e.placeholder)return e.placeholder;const t=e.component;return t?Wc(t.subTree):null}const Kc=e=>e.__isSuspense;function Yf(e,t){t&&t.pendingBranch?B(e)?t.effects.push(...e):t.effects.push(e):rf(e)}const rt=Symbol.for("v-fgt"),us=Symbol.for("v-txt"),Ae=Symbol.for("v-cmt"),Sr=Symbol.for("v-stc"),Wn=[];let Le=null;function Gc(e=!1){Wn.push(Le=e?null:[])}function Xf(){Wn.pop(),Le=Wn[Wn.length-1]||null}let Qn=1;function Ur(e,t=!1){Qn+=e,e<0&&Le&&t&&(Le.hasOnce=!0)}function zc(e){return e.dynamicChildren=Qn>0?Le||mn:null,Xf(),Qn>0&&Le&&Le.push(e),e}function Qf(e,t,n,r,s,i){return zc(Jc(e,t,n,r,s,i,!0))}function Zf(e,t,n,r,s){return zc(Ce(e,t,n,r,s,!0))}function Fr(e){return e?e.__v_isVNode===!0:!1}function en(e,t){return e.type===t.type&&e.key===t.key}const qc=({key:e})=>e??null,Tr=({ref:e,ref_key:t,ref_for:n})=>(typeof e=="number"&&(e=""+e),e!=null?he(e)||de(e)||G(e)?{i:De,r:e,k:t,f:!!n}:e:null);function Jc(e,t=null,n=null,r=0,s=null,i=e===rt?0:1,o=!1,a=!1){const c={__v_isVNode:!0,__v_skip:!0,type:e,props:t,key:t&&qc(t),ref:t&&Tr(t),scopeId:fc,slotScopeIds:null,children:n,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:i,patchFlag:r,dynamicProps:s,dynamicChildren:null,appContext:null,ctx:De};return a?(Ri(c,n),i&128&&e.normalize(c)):n&&(c.shapeFlag|=he(n)?8:16),Qn>0&&!o&&Le&&(c.patchFlag>0||i&6)&&c.patchFlag!==32&&Le.push(c),c}const Ce=ed;function ed(e,t=null,n=null,r=0,s=null,i=!1){if((!e||e===Cc)&&(e=Ae),Fr(e)){const a=Ht(e,t,!0);return n&&Ri(a,n),Qn>0&&!i&&Le&&(a.shapeFlag&6?Le[Le.indexOf(e)]=a:Le.push(a)),a.patchFlag=-2,a}if(dd(e)&&(e=e.__vccOpts),t){t=td(t);let{class:a,style:c}=t;a&&!he(a)&&(t.class=mi(a)),se(c)&&(ss(c)&&!B(c)&&(c=_e({},c)),t.style=gi(c))}const o=he(e)?1:Kc(e)?128:pc(e)?64:se(e)?4:G(e)?2:0;return Jc(e,t,n,r,s,o,i,!0)}function td(e){return e?ss(e)||Mc(e)?_e({},e):e:null}function Ht(e,t,n=!1,r=!1){const{props:s,ref:i,patchFlag:o,children:a,transition:c}=e,l=t?rd(s||{},t):s,u={__v_isVNode:!0,__v_skip:!0,type:e.type,props:l,key:l&&qc(l),ref:t&&t.ref?n&&i?B(i)?i.concat(Tr(t)):[i,Tr(t)]:Tr(t):i,scopeId:e.scopeId,slotScopeIds:e.slotScopeIds,children:a,target:e.target,targetStart:e.targetStart,targetAnchor:e.targetAnchor,staticCount:e.staticCount,shapeFlag:e.shapeFlag,patchFlag:t&&e.type!==rt?o===-1?16:o|16:o,dynamicProps:e.dynamicProps,dynamicChildren:e.dynamicChildren,appContext:e.appContext,dirs:e.dirs,transition:c,component:e.component,suspense:e.suspense,ssContent:e.ssContent&&Ht(e.ssContent),ssFallback:e.ssFallback&&Ht(e.ssFallback),placeholder:e.placeholder,el:e.el,anchor:e.anchor,ctx:e.ctx,ce:e.ce};return c&&r&&Xn(u,c.clone(u)),u}function nd(e=" ",t=0){return Ce(us,null,e,t)}function cv(e,t){const n=Ce(Sr,null,e);return n.staticCount=t,n}function lv(e="",t=!1){return t?(Gc(),Zf(Ae,null,e)):Ce(Ae,null,e)}function st(e){return e==null||typeof e=="boolean"?Ce(Ae):B(e)?Ce(rt,null,e.slice()):Fr(e)?ht(e):Ce(us,null,String(e))}function ht(e){return e.el===null&&e.patchFlag!==-1||e.memo?e:Ht(e)}function Ri(e,t){let n=0;const{shapeFlag:r}=e;if(t==null)t=null;else if(B(t))n=16;else if(typeof t=="object")if(r&65){const s=t.default;s&&(s._c&&(s._d=!1),Ri(e,s()),s._c&&(s._d=!0));return}else{n=32;const s=t._;!s&&!Mc(t)?t._ctx=De:s===3&&De&&(De.slots._===1?t._=1:(t._=2,e.patchFlag|=1024))}else G(t)?(t={default:t,_ctx:De},n=32):(t=String(t),r&64?(n=16,t=[nd(t)]):n=8);e.children=t,e.shapeFlag|=n}function rd(...e){const t={};for(let n=0;n<e.length;n++){const r=e[n];for(const s in r)if(s==="class")t.class!==r.class&&(t.class=mi([t.class,r.class]));else if(s==="style")t.style=gi([t.style,r.style]);else if(Jr(s)){const i=t[s],o=r[s];o&&i!==o&&!(B(i)&&i.includes(o))?t[s]=i?[].concat(i,o):o:o==null&&i==null&&!Yr(s)&&(t[s]=o)}else s!==""&&(t[s]=r[s])}return t}function Ze(e,t,n,r=null){ze(e,t,7,[n,r])}const sd=Nc();let id=0;function od(e,t,n){const r=e.type,s=(t?t.appContext:e.appContext)||sd,i={uid:id++,vnode:e,type:r,parent:t,appContext:s,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new Ha(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:t?t.provides:Object.create(s.provides),ids:t?t.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:Fc(r,s),emitsOptions:kc(r,s),emit:null,emitted:null,propsDefaults:ce,inheritAttrs:r.inheritAttrs,ctx:ce,data:ce,props:ce,attrs:ce,slots:ce,refs:ce,setupState:ce,setupContext:null,suspense:n,suspenseId:n?n.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return i.ctx={_:i},i.root=t?t.root:i,i.emit=Lf.bind(null,i),e.ce&&e.ce(i),i}let Ee=null;const Pi=()=>Ee||De;let Br,Ys;{const e=ns(),t=(n,r)=>{let s;return(s=e[n])||(s=e[n]=[]),s.push(r),i=>{s.length>1?s.forEach(o=>o(i)):s[0](i)}};Br=t("__VUE_INSTANCE_SETTERS__",n=>Ee=n),Ys=t("__VUE_SSR_SETTERS__",n=>Zn=n)}const ur=e=>{const t=Ee;return Br(e),e.scope.on(),()=>{e.scope.off(),Br(t)}},po=()=>{Ee&&Ee.scope.off(),Br(null)};function Yc(e){return e.vnode.shapeFlag&4}let Zn=!1;function ad(e,t=!1,n=!1){t&&Ys(t);const{props:r,children:s}=e.vnode,i=Yc(e);Vf(e,r,i,t),Wf(e,s,n||t);const o=i?cd(e,t):void 0;return t&&Ys(!1),o}function cd(e,t){const n=e.type;e.accessCache=Object.create(null),e.proxy=new Proxy(e.ctx,Tf);const{setup:r}=n;if(r){Et();const s=e.setupContext=r.length>1?ud(e):null,i=ur(e),o=lr(r,e,0,[e.props,s]),a=La(o);if(It(),i(),(a||e.sp)&&!jn(e)&&Ec(e),a){if(o.then(po,po),t)return o.then(c=>{go(e,c)}).catch(c=>{is(c,e,0)});e.asyncDep=o}else go(e,o)}else Xc(e)}function go(e,t,n){G(t)?e.type.__ssrInlineRender?e.ssrRender=t:e.render=t:se(t)&&(e.setupState=oc(t)),Xc(e)}function Xc(e,t,n){const r=e.type;e.render||(e.render=r.render||ot);{const s=ur(e);Et();try{Af(e)}finally{It(),s()}}}const ld={get(e,t){return be(e,"get",""),e[t]}};function ud(e){const t=n=>{e.exposed=n||{}};return{attrs:new Proxy(e.attrs,ld),slots:e.slots,emit:e.emit,expose:t}}function fs(e){return e.exposed?e.exposeProxy||(e.exposeProxy=new Proxy(oc(wi(e.exposed)),{get(t,n){if(n in t)return t[n];if(n in $n)return $n[n](e)},has(t,n){return n in t||n in $n}})):e.proxy}function fd(e,t=!0){return G(e)?e.displayName||e.name:e.name||t&&e.__name}function dd(e){return G(e)&&"__vccOpts"in e}const Be=(e,t)=>Qu(e,t,Zn);function Oi(e,t,n){try{Ur(-1);const r=arguments.length;return r===2?se(t)&&!B(t)?Fr(t)?Ce(e,null,[t]):Ce(e,t):Ce(e,null,t):(r>3?n=Array.prototype.slice.call(arguments,2):r===3&&Fr(n)&&(n=[n]),Ce(e,t,n))}finally{Ur(1)}}const hd="3.5.32";/**
* @vue/runtime-dom v3.5.32
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let Xs;const mo=typeof window<"u"&&window.trustedTypes;if(mo)try{Xs=mo.createPolicy("vue",{createHTML:e=>e})}catch{}const Qc=Xs?e=>Xs.createHTML(e):e=>e,pd="http://www.w3.org/2000/svg",gd="http://www.w3.org/1998/Math/MathML",dt=typeof document<"u"?document:null,_o=dt&&dt.createElement("template"),md={insert:(e,t,n)=>{t.insertBefore(e,n||null)},remove:e=>{const t=e.parentNode;t&&t.removeChild(e)},createElement:(e,t,n,r)=>{const s=t==="svg"?dt.createElementNS(pd,e):t==="mathml"?dt.createElementNS(gd,e):n?dt.createElement(e,{is:n}):dt.createElement(e);return e==="select"&&r&&r.multiple!=null&&s.setAttribute("multiple",r.multiple),s},createText:e=>dt.createTextNode(e),createComment:e=>dt.createComment(e),setText:(e,t)=>{e.nodeValue=t},setElementText:(e,t)=>{e.textContent=t},parentNode:e=>e.parentNode,nextSibling:e=>e.nextSibling,querySelector:e=>dt.querySelector(e),setScopeId(e,t){e.setAttribute(t,"")},insertStaticContent(e,t,n,r,s,i){const o=n?n.previousSibling:t.lastChild;if(s&&(s===i||s.nextSibling))for(;t.insertBefore(s.cloneNode(!0),n),!(s===i||!(s=s.nextSibling)););else{_o.innerHTML=Qc(r==="svg"?`<svg>${e}</svg>`:r==="mathml"?`<math>${e}</math>`:e);const a=_o.content;if(r==="svg"||r==="mathml"){const c=a.firstChild;for(;c.firstChild;)a.appendChild(c.firstChild);a.removeChild(c)}t.insertBefore(a,n)}return[o?o.nextSibling:t.firstChild,n?n.previousSibling:t.lastChild]}},Pt="transition",kn="animation",er=Symbol("_vtc"),Zc={name:String,type:String,css:{type:Boolean,default:!0},duration:[String,Number,Object],enterFromClass:String,enterActiveClass:String,enterToClass:String,appearFromClass:String,appearActiveClass:String,appearToClass:String,leaveFromClass:String,leaveActiveClass:String,leaveToClass:String},_d=_e({},gc,Zc),vd=e=>(e.displayName="Transition",e.props=_d,e),uv=vd((e,{slots:t})=>Oi(hf,yd(e),t)),Yt=(e,t=[])=>{B(e)?e.forEach(n=>n(...t)):e&&e(...t)},vo=e=>e?B(e)?e.some(t=>t.length>1):e.length>1:!1;function yd(e){const t={};for(const O in e)O in Zc||(t[O]=e[O]);if(e.css===!1)return t;const{name:n="v",type:r,duration:s,enterFromClass:i=`${n}-enter-from`,enterActiveClass:o=`${n}-enter-active`,enterToClass:a=`${n}-enter-to`,appearFromClass:c=i,appearActiveClass:l=o,appearToClass:u=a,leaveFromClass:f=`${n}-leave-from`,leaveActiveClass:p=`${n}-leave-active`,leaveToClass:m=`${n}-leave-to`}=e,I=bd(s),w=I&&I[0],M=I&&I[1],{onBeforeEnter:x,onEnter:A,onEnterCancelled:D,onLeave:k,onLeaveCancelled:H,onBeforeAppear:Z=x,onAppear:q=A,onAppearCancelled:K=D}=t,C=(O,J,pe,Ie)=>{O._enterCancelled=Ie,Xt(O,J?u:a),Xt(O,J?l:o),pe&&pe()},$=(O,J)=>{O._isLeaving=!1,Xt(O,f),Xt(O,m),Xt(O,p),J&&J()},X=O=>(J,pe)=>{const Ie=O?q:A,ie=()=>C(J,O,pe);Yt(Ie,[J,ie]),yo(()=>{Xt(J,O?c:i),ut(J,O?u:a),vo(Ie)||bo(J,r,w,ie)})};return _e(t,{onBeforeEnter(O){Yt(x,[O]),ut(O,i),ut(O,o)},onBeforeAppear(O){Yt(Z,[O]),ut(O,c),ut(O,l)},onEnter:X(!1),onAppear:X(!0),onLeave(O,J){O._isLeaving=!0;const pe=()=>$(O,J);ut(O,f),O._enterCancelled?(ut(O,p),wo(O)):(wo(O),ut(O,p)),yo(()=>{O._isLeaving&&(Xt(O,f),ut(O,m),vo(k)||bo(O,r,M,pe))}),Yt(k,[O,pe])},onEnterCancelled(O){C(O,!1,void 0,!0),Yt(D,[O])},onAppearCancelled(O){C(O,!0,void 0,!0),Yt(K,[O])},onLeaveCancelled(O){$(O),Yt(H,[O])}})}function bd(e){if(e==null)return null;if(se(e))return[As(e.enter),As(e.leave)];{const t=As(e);return[t,t]}}function As(e){return gu(e)}function ut(e,t){t.split(/\s+/).forEach(n=>n&&e.classList.add(n)),(e[er]||(e[er]=new Set)).add(t)}function Xt(e,t){t.split(/\s+/).forEach(r=>r&&e.classList.remove(r));const n=e[er];n&&(n.delete(t),n.size||(e[er]=void 0))}function yo(e){requestAnimationFrame(()=>{requestAnimationFrame(e)})}let Ed=0;function bo(e,t,n,r){const s=e._endId=++Ed,i=()=>{s===e._endId&&r()};if(n!=null)return setTimeout(i,n);const{type:o,timeout:a,propCount:c}=Id(e,t);if(!o)return r();const l=o+"end";let u=0;const f=()=>{e.removeEventListener(l,p),i()},p=m=>{m.target===e&&++u>=c&&f()};setTimeout(()=>{u<c&&f()},a+1),e.addEventListener(l,p)}function Id(e,t){const n=window.getComputedStyle(e),r=I=>(n[I]||"").split(", "),s=r(`${Pt}Delay`),i=r(`${Pt}Duration`),o=Eo(s,i),a=r(`${kn}Delay`),c=r(`${kn}Duration`),l=Eo(a,c);let u=null,f=0,p=0;t===Pt?o>0&&(u=Pt,f=o,p=i.length):t===kn?l>0&&(u=kn,f=l,p=c.length):(f=Math.max(o,l),u=f>0?o>l?Pt:kn:null,p=u?u===Pt?i.length:c.length:0);const m=u===Pt&&/\b(?:transform|all)(?:,|$)/.test(r(`${Pt}Property`).toString());return{type:u,timeout:f,propCount:p,hasTransform:m}}function Eo(e,t){for(;e.length<t.length;)e=e.concat(e);return Math.max(...t.map((n,r)=>Io(n)+Io(e[r])))}function Io(e){return e==="auto"?0:Number(e.slice(0,-1).replace(",","."))*1e3}function wo(e){return(e?e.ownerDocument:document).body.offsetHeight}function wd(e,t,n){const r=e[er];r&&(t=(t?[t,...r]:[...r]).join(" ")),t==null?e.removeAttribute("class"):n?e.setAttribute("class",t):e.className=t}const So=Symbol("_vod"),Sd=Symbol("_vsh"),Td=Symbol(""),Ad=/(?:^|;)\s*display\s*:/;function Cd(e,t,n){const r=e.style,s=he(n);let i=!1;if(n&&!s){if(t)if(he(t))for(const o of t.split(";")){const a=o.slice(0,o.indexOf(":")).trim();n[a]==null&&Ar(r,a,"")}else for(const o in t)n[o]==null&&Ar(r,o,"");for(const o in n)o==="display"&&(i=!0),Ar(r,o,n[o])}else if(s){if(t!==n){const o=r[Td];o&&(n+=";"+o),r.cssText=n,i=Ad.test(n)}}else t&&e.removeAttribute("style");So in e&&(e[So]=i?r.display:"",e[Sd]&&(r.display="none"))}const To=/\s*!important$/;function Ar(e,t,n){if(B(n))n.forEach(r=>Ar(e,t,r));else if(n==null&&(n=""),t.startsWith("--"))e.setProperty(t,n);else{const r=Rd(e,t);To.test(n)?e.setProperty(jt(r),n.replace(To,""),"important"):e[r]=n}}const Ao=["Webkit","Moz","ms"],Cs={};function Rd(e,t){const n=Cs[t];if(n)return n;let r=Re(t);if(r!=="filter"&&r in e)return Cs[t]=r;r=es(r);for(let s=0;s<Ao.length;s++){const i=Ao[s]+r;if(i in e)return Cs[t]=i}return t}const Co="http://www.w3.org/1999/xlink";function Ro(e,t,n,r,s,i=Eu(t)){r&&t.startsWith("xlink:")?n==null?e.removeAttributeNS(Co,t.slice(6,t.length)):e.setAttributeNS(Co,t,n):n==null||i&&!Fa(n)?e.removeAttribute(t):e.setAttribute(t,i?"":He(n)?String(n):n)}function Po(e,t,n,r,s){if(t==="innerHTML"||t==="textContent"){n!=null&&(e[t]=t==="innerHTML"?Qc(n):n);return}const i=e.tagName;if(t==="value"&&i!=="PROGRESS"&&!i.includes("-")){const a=i==="OPTION"?e.getAttribute("value")||"":e.value,c=n==null?e.type==="checkbox"?"on":"":String(n);(a!==c||!("_value"in e))&&(e.value=c),n==null&&e.removeAttribute(t),e._value=n;return}let o=!1;if(n===""||n==null){const a=typeof e[t];a==="boolean"?n=Fa(n):n==null&&a==="string"?(n="",o=!0):a==="number"&&(n=0,o=!0)}try{e[t]=n}catch{}o&&e.removeAttribute(s||t)}function tn(e,t,n,r){e.addEventListener(t,n,r)}function Pd(e,t,n,r){e.removeEventListener(t,n,r)}const Oo=Symbol("_vei");function Od(e,t,n,r,s=null){const i=e[Oo]||(e[Oo]={}),o=i[t];if(r&&o)o.value=r;else{const[a,c]=Nd(t);if(r){const l=i[t]=Ld(r,s);tn(e,a,l,c)}else o&&(Pd(e,a,o,c),i[t]=void 0)}}const No=/(?:Once|Passive|Capture)$/;function Nd(e){let t;if(No.test(e)){t={};let r;for(;r=e.match(No);)e=e.slice(0,e.length-r[0].length),t[r[0].toLowerCase()]=!0}return[e[2]===":"?e.slice(3):jt(e.slice(2)),t]}let Rs=0;const kd=Promise.resolve(),Dd=()=>Rs||(kd.then(()=>Rs=0),Rs=Date.now());function Ld(e,t){const n=r=>{if(!r._vts)r._vts=Date.now();else if(r._vts<=n.attached)return;ze(xd(r,n.value),t,5,[r])};return n.value=e,n.attached=Dd(),n}function xd(e,t){if(B(t)){const n=e.stopImmediatePropagation;return e.stopImmediatePropagation=()=>{n.call(e),e._stopped=!0},t.map(r=>s=>!s._stopped&&r&&r(s))}else return t}const ko=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&e.charCodeAt(2)>96&&e.charCodeAt(2)<123,Md=(e,t,n,r,s,i)=>{const o=s==="svg";t==="class"?wd(e,r,o):t==="style"?Cd(e,n,r):Jr(t)?Yr(t)||Od(e,t,n,r,i):(t[0]==="."?(t=t.slice(1),!0):t[0]==="^"?(t=t.slice(1),!1):Ud(e,t,r,o))?(Po(e,t,r),!e.tagName.includes("-")&&(t==="value"||t==="checked"||t==="selected")&&Ro(e,t,r,o,i,t!=="value")):e._isVueCE&&(Fd(e,t)||e._def.__asyncLoader&&(/[A-Z]/.test(t)||!he(r)))?Po(e,Re(t),r,i,t):(t==="true-value"?e._trueValue=r:t==="false-value"&&(e._falseValue=r),Ro(e,t,r,o))};function Ud(e,t,n,r){if(r)return!!(t==="innerHTML"||t==="textContent"||t in e&&ko(t)&&G(n));if(t==="spellcheck"||t==="draggable"||t==="translate"||t==="autocorrect"||t==="sandbox"&&e.tagName==="IFRAME"||t==="form"||t==="list"&&e.tagName==="INPUT"||t==="type"&&e.tagName==="TEXTAREA")return!1;if(t==="width"||t==="height"){const s=e.tagName;if(s==="IMG"||s==="VIDEO"||s==="CANVAS"||s==="SOURCE")return!1}return ko(t)&&he(n)?!1:t in e}function Fd(e,t){const n=e._def.props;if(!n)return!1;const r=Re(t);return Array.isArray(n)?n.some(s=>Re(s)===r):Object.keys(n).some(s=>Re(s)===r)}const Vr=e=>{const t=e.props["onUpdate:modelValue"]||!1;return B(t)?n=>Ir(t,n):t};function Bd(e){e.target.composing=!0}function Do(e){const t=e.target;t.composing&&(t.composing=!1,t.dispatchEvent(new Event("input")))}const yn=Symbol("_assign");function Lo(e,t,n){return t&&(e=e.trim()),n&&(e=ts(e)),e}const fv={created(e,{modifiers:{lazy:t,trim:n,number:r}},s){e[yn]=Vr(s);const i=r||s.props&&s.props.type==="number";tn(e,t?"change":"input",o=>{o.target.composing||e[yn](Lo(e.value,n,i))}),(n||i)&&tn(e,"change",()=>{e.value=Lo(e.value,n,i)}),t||(tn(e,"compositionstart",Bd),tn(e,"compositionend",Do),tn(e,"change",Do))},mounted(e,{value:t}){e.value=t??""},beforeUpdate(e,{value:t,oldValue:n,modifiers:{lazy:r,trim:s,number:i}},o){if(e[yn]=Vr(o),e.composing)return;const a=(i||e.type==="number")&&!/^0\d/.test(e.value)?ts(e.value):e.value,c=t??"";if(a===c)return;const l=e.getRootNode();(l instanceof Document||l instanceof ShadowRoot)&&l.activeElement===e&&e.type!=="range"&&(r&&t===n||s&&e.value.trim()===c)||(e.value=c)}},dv={deep:!0,created(e,{value:t,modifiers:{number:n}},r){const s=Xr(t);tn(e,"change",()=>{const i=Array.prototype.filter.call(e.options,o=>o.selected).map(o=>n?ts(Hr(o)):Hr(o));e[yn](e.multiple?s?new Set(i):i:i[0]),e._assigning=!0,os(()=>{e._assigning=!1})}),e[yn]=Vr(r)},mounted(e,{value:t}){xo(e,t)},beforeUpdate(e,t,n){e[yn]=Vr(n)},updated(e,{value:t}){e._assigning||xo(e,t)}};function xo(e,t){const n=e.multiple,r=B(t);if(!(n&&!r&&!Xr(t))){for(let s=0,i=e.options.length;s<i;s++){const o=e.options[s],a=Hr(o);if(n)if(r){const c=typeof a;c==="string"||c==="number"?o.selected=t.some(l=>String(l)===String(a)):o.selected=wu(t,a)>-1}else o.selected=t.has(a);else if(ar(Hr(o),t)){e.selectedIndex!==s&&(e.selectedIndex=s);return}}!n&&e.selectedIndex!==-1&&(e.selectedIndex=-1)}}function Hr(e){return"_value"in e?e._value:e.value}const Vd=["ctrl","shift","alt","meta"],Hd={stop:e=>e.stopPropagation(),prevent:e=>e.preventDefault(),self:e=>e.target!==e.currentTarget,ctrl:e=>!e.ctrlKey,shift:e=>!e.shiftKey,alt:e=>!e.altKey,meta:e=>!e.metaKey,left:e=>"button"in e&&e.button!==0,middle:e=>"button"in e&&e.button!==1,right:e=>"button"in e&&e.button!==2,exact:(e,t)=>Vd.some(n=>e[`${n}Key`]&&!t.includes(n))},hv=(e,t)=>{if(!e)return e;const n=e._withMods||(e._withMods={}),r=t.join(".");return n[r]||(n[r]=((s,...i)=>{for(let o=0;o<t.length;o++){const a=Hd[t[o]];if(a&&a(s,t))return}return e(s,...i)}))},jd={esc:"escape",space:" ",up:"arrow-up",left:"arrow-left",right:"arrow-right",down:"arrow-down",delete:"backspace"},pv=(e,t)=>{const n=e._withKeys||(e._withKeys={}),r=t.join(".");return n[r]||(n[r]=(s=>{if(!("key"in s))return;const i=jt(s.key);if(t.some(o=>o===i||jd[o]===i))return e(s)}))},$d=_e({patchProp:Md},md);let Mo;function Wd(){return Mo||(Mo=Gf($d))}const Kd=((...e)=>{const t=Wd().createApp(...e),{mount:n}=t;return t.mount=r=>{const s=zd(r);if(!s)return;const i=t._component;!G(i)&&!i.render&&!i.template&&(i.template=s.innerHTML),s.nodeType===1&&(s.textContent="");const o=n(s,!1,Gd(s));return s instanceof Element&&(s.removeAttribute("v-cloak"),s.setAttribute("data-v-app","")),o},t});function Gd(e){if(e instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&e instanceof MathMLElement)return"mathml"}function zd(e){return he(e)?document.querySelector(e):e}/*!
 * pinia v2.3.1
 * (c) 2025 Eduardo San Martin Morote
 * @license MIT
 */let el;const ds=e=>el=e,tl=Symbol();function Qs(e){return e&&typeof e=="object"&&Object.prototype.toString.call(e)==="[object Object]"&&typeof e.toJSON!="function"}var Kn;(function(e){e.direct="direct",e.patchObject="patch object",e.patchFunction="patch function"})(Kn||(Kn={}));function qd(){const e=ja(!0),t=e.run(()=>Si({}));let n=[],r=[];const s=wi({install(i){ds(s),s._a=i,i.provide(tl,s),i.config.globalProperties.$pinia=s,r.forEach(o=>n.push(o)),r=[]},use(i){return this._a?n.push(i):r.push(i),this},_p:n,_a:null,_e:e,_s:new Map,state:t});return s}const nl=()=>{};function Uo(e,t,n,r=nl){e.push(t);const s=()=>{const i=e.indexOf(t);i>-1&&(e.splice(i,1),r())};return!n&&$a()&&Tu(s),s}function hn(e,...t){e.slice().forEach(n=>{n(...t)})}const Jd=e=>e(),Fo=Symbol(),Ps=Symbol();function Zs(e,t){e instanceof Map&&t instanceof Map?t.forEach((n,r)=>e.set(r,n)):e instanceof Set&&t instanceof Set&&t.forEach(e.add,e);for(const n in t){if(!t.hasOwnProperty(n))continue;const r=t[n],s=e[n];Qs(s)&&Qs(r)&&e.hasOwnProperty(n)&&!de(r)&&!yt(r)?e[n]=Zs(s,r):e[n]=r}return e}const Yd=Symbol();function Xd(e){return!Qs(e)||!e.hasOwnProperty(Yd)}const{assign:kt}=Object;function Qd(e){return!!(de(e)&&e.effect)}function Zd(e,t,n,r){const{state:s,actions:i,getters:o}=t,a=n.state.value[e];let c;function l(){a||(n.state.value[e]=s?s():{});const u=qu(n.state.value[e]);return kt(u,i,Object.keys(o||{}).reduce((f,p)=>(f[p]=wi(Be(()=>{ds(n);const m=n._s.get(e);return o[p].call(m,m)})),f),{}))}return c=rl(e,l,t,n,r,!0),c}function rl(e,t,n={},r,s,i){let o;const a=kt({actions:{}},n),c={deep:!0};let l,u,f=[],p=[],m;const I=r.state.value[e];!i&&!I&&(r.state.value[e]={});let w;function M(K){let C;l=u=!1,typeof K=="function"?(K(r.state.value[e]),C={type:Kn.patchFunction,storeId:e,events:m}):(Zs(r.state.value[e],K),C={type:Kn.patchObject,payload:K,storeId:e,events:m});const $=w=Symbol();os().then(()=>{w===$&&(l=!0)}),u=!0,hn(f,C,r.state.value[e])}const x=i?function(){const{state:C}=n,$=C?C():{};this.$patch(X=>{kt(X,$)})}:nl;function A(){o.stop(),f=[],p=[],r._s.delete(e)}const D=(K,C="")=>{if(Fo in K)return K[Ps]=C,K;const $=function(){ds(r);const X=Array.from(arguments),O=[],J=[];function pe(z){O.push(z)}function Ie(z){J.push(z)}hn(p,{args:X,name:$[Ps],store:H,after:pe,onError:Ie});let ie;try{ie=K.apply(this&&this.$id===e?this:H,X)}catch(z){throw hn(J,z),z}return ie instanceof Promise?ie.then(z=>(hn(O,z),z)).catch(z=>(hn(J,z),Promise.reject(z))):(hn(O,ie),ie)};return $[Fo]=!0,$[Ps]=C,$},k={_p:r,$id:e,$onAction:Uo.bind(null,p),$patch:M,$reset:x,$subscribe(K,C={}){const $=Uo(f,K,C.detached,()=>X()),X=o.run(()=>Vn(()=>r.state.value[e],O=>{(C.flush==="sync"?u:l)&&K({storeId:e,type:Kn.direct,events:m},O)},kt({},c,C)));return $},$dispose:A},H=cr(k);r._s.set(e,H);const q=(r._a&&r._a.runWithContext||Jd)(()=>r._e.run(()=>(o=ja()).run(()=>t({action:D}))));for(const K in q){const C=q[K];if(de(C)&&!Qd(C)||yt(C))i||(I&&Xd(C)&&(de(C)?C.value=I[K]:Zs(C,I[K])),r.state.value[e][K]=C);else if(typeof C=="function"){const $=D(C,K);q[K]=$,a.actions[K]=C}}return kt(H,q),kt(Q(H),q),Object.defineProperty(H,"$state",{get:()=>r.state.value[e],set:K=>{M(C=>{kt(C,K)})}}),r._p.forEach(K=>{kt(H,o.run(()=>K({store:H,app:r._a,pinia:r,options:a})))}),I&&i&&n.hydrate&&n.hydrate(H.$state,I),l=!0,u=!0,H}/*! #__NO_SIDE_EFFECTS__ */function eh(e,t,n){let r,s;const i=typeof t=="function";typeof e=="string"?(r=e,s=i?n:t):(s=e,r=e.id);function o(a,c){const l=of();return a=a||(l?Ve(tl,null):null),a&&ds(a),a=el,a._s.has(r)||(i?rl(r,t,s,a):Zd(r,s,a)),a._s.get(r)}return o.$id=r,o}const Bo="mytracker-theme",th=eh("theme",()=>{const e=Si(localStorage.getItem(Bo)==="light"?"light":"dark");function t(){document.documentElement.classList.toggle("light",e.value==="light")}function n(i){e.value=i==="light"?"light":"dark",localStorage.setItem(Bo,e.value),t()}function r(){n(e.value==="light"?"dark":"light")}function s(){t()}return{theme:e,setTheme:n,toggle:r,init:s}}),nh={class:"min-h-screen bg-base-0"},rh={__name:"App",setup(e){return th().init(),(t,n)=>{const r=Sf("router-view");return Gc(),Qf("div",nh,[Ce(r)])}}},sh="modulepreload",ih=function(e){return"/"+e},Vo={},Fe=function(t,n,r){let s=Promise.resolve();if(n&&n.length>0){let o=function(l){return Promise.all(l.map(u=>Promise.resolve(u).then(f=>({status:"fulfilled",value:f}),f=>({status:"rejected",reason:f}))))};document.getElementsByTagName("link");const a=document.querySelector("meta[property=csp-nonce]"),c=(a==null?void 0:a.nonce)||(a==null?void 0:a.getAttribute("nonce"));s=o(n.map(l=>{if(l=ih(l),l in Vo)return;Vo[l]=!0;const u=l.endsWith(".css"),f=u?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${l}"]${f}`))return;const p=document.createElement("link");if(p.rel=u?"stylesheet":sh,u||(p.as="script"),p.crossOrigin="",p.href=l,c&&p.setAttribute("nonce",c),document.head.appendChild(p),u)return new Promise((m,I)=>{p.addEventListener("load",m),p.addEventListener("error",()=>I(new Error(`Unable to preload CSS for ${l}`)))})}))}function i(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return s.then(o=>{for(const a of o||[])a.status==="rejected"&&i(a.reason);return t().catch(i)})};/*!
 * vue-router v4.6.4
 * (c) 2025 Eduardo San Martin Morote
 * @license MIT
 */const gn=typeof document<"u";function sl(e){return typeof e=="object"||"displayName"in e||"props"in e||"__vccOpts"in e}function oh(e){return e.__esModule||e[Symbol.toStringTag]==="Module"||e.default&&sl(e.default)}const ne=Object.assign;function Os(e,t){const n={};for(const r in t){const s=t[r];n[r]=qe(s)?s.map(e):e(s)}return n}const Gn=()=>{},qe=Array.isArray;function Ho(e,t){const n={};for(const r in e)n[r]=r in t?t[r]:e[r];return n}const il=/#/g,ah=/&/g,ch=/\//g,lh=/=/g,uh=/\?/g,ol=/\+/g,fh=/%5B/g,dh=/%5D/g,al=/%5E/g,hh=/%60/g,cl=/%7B/g,ph=/%7C/g,ll=/%7D/g,gh=/%20/g;function Ni(e){return e==null?"":encodeURI(""+e).replace(ph,"|").replace(fh,"[").replace(dh,"]")}function mh(e){return Ni(e).replace(cl,"{").replace(ll,"}").replace(al,"^")}function ei(e){return Ni(e).replace(ol,"%2B").replace(gh,"+").replace(il,"%23").replace(ah,"%26").replace(hh,"`").replace(cl,"{").replace(ll,"}").replace(al,"^")}function _h(e){return ei(e).replace(lh,"%3D")}function vh(e){return Ni(e).replace(il,"%23").replace(uh,"%3F")}function yh(e){return vh(e).replace(ch,"%2F")}function tr(e){if(e==null)return null;try{return decodeURIComponent(""+e)}catch{}return""+e}const bh=/\/$/,Eh=e=>e.replace(bh,"");function Ns(e,t,n="/"){let r,s={},i="",o="";const a=t.indexOf("#");let c=t.indexOf("?");return c=a>=0&&c>a?-1:c,c>=0&&(r=t.slice(0,c),i=t.slice(c,a>0?a:t.length),s=e(i.slice(1))),a>=0&&(r=r||t.slice(0,a),o=t.slice(a,t.length)),r=Th(r??t,n),{fullPath:r+i+o,path:r,query:s,hash:tr(o)}}function Ih(e,t){const n=t.query?e(t.query):"";return t.path+(n&&"?")+n+(t.hash||"")}function jo(e,t){return!t||!e.toLowerCase().startsWith(t.toLowerCase())?e:e.slice(t.length)||"/"}function wh(e,t,n){const r=t.matched.length-1,s=n.matched.length-1;return r>-1&&r===s&&Tn(t.matched[r],n.matched[s])&&ul(t.params,n.params)&&e(t.query)===e(n.query)&&t.hash===n.hash}function Tn(e,t){return(e.aliasOf||e)===(t.aliasOf||t)}function ul(e,t){if(Object.keys(e).length!==Object.keys(t).length)return!1;for(var n in e)if(!Sh(e[n],t[n]))return!1;return!0}function Sh(e,t){return qe(e)?$o(e,t):qe(t)?$o(t,e):(e==null?void 0:e.valueOf())===(t==null?void 0:t.valueOf())}function $o(e,t){return qe(t)?e.length===t.length&&e.every((n,r)=>n===t[r]):e.length===1&&e[0]===t}function Th(e,t){if(e.startsWith("/"))return e;if(!e)return t;const n=t.split("/"),r=e.split("/"),s=r[r.length-1];(s===".."||s===".")&&r.push("");let i=n.length-1,o,a;for(o=0;o<r.length;o++)if(a=r[o],a!==".")if(a==="..")i>1&&i--;else break;return n.slice(0,i).join("/")+"/"+r.slice(o).join("/")}const Ot={path:"/",name:void 0,params:{},query:{},hash:"",fullPath:"/",matched:[],meta:{},redirectedFrom:void 0};let ti=(function(e){return e.pop="pop",e.push="push",e})({}),ks=(function(e){return e.back="back",e.forward="forward",e.unknown="",e})({});function Ah(e){if(!e)if(gn){const t=document.querySelector("base");e=t&&t.getAttribute("href")||"/",e=e.replace(/^\w+:\/\/[^\/]+/,"")}else e="/";return e[0]!=="/"&&e[0]!=="#"&&(e="/"+e),Eh(e)}const Ch=/^[^#]+#/;function Rh(e,t){return e.replace(Ch,"#")+t}function Ph(e,t){const n=document.documentElement.getBoundingClientRect(),r=e.getBoundingClientRect();return{behavior:t.behavior,left:r.left-n.left-(t.left||0),top:r.top-n.top-(t.top||0)}}const hs=()=>({left:window.scrollX,top:window.scrollY});function Oh(e){let t;if("el"in e){const n=e.el,r=typeof n=="string"&&n.startsWith("#"),s=typeof n=="string"?r?document.getElementById(n.slice(1)):document.querySelector(n):n;if(!s)return;t=Ph(s,e)}else t=e;"scrollBehavior"in document.documentElement.style?window.scrollTo(t):window.scrollTo(t.left!=null?t.left:window.scrollX,t.top!=null?t.top:window.scrollY)}function Wo(e,t){return(history.state?history.state.position-t:-1)+e}const ni=new Map;function Nh(e,t){ni.set(e,t)}function kh(e){const t=ni.get(e);return ni.delete(e),t}function Dh(e){return typeof e=="string"||e&&typeof e=="object"}function fl(e){return typeof e=="string"||typeof e=="symbol"}let fe=(function(e){return e[e.MATCHER_NOT_FOUND=1]="MATCHER_NOT_FOUND",e[e.NAVIGATION_GUARD_REDIRECT=2]="NAVIGATION_GUARD_REDIRECT",e[e.NAVIGATION_ABORTED=4]="NAVIGATION_ABORTED",e[e.NAVIGATION_CANCELLED=8]="NAVIGATION_CANCELLED",e[e.NAVIGATION_DUPLICATED=16]="NAVIGATION_DUPLICATED",e})({});const dl=Symbol("");fe.MATCHER_NOT_FOUND+"",fe.NAVIGATION_GUARD_REDIRECT+"",fe.NAVIGATION_ABORTED+"",fe.NAVIGATION_CANCELLED+"",fe.NAVIGATION_DUPLICATED+"";function An(e,t){return ne(new Error,{type:e,[dl]:!0},t)}function ft(e,t){return e instanceof Error&&dl in e&&(t==null||!!(e.type&t))}const Lh=["params","query","hash"];function xh(e){if(typeof e=="string")return e;if(e.path!=null)return e.path;const t={};for(const n of Lh)n in e&&(t[n]=e[n]);return JSON.stringify(t,null,2)}function Mh(e){const t={};if(e===""||e==="?")return t;const n=(e[0]==="?"?e.slice(1):e).split("&");for(let r=0;r<n.length;++r){const s=n[r].replace(ol," "),i=s.indexOf("="),o=tr(i<0?s:s.slice(0,i)),a=i<0?null:tr(s.slice(i+1));if(o in t){let c=t[o];qe(c)||(c=t[o]=[c]),c.push(a)}else t[o]=a}return t}function Ko(e){let t="";for(let n in e){const r=e[n];if(n=_h(n),r==null){r!==void 0&&(t+=(t.length?"&":"")+n);continue}(qe(r)?r.map(s=>s&&ei(s)):[r&&ei(r)]).forEach(s=>{s!==void 0&&(t+=(t.length?"&":"")+n,s!=null&&(t+="="+s))})}return t}function Uh(e){const t={};for(const n in e){const r=e[n];r!==void 0&&(t[n]=qe(r)?r.map(s=>s==null?null:""+s):r==null?r:""+r)}return t}const Fh=Symbol(""),Go=Symbol(""),ps=Symbol(""),ki=Symbol(""),ri=Symbol("");function Dn(){let e=[];function t(r){return e.push(r),()=>{const s=e.indexOf(r);s>-1&&e.splice(s,1)}}function n(){e=[]}return{add:t,list:()=>e.slice(),reset:n}}function Lt(e,t,n,r,s,i=o=>o()){const o=r&&(r.enterCallbacks[s]=r.enterCallbacks[s]||[]);return()=>new Promise((a,c)=>{const l=p=>{p===!1?c(An(fe.NAVIGATION_ABORTED,{from:n,to:t})):p instanceof Error?c(p):Dh(p)?c(An(fe.NAVIGATION_GUARD_REDIRECT,{from:t,to:p})):(o&&r.enterCallbacks[s]===o&&typeof p=="function"&&o.push(p),a())},u=i(()=>e.call(r&&r.instances[s],t,n,l));let f=Promise.resolve(u);e.length<3&&(f=f.then(l)),f.catch(p=>c(p))})}function Ds(e,t,n,r,s=i=>i()){const i=[];for(const o of e)for(const a in o.components){let c=o.components[a];if(!(t!=="beforeRouteEnter"&&!o.instances[a]))if(sl(c)){const l=(c.__vccOpts||c)[t];l&&i.push(Lt(l,n,r,o,a,s))}else{let l=c();i.push(()=>l.then(u=>{if(!u)throw new Error(`Couldn't resolve component "${a}" at "${o.path}"`);const f=oh(u)?u.default:u;o.mods[a]=u,o.components[a]=f;const p=(f.__vccOpts||f)[t];return p&&Lt(p,n,r,o,a,s)()}))}}return i}function Bh(e,t){const n=[],r=[],s=[],i=Math.max(t.matched.length,e.matched.length);for(let o=0;o<i;o++){const a=t.matched[o];a&&(e.matched.find(l=>Tn(l,a))?r.push(a):n.push(a));const c=e.matched[o];c&&(t.matched.find(l=>Tn(l,c))||s.push(c))}return[n,r,s]}/*!
 * vue-router v4.6.4
 * (c) 2025 Eduardo San Martin Morote
 * @license MIT
 */let Vh=()=>location.protocol+"//"+location.host;function hl(e,t){const{pathname:n,search:r,hash:s}=t,i=e.indexOf("#");if(i>-1){let o=s.includes(e.slice(i))?e.slice(i).length:1,a=s.slice(o);return a[0]!=="/"&&(a="/"+a),jo(a,"")}return jo(n,e)+r+s}function Hh(e,t,n,r){let s=[],i=[],o=null;const a=({state:p})=>{const m=hl(e,location),I=n.value,w=t.value;let M=0;if(p){if(n.value=m,t.value=p,o&&o===I){o=null;return}M=w?p.position-w.position:0}else r(m);s.forEach(x=>{x(n.value,I,{delta:M,type:ti.pop,direction:M?M>0?ks.forward:ks.back:ks.unknown})})};function c(){o=n.value}function l(p){s.push(p);const m=()=>{const I=s.indexOf(p);I>-1&&s.splice(I,1)};return i.push(m),m}function u(){if(document.visibilityState==="hidden"){const{history:p}=window;if(!p.state)return;p.replaceState(ne({},p.state,{scroll:hs()}),"")}}function f(){for(const p of i)p();i=[],window.removeEventListener("popstate",a),window.removeEventListener("pagehide",u),document.removeEventListener("visibilitychange",u)}return window.addEventListener("popstate",a),window.addEventListener("pagehide",u),document.addEventListener("visibilitychange",u),{pauseListeners:c,listen:l,destroy:f}}function zo(e,t,n,r=!1,s=!1){return{back:e,current:t,forward:n,replaced:r,position:window.history.length,scroll:s?hs():null}}function jh(e){const{history:t,location:n}=window,r={value:hl(e,n)},s={value:t.state};s.value||i(r.value,{back:null,current:r.value,forward:null,position:t.length-1,replaced:!0,scroll:null},!0);function i(c,l,u){const f=e.indexOf("#"),p=f>-1?(n.host&&document.querySelector("base")?e:e.slice(f))+c:Vh()+e+c;try{t[u?"replaceState":"pushState"](l,"",p),s.value=l}catch(m){console.error(m),n[u?"replace":"assign"](p)}}function o(c,l){i(c,ne({},t.state,zo(s.value.back,c,s.value.forward,!0),l,{position:s.value.position}),!0),r.value=c}function a(c,l){const u=ne({},s.value,t.state,{forward:c,scroll:hs()});i(u.current,u,!0),i(c,ne({},zo(r.value,c,null),{position:u.position+1},l),!1),r.value=c}return{location:r,state:s,push:a,replace:o}}function $h(e){e=Ah(e);const t=jh(e),n=Hh(e,t.state,t.location,t.replace);function r(i,o=!0){o||n.pauseListeners(),history.go(i)}const s=ne({location:"",base:e,go:r,createHref:Rh.bind(null,e)},t,n);return Object.defineProperty(s,"location",{enumerable:!0,get:()=>t.location.value}),Object.defineProperty(s,"state",{enumerable:!0,get:()=>t.state.value}),s}let nn=(function(e){return e[e.Static=0]="Static",e[e.Param=1]="Param",e[e.Group=2]="Group",e})({});var me=(function(e){return e[e.Static=0]="Static",e[e.Param=1]="Param",e[e.ParamRegExp=2]="ParamRegExp",e[e.ParamRegExpEnd=3]="ParamRegExpEnd",e[e.EscapeNext=4]="EscapeNext",e})(me||{});const Wh={type:nn.Static,value:""},Kh=/[a-zA-Z0-9_]/;function Gh(e){if(!e)return[[]];if(e==="/")return[[Wh]];if(!e.startsWith("/"))throw new Error(`Invalid path "${e}"`);function t(m){throw new Error(`ERR (${n})/"${l}": ${m}`)}let n=me.Static,r=n;const s=[];let i;function o(){i&&s.push(i),i=[]}let a=0,c,l="",u="";function f(){l&&(n===me.Static?i.push({type:nn.Static,value:l}):n===me.Param||n===me.ParamRegExp||n===me.ParamRegExpEnd?(i.length>1&&(c==="*"||c==="+")&&t(`A repeatable param (${l}) must be alone in its segment. eg: '/:ids+.`),i.push({type:nn.Param,value:l,regexp:u,repeatable:c==="*"||c==="+",optional:c==="*"||c==="?"})):t("Invalid state to consume buffer"),l="")}function p(){l+=c}for(;a<e.length;){if(c=e[a++],c==="\\"&&n!==me.ParamRegExp){r=n,n=me.EscapeNext;continue}switch(n){case me.Static:c==="/"?(l&&f(),o()):c===":"?(f(),n=me.Param):p();break;case me.EscapeNext:p(),n=r;break;case me.Param:c==="("?n=me.ParamRegExp:Kh.test(c)?p():(f(),n=me.Static,c!=="*"&&c!=="?"&&c!=="+"&&a--);break;case me.ParamRegExp:c===")"?u[u.length-1]=="\\"?u=u.slice(0,-1)+c:n=me.ParamRegExpEnd:u+=c;break;case me.ParamRegExpEnd:f(),n=me.Static,c!=="*"&&c!=="?"&&c!=="+"&&a--,u="";break;default:t("Unknown state");break}}return n===me.ParamRegExp&&t(`Unfinished custom RegExp for param "${l}"`),f(),o(),s}const qo="[^/]+?",zh={sensitive:!1,strict:!1,start:!0,end:!0};var Se=(function(e){return e[e._multiplier=10]="_multiplier",e[e.Root=90]="Root",e[e.Segment=40]="Segment",e[e.SubSegment=30]="SubSegment",e[e.Static=40]="Static",e[e.Dynamic=20]="Dynamic",e[e.BonusCustomRegExp=10]="BonusCustomRegExp",e[e.BonusWildcard=-50]="BonusWildcard",e[e.BonusRepeatable=-20]="BonusRepeatable",e[e.BonusOptional=-8]="BonusOptional",e[e.BonusStrict=.7000000000000001]="BonusStrict",e[e.BonusCaseSensitive=.25]="BonusCaseSensitive",e})(Se||{});const qh=/[.+*?^${}()[\]/\\]/g;function Jh(e,t){const n=ne({},zh,t),r=[];let s=n.start?"^":"";const i=[];for(const l of e){const u=l.length?[]:[Se.Root];n.strict&&!l.length&&(s+="/");for(let f=0;f<l.length;f++){const p=l[f];let m=Se.Segment+(n.sensitive?Se.BonusCaseSensitive:0);if(p.type===nn.Static)f||(s+="/"),s+=p.value.replace(qh,"\\$&"),m+=Se.Static;else if(p.type===nn.Param){const{value:I,repeatable:w,optional:M,regexp:x}=p;i.push({name:I,repeatable:w,optional:M});const A=x||qo;if(A!==qo){m+=Se.BonusCustomRegExp;try{`${A}`}catch(k){throw new Error(`Invalid custom RegExp for param "${I}" (${A}): `+k.message)}}let D=w?`((?:${A})(?:/(?:${A}))*)`:`(${A})`;f||(D=M&&l.length<2?`(?:/${D})`:"/"+D),M&&(D+="?"),s+=D,m+=Se.Dynamic,M&&(m+=Se.BonusOptional),w&&(m+=Se.BonusRepeatable),A===".*"&&(m+=Se.BonusWildcard)}u.push(m)}r.push(u)}if(n.strict&&n.end){const l=r.length-1;r[l][r[l].length-1]+=Se.BonusStrict}n.strict||(s+="/?"),n.end?s+="$":n.strict&&!s.endsWith("/")&&(s+="(?:/|$)");const o=new RegExp(s,n.sensitive?"":"i");function a(l){const u=l.match(o),f={};if(!u)return null;for(let p=1;p<u.length;p++){const m=u[p]||"",I=i[p-1];f[I.name]=m&&I.repeatable?m.split("/"):m}return f}function c(l){let u="",f=!1;for(const p of e){(!f||!u.endsWith("/"))&&(u+="/"),f=!1;for(const m of p)if(m.type===nn.Static)u+=m.value;else if(m.type===nn.Param){const{value:I,repeatable:w,optional:M}=m,x=I in l?l[I]:"";if(qe(x)&&!w)throw new Error(`Provided param "${I}" is an array but it is not repeatable (* or + modifiers)`);const A=qe(x)?x.join("/"):x;if(!A)if(M)p.length<2&&(u.endsWith("/")?u=u.slice(0,-1):f=!0);else throw new Error(`Missing required param "${I}"`);u+=A}}return u||"/"}return{re:o,score:r,keys:i,parse:a,stringify:c}}function Yh(e,t){let n=0;for(;n<e.length&&n<t.length;){const r=t[n]-e[n];if(r)return r;n++}return e.length<t.length?e.length===1&&e[0]===Se.Static+Se.Segment?-1:1:e.length>t.length?t.length===1&&t[0]===Se.Static+Se.Segment?1:-1:0}function pl(e,t){let n=0;const r=e.score,s=t.score;for(;n<r.length&&n<s.length;){const i=Yh(r[n],s[n]);if(i)return i;n++}if(Math.abs(s.length-r.length)===1){if(Jo(r))return 1;if(Jo(s))return-1}return s.length-r.length}function Jo(e){const t=e[e.length-1];return e.length>0&&t[t.length-1]<0}const Xh={strict:!1,end:!0,sensitive:!1};function Qh(e,t,n){const r=Jh(Gh(e.path),n),s=ne(r,{record:e,parent:t,children:[],alias:[]});return t&&!s.record.aliasOf==!t.record.aliasOf&&t.children.push(s),s}function Zh(e,t){const n=[],r=new Map;t=Ho(Xh,t);function s(f){return r.get(f)}function i(f,p,m){const I=!m,w=Xo(f);w.aliasOf=m&&m.record;const M=Ho(t,f),x=[w];if("alias"in f){const k=typeof f.alias=="string"?[f.alias]:f.alias;for(const H of k)x.push(Xo(ne({},w,{components:m?m.record.components:w.components,path:H,aliasOf:m?m.record:w})))}let A,D;for(const k of x){const{path:H}=k;if(p&&H[0]!=="/"){const Z=p.record.path,q=Z[Z.length-1]==="/"?"":"/";k.path=p.record.path+(H&&q+H)}if(A=Qh(k,p,M),m?m.alias.push(A):(D=D||A,D!==A&&D.alias.push(A),I&&f.name&&!Qo(A)&&o(f.name)),gl(A)&&c(A),w.children){const Z=w.children;for(let q=0;q<Z.length;q++)i(Z[q],A,m&&m.children[q])}m=m||A}return D?()=>{o(D)}:Gn}function o(f){if(fl(f)){const p=r.get(f);p&&(r.delete(f),n.splice(n.indexOf(p),1),p.children.forEach(o),p.alias.forEach(o))}else{const p=n.indexOf(f);p>-1&&(n.splice(p,1),f.record.name&&r.delete(f.record.name),f.children.forEach(o),f.alias.forEach(o))}}function a(){return n}function c(f){const p=np(f,n);n.splice(p,0,f),f.record.name&&!Qo(f)&&r.set(f.record.name,f)}function l(f,p){let m,I={},w,M;if("name"in f&&f.name){if(m=r.get(f.name),!m)throw An(fe.MATCHER_NOT_FOUND,{location:f});M=m.record.name,I=ne(Yo(p.params,m.keys.filter(D=>!D.optional).concat(m.parent?m.parent.keys.filter(D=>D.optional):[]).map(D=>D.name)),f.params&&Yo(f.params,m.keys.map(D=>D.name))),w=m.stringify(I)}else if(f.path!=null)w=f.path,m=n.find(D=>D.re.test(w)),m&&(I=m.parse(w),M=m.record.name);else{if(m=p.name?r.get(p.name):n.find(D=>D.re.test(p.path)),!m)throw An(fe.MATCHER_NOT_FOUND,{location:f,currentLocation:p});M=m.record.name,I=ne({},p.params,f.params),w=m.stringify(I)}const x=[];let A=m;for(;A;)x.unshift(A.record),A=A.parent;return{name:M,path:w,params:I,matched:x,meta:tp(x)}}e.forEach(f=>i(f));function u(){n.length=0,r.clear()}return{addRoute:i,resolve:l,removeRoute:o,clearRoutes:u,getRoutes:a,getRecordMatcher:s}}function Yo(e,t){const n={};for(const r of t)r in e&&(n[r]=e[r]);return n}function Xo(e){const t={path:e.path,redirect:e.redirect,name:e.name,meta:e.meta||{},aliasOf:e.aliasOf,beforeEnter:e.beforeEnter,props:ep(e),children:e.children||[],instances:{},leaveGuards:new Set,updateGuards:new Set,enterCallbacks:{},components:"components"in e?e.components||null:e.component&&{default:e.component}};return Object.defineProperty(t,"mods",{value:{}}),t}function ep(e){const t={},n=e.props||!1;if("component"in e)t.default=n;else for(const r in e.components)t[r]=typeof n=="object"?n[r]:n;return t}function Qo(e){for(;e;){if(e.record.aliasOf)return!0;e=e.parent}return!1}function tp(e){return e.reduce((t,n)=>ne(t,n.meta),{})}function np(e,t){let n=0,r=t.length;for(;n!==r;){const i=n+r>>1;pl(e,t[i])<0?r=i:n=i+1}const s=rp(e);return s&&(r=t.lastIndexOf(s,r-1)),r}function rp(e){let t=e;for(;t=t.parent;)if(gl(t)&&pl(e,t)===0)return t}function gl({record:e}){return!!(e.name||e.components&&Object.keys(e.components).length||e.redirect)}function Zo(e){const t=Ve(ps),n=Ve(ki),r=Be(()=>{const c=on(e.to);return t.resolve(c)}),s=Be(()=>{const{matched:c}=r.value,{length:l}=c,u=c[l-1],f=n.matched;if(!u||!f.length)return-1;const p=f.findIndex(Tn.bind(null,u));if(p>-1)return p;const m=ea(c[l-2]);return l>1&&ea(u)===m&&f[f.length-1].path!==m?f.findIndex(Tn.bind(null,c[l-2])):p}),i=Be(()=>s.value>-1&&cp(n.params,r.value.params)),o=Be(()=>s.value>-1&&s.value===n.matched.length-1&&ul(n.params,r.value.params));function a(c={}){if(ap(c)){const l=t[on(e.replace)?"replace":"push"](on(e.to)).catch(Gn);return e.viewTransition&&typeof document<"u"&&"startViewTransition"in document&&document.startViewTransition(()=>l),l}return Promise.resolve()}return{route:r,href:Be(()=>r.value.href),isActive:i,isExactActive:o,navigate:a}}function sp(e){return e.length===1?e[0]:e}const ip=bc({name:"RouterLink",compatConfig:{MODE:3},props:{to:{type:[String,Object],required:!0},replace:Boolean,activeClass:String,exactActiveClass:String,custom:Boolean,ariaCurrentValue:{type:String,default:"page"},viewTransition:Boolean},useLink:Zo,setup(e,{slots:t}){const n=cr(Zo(e)),{options:r}=Ve(ps),s=Be(()=>({[ta(e.activeClass,r.linkActiveClass,"router-link-active")]:n.isActive,[ta(e.exactActiveClass,r.linkExactActiveClass,"router-link-exact-active")]:n.isExactActive}));return()=>{const i=t.default&&sp(t.default(n));return e.custom?i:Oi("a",{"aria-current":n.isExactActive?e.ariaCurrentValue:null,href:n.href,onClick:n.navigate,class:s.value},i)}}}),op=ip;function ap(e){if(!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)&&!e.defaultPrevented&&!(e.button!==void 0&&e.button!==0)){if(e.currentTarget&&e.currentTarget.getAttribute){const t=e.currentTarget.getAttribute("target");if(/\b_blank\b/i.test(t))return}return e.preventDefault&&e.preventDefault(),!0}}function cp(e,t){for(const n in t){const r=t[n],s=e[n];if(typeof r=="string"){if(r!==s)return!1}else if(!qe(s)||s.length!==r.length||r.some((i,o)=>i.valueOf()!==s[o].valueOf()))return!1}return!0}function ea(e){return e?e.aliasOf?e.aliasOf.path:e.path:""}const ta=(e,t,n)=>e??t??n,lp=bc({name:"RouterView",inheritAttrs:!1,props:{name:{type:String,default:"default"},route:Object},compatConfig:{MODE:3},setup(e,{attrs:t,slots:n}){const r=Ve(ri),s=Be(()=>e.route||r.value),i=Ve(Go,0),o=Be(()=>{let l=on(i);const{matched:u}=s.value;let f;for(;(f=u[l])&&!f.components;)l++;return l}),a=Be(()=>s.value.matched[o.value]);wr(Go,Be(()=>o.value+1)),wr(Fh,a),wr(ri,s);const c=Si();return Vn(()=>[c.value,a.value,e.name],([l,u,f],[p,m,I])=>{u&&(u.instances[f]=l,m&&m!==u&&l&&l===p&&(u.leaveGuards.size||(u.leaveGuards=m.leaveGuards),u.updateGuards.size||(u.updateGuards=m.updateGuards))),l&&u&&(!m||!Tn(u,m)||!p)&&(u.enterCallbacks[f]||[]).forEach(w=>w(l))},{flush:"post"}),()=>{const l=s.value,u=e.name,f=a.value,p=f&&f.components[u];if(!p)return na(n.default,{Component:p,route:l});const m=f.props[u],I=m?m===!0?l.params:typeof m=="function"?m(l):m:null,M=Oi(p,ne({},I,t,{onVnodeUnmounted:x=>{x.component.isUnmounted&&(f.instances[u]=null)},ref:c}));return na(n.default,{Component:M,route:l})||M}}});function na(e,t){if(!e)return null;const n=e(t);return n.length===1?n[0]:n}const up=lp;function fp(e){const t=Zh(e.routes,e),n=e.parseQuery||Mh,r=e.stringifyQuery||Ko,s=e.history,i=Dn(),o=Dn(),a=Dn(),c=Ku(Ot);let l=Ot;gn&&e.scrollBehavior&&"scrollRestoration"in history&&(history.scrollRestoration="manual");const u=Os.bind(null,y=>""+y),f=Os.bind(null,yh),p=Os.bind(null,tr);function m(y,L){let P,U;return fl(y)?(P=t.getRecordMatcher(y),U=L):U=y,t.addRoute(U,P)}function I(y){const L=t.getRecordMatcher(y);L&&t.removeRoute(L)}function w(){return t.getRoutes().map(y=>y.record)}function M(y){return!!t.getRecordMatcher(y)}function x(y,L){if(L=ne({},L||c.value),typeof y=="string"){const g=Ns(n,y,L.path),_=t.resolve({path:g.path},L),b=s.createHref(g.fullPath);return ne(g,_,{params:p(_.params),hash:tr(g.hash),redirectedFrom:void 0,href:b})}let P;if(y.path!=null)P=ne({},y,{path:Ns(n,y.path,L.path).path});else{const g=ne({},y.params);for(const _ in g)g[_]==null&&delete g[_];P=ne({},y,{params:f(g)}),L.params=f(L.params)}const U=t.resolve(P,L),Y=y.hash||"";U.params=u(p(U.params));const d=Ih(r,ne({},y,{hash:mh(Y),path:U.path})),h=s.createHref(d);return ne({fullPath:d,hash:Y,query:r===Ko?Uh(y.query):y.query||{}},U,{redirectedFrom:void 0,href:h})}function A(y){return typeof y=="string"?Ns(n,y,c.value.path):ne({},y)}function D(y,L){if(l!==y)return An(fe.NAVIGATION_CANCELLED,{from:L,to:y})}function k(y){return q(y)}function H(y){return k(ne(A(y),{replace:!0}))}function Z(y,L){const P=y.matched[y.matched.length-1];if(P&&P.redirect){const{redirect:U}=P;let Y=typeof U=="function"?U(y,L):U;return typeof Y=="string"&&(Y=Y.includes("?")||Y.includes("#")?Y=A(Y):{path:Y},Y.params={}),ne({query:y.query,hash:y.hash,params:Y.path!=null?{}:y.params},Y)}}function q(y,L){const P=l=x(y),U=c.value,Y=y.state,d=y.force,h=y.replace===!0,g=Z(P,U);if(g)return q(ne(A(g),{state:typeof g=="object"?ne({},Y,g.state):Y,force:d,replace:h}),L||P);const _=P;_.redirectedFrom=L;let b;return!d&&wh(r,U,P)&&(b=An(fe.NAVIGATION_DUPLICATED,{to:_,from:U}),Je(U,U,!0,!1)),(b?Promise.resolve(b):$(_,U)).catch(v=>ft(v)?ft(v,fe.NAVIGATION_GUARD_REDIRECT)?v:Rt(v):te(v,_,U)).then(v=>{if(v){if(ft(v,fe.NAVIGATION_GUARD_REDIRECT))return q(ne({replace:h},A(v.to),{state:typeof v.to=="object"?ne({},Y,v.to.state):Y,force:d}),L||_)}else v=O(_,U,!0,h,Y);return X(_,U,v),v})}function K(y,L){const P=D(y,L);return P?Promise.reject(P):Promise.resolve()}function C(y){const L=fn.values().next().value;return L&&typeof L.runWithContext=="function"?L.runWithContext(y):y()}function $(y,L){let P;const[U,Y,d]=Bh(y,L);P=Ds(U.reverse(),"beforeRouteLeave",y,L);for(const g of U)g.leaveGuards.forEach(_=>{P.push(Lt(_,y,L))});const h=K.bind(null,y,L);return P.push(h),Me(P).then(()=>{P=[];for(const g of i.list())P.push(Lt(g,y,L));return P.push(h),Me(P)}).then(()=>{P=Ds(Y,"beforeRouteUpdate",y,L);for(const g of Y)g.updateGuards.forEach(_=>{P.push(Lt(_,y,L))});return P.push(h),Me(P)}).then(()=>{P=[];for(const g of d)if(g.beforeEnter)if(qe(g.beforeEnter))for(const _ of g.beforeEnter)P.push(Lt(_,y,L));else P.push(Lt(g.beforeEnter,y,L));return P.push(h),Me(P)}).then(()=>(y.matched.forEach(g=>g.enterCallbacks={}),P=Ds(d,"beforeRouteEnter",y,L,C),P.push(h),Me(P))).then(()=>{P=[];for(const g of o.list())P.push(Lt(g,y,L));return P.push(h),Me(P)}).catch(g=>ft(g,fe.NAVIGATION_CANCELLED)?g:Promise.reject(g))}function X(y,L,P){a.list().forEach(U=>C(()=>U(y,L,P)))}function O(y,L,P,U,Y){const d=D(y,L);if(d)return d;const h=L===Ot,g=gn?history.state:{};P&&(U||h?s.replace(y.fullPath,ne({scroll:h&&g&&g.scroll},Y)):s.push(y.fullPath,Y)),c.value=y,Je(y,L,P,h),Rt()}let J;function pe(){J||(J=s.listen((y,L,P)=>{if(!zt.listening)return;const U=x(y),Y=Z(U,zt.currentRoute.value);if(Y){q(ne(Y,{replace:!0,force:!0}),U).catch(Gn);return}l=U;const d=c.value;gn&&Nh(Wo(d.fullPath,P.delta),hs()),$(U,d).catch(h=>ft(h,fe.NAVIGATION_ABORTED|fe.NAVIGATION_CANCELLED)?h:ft(h,fe.NAVIGATION_GUARD_REDIRECT)?(q(ne(A(h.to),{force:!0}),U).then(g=>{ft(g,fe.NAVIGATION_ABORTED|fe.NAVIGATION_DUPLICATED)&&!P.delta&&P.type===ti.pop&&s.go(-1,!1)}).catch(Gn),Promise.reject()):(P.delta&&s.go(-P.delta,!1),te(h,U,d))).then(h=>{h=h||O(U,d,!1),h&&(P.delta&&!ft(h,fe.NAVIGATION_CANCELLED)?s.go(-P.delta,!1):P.type===ti.pop&&ft(h,fe.NAVIGATION_ABORTED|fe.NAVIGATION_DUPLICATED)&&s.go(-1,!1)),X(U,d,h)}).catch(Gn)}))}let Ie=Dn(),ie=Dn(),z;function te(y,L,P){Rt(y);const U=ie.list();return U.length?U.forEach(Y=>Y(y,L,P)):console.error(y),Promise.reject(y)}function ct(){return z&&c.value!==Ot?Promise.resolve():new Promise((y,L)=>{Ie.add([y,L])})}function Rt(y){return z||(z=!y,pe(),Ie.list().forEach(([L,P])=>y?P(y):L()),Ie.reset()),y}function Je(y,L,P,U){const{scrollBehavior:Y}=e;if(!gn||!Y)return Promise.resolve();const d=!P&&kh(Wo(y.fullPath,0))||(U||!P)&&history.state&&history.state.scroll||null;return os().then(()=>Y(y,L,d)).then(h=>h&&Oh(h)).catch(h=>te(h,y,L))}const Oe=y=>s.go(y);let un;const fn=new Set,zt={currentRoute:c,listening:!0,addRoute:m,removeRoute:I,clearRoutes:t.clearRoutes,hasRoute:M,getRoutes:w,resolve:x,options:e,push:k,replace:H,go:Oe,back:()=>Oe(-1),forward:()=>Oe(1),beforeEach:i.add,beforeResolve:o.add,afterEach:a.add,onError:ie.add,isReady:ct,install(y){y.component("RouterLink",op),y.component("RouterView",up),y.config.globalProperties.$router=zt,Object.defineProperty(y.config.globalProperties,"$route",{enumerable:!0,get:()=>on(c)}),gn&&!un&&c.value===Ot&&(un=!0,k(s.location).catch(U=>{}));const L={};for(const U in Ot)Object.defineProperty(L,U,{get:()=>c.value[U],enumerable:!0});y.provide(ps,zt),y.provide(ki,sc(L)),y.provide(ri,c);const P=y.unmount;fn.add(y),y.unmount=function(){fn.delete(y),fn.size<1&&(l=Ot,J&&J(),J=null,c.value=Ot,un=!1,z=!1),P()}}};function Me(y){return y.reduce((L,P)=>L.then(()=>C(P)),Promise.resolve())}return zt}function gv(){return Ve(ps)}function mv(e){return Ve(ki)}var ra={};/**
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
 */const ml=function(e){const t=[];let n=0;for(let r=0;r<e.length;r++){let s=e.charCodeAt(r);s<128?t[n++]=s:s<2048?(t[n++]=s>>6|192,t[n++]=s&63|128):(s&64512)===55296&&r+1<e.length&&(e.charCodeAt(r+1)&64512)===56320?(s=65536+((s&1023)<<10)+(e.charCodeAt(++r)&1023),t[n++]=s>>18|240,t[n++]=s>>12&63|128,t[n++]=s>>6&63|128,t[n++]=s&63|128):(t[n++]=s>>12|224,t[n++]=s>>6&63|128,t[n++]=s&63|128)}return t},dp=function(e){const t=[];let n=0,r=0;for(;n<e.length;){const s=e[n++];if(s<128)t[r++]=String.fromCharCode(s);else if(s>191&&s<224){const i=e[n++];t[r++]=String.fromCharCode((s&31)<<6|i&63)}else if(s>239&&s<365){const i=e[n++],o=e[n++],a=e[n++],c=((s&7)<<18|(i&63)<<12|(o&63)<<6|a&63)-65536;t[r++]=String.fromCharCode(55296+(c>>10)),t[r++]=String.fromCharCode(56320+(c&1023))}else{const i=e[n++],o=e[n++];t[r++]=String.fromCharCode((s&15)<<12|(i&63)<<6|o&63)}}return t.join("")},_l={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(e,t){if(!Array.isArray(e))throw Error("encodeByteArray takes an array as a parameter");this.init_();const n=t?this.byteToCharMapWebSafe_:this.byteToCharMap_,r=[];for(let s=0;s<e.length;s+=3){const i=e[s],o=s+1<e.length,a=o?e[s+1]:0,c=s+2<e.length,l=c?e[s+2]:0,u=i>>2,f=(i&3)<<4|a>>4;let p=(a&15)<<2|l>>6,m=l&63;c||(m=64,o||(p=64)),r.push(n[u],n[f],n[p],n[m])}return r.join("")},encodeString(e,t){return this.HAS_NATIVE_SUPPORT&&!t?btoa(e):this.encodeByteArray(ml(e),t)},decodeString(e,t){return this.HAS_NATIVE_SUPPORT&&!t?atob(e):dp(this.decodeStringToByteArray(e,t))},decodeStringToByteArray(e,t){this.init_();const n=t?this.charToByteMapWebSafe_:this.charToByteMap_,r=[];for(let s=0;s<e.length;){const i=n[e.charAt(s++)],a=s<e.length?n[e.charAt(s)]:0;++s;const l=s<e.length?n[e.charAt(s)]:64;++s;const f=s<e.length?n[e.charAt(s)]:64;if(++s,i==null||a==null||l==null||f==null)throw new hp;const p=i<<2|a>>4;if(r.push(p),l!==64){const m=a<<4&240|l>>2;if(r.push(m),f!==64){const I=l<<6&192|f;r.push(I)}}}return r},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let e=0;e<this.ENCODED_VALS.length;e++)this.byteToCharMap_[e]=this.ENCODED_VALS.charAt(e),this.charToByteMap_[this.byteToCharMap_[e]]=e,this.byteToCharMapWebSafe_[e]=this.ENCODED_VALS_WEBSAFE.charAt(e),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[e]]=e,e>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(e)]=e,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(e)]=e)}}};class hp extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const pp=function(e){const t=ml(e);return _l.encodeByteArray(t,!0)},vl=function(e){return pp(e).replace(/\./g,"")},yl=function(e){try{return _l.decodeString(e,!0)}catch(t){console.error("base64Decode failed: ",t)}return null};/**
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
 */function gp(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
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
 */const mp=()=>gp().__FIREBASE_DEFAULTS__,_p=()=>{if(typeof process>"u"||typeof ra>"u")return;const e=ra.__FIREBASE_DEFAULTS__;if(e)return JSON.parse(e)},vp=()=>{if(typeof document>"u")return;let e;try{e=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const t=e&&yl(e[1]);return t&&JSON.parse(t)},Di=()=>{try{return mp()||_p()||vp()}catch(e){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${e}`);return}},yp=e=>{var t,n;return(n=(t=Di())===null||t===void 0?void 0:t.emulatorHosts)===null||n===void 0?void 0:n[e]},bl=()=>{var e;return(e=Di())===null||e===void 0?void 0:e.config},El=e=>{var t;return(t=Di())===null||t===void 0?void 0:t[`_${e}`]};/**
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
 */class bp{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((t,n)=>{this.resolve=t,this.reject=n})}wrapCallback(t){return(n,r)=>{n?this.reject(n):this.resolve(r),typeof t=="function"&&(this.promise.catch(()=>{}),t.length===1?t(n):t(n,r))}}}/**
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
 */function Pe(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function Ep(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(Pe())}function Ip(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function wp(){const e=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof e=="object"&&e.id!==void 0}function Sp(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function Tp(){const e=Pe();return e.indexOf("MSIE ")>=0||e.indexOf("Trident/")>=0}function Ap(){try{return typeof indexedDB=="object"}catch{return!1}}function Cp(){return new Promise((e,t)=>{try{let n=!0;const r="validate-browser-context-for-indexeddb-analytics-module",s=self.indexedDB.open(r);s.onsuccess=()=>{s.result.close(),n||self.indexedDB.deleteDatabase(r),e(!0)},s.onupgradeneeded=()=>{n=!1},s.onerror=()=>{var i;t(((i=s.error)===null||i===void 0?void 0:i.message)||"")}}catch(n){t(n)}})}/**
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
 */const Rp="FirebaseError";class $t extends Error{constructor(t,n,r){super(n),this.code=t,this.customData=r,this.name=Rp,Object.setPrototypeOf(this,$t.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,fr.prototype.create)}}class fr{constructor(t,n,r){this.service=t,this.serviceName=n,this.errors=r}create(t,...n){const r=n[0]||{},s=`${this.service}/${t}`,i=this.errors[t],o=i?Pp(i,r):"Error",a=`${this.serviceName}: ${o} (${s}).`;return new $t(s,a,r)}}function Pp(e,t){return e.replace(Op,(n,r)=>{const s=t[r];return s!=null?String(s):`<${r}?>`})}const Op=/\{\$([^}]+)}/g;function Np(e){for(const t in e)if(Object.prototype.hasOwnProperty.call(e,t))return!1;return!0}function jr(e,t){if(e===t)return!0;const n=Object.keys(e),r=Object.keys(t);for(const s of n){if(!r.includes(s))return!1;const i=e[s],o=t[s];if(sa(i)&&sa(o)){if(!jr(i,o))return!1}else if(i!==o)return!1}for(const s of r)if(!n.includes(s))return!1;return!0}function sa(e){return e!==null&&typeof e=="object"}/**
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
 */function dr(e){const t=[];for(const[n,r]of Object.entries(e))Array.isArray(r)?r.forEach(s=>{t.push(encodeURIComponent(n)+"="+encodeURIComponent(s))}):t.push(encodeURIComponent(n)+"="+encodeURIComponent(r));return t.length?"&"+t.join("&"):""}function xn(e){const t={};return e.replace(/^\?/,"").split("&").forEach(r=>{if(r){const[s,i]=r.split("=");t[decodeURIComponent(s)]=decodeURIComponent(i)}}),t}function Mn(e){const t=e.indexOf("?");if(!t)return"";const n=e.indexOf("#",t);return e.substring(t,n>0?n:void 0)}function kp(e,t){const n=new Dp(e,t);return n.subscribe.bind(n)}class Dp{constructor(t,n){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=n,this.task.then(()=>{t(this)}).catch(r=>{this.error(r)})}next(t){this.forEachObserver(n=>{n.next(t)})}error(t){this.forEachObserver(n=>{n.error(t)}),this.close(t)}complete(){this.forEachObserver(t=>{t.complete()}),this.close()}subscribe(t,n,r){let s;if(t===void 0&&n===void 0&&r===void 0)throw new Error("Missing Observer.");Lp(t,["next","error","complete"])?s=t:s={next:t,error:n,complete:r},s.next===void 0&&(s.next=Ls),s.error===void 0&&(s.error=Ls),s.complete===void 0&&(s.complete=Ls);const i=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?s.error(this.finalError):s.complete()}catch{}}),this.observers.push(s),i}unsubscribeOne(t){this.observers===void 0||this.observers[t]===void 0||(delete this.observers[t],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(t){if(!this.finalized)for(let n=0;n<this.observers.length;n++)this.sendOne(n,t)}sendOne(t,n){this.task.then(()=>{if(this.observers!==void 0&&this.observers[t]!==void 0)try{n(this.observers[t])}catch(r){typeof console<"u"&&console.error&&console.error(r)}})}close(t){this.finalized||(this.finalized=!0,t!==void 0&&(this.finalError=t),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}}function Lp(e,t){if(typeof e!="object"||e===null)return!1;for(const n of t)if(n in e&&typeof e[n]=="function")return!0;return!1}function Ls(){}/**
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
 */class xp{constructor(t,n){this.name=t,this.container=n,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(t){const n=this.normalizeInstanceIdentifier(t);if(!this.instancesDeferred.has(n)){const r=new bp;if(this.instancesDeferred.set(n,r),this.isInitialized(n)||this.shouldAutoInitialize())try{const s=this.getOrInitializeService({instanceIdentifier:n});s&&r.resolve(s)}catch{}}return this.instancesDeferred.get(n).promise}getImmediate(t){var n;const r=this.normalizeInstanceIdentifier(t==null?void 0:t.identifier),s=(n=t==null?void 0:t.optional)!==null&&n!==void 0?n:!1;if(this.isInitialized(r)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:r})}catch(i){if(s)return null;throw i}else{if(s)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(t){if(t.name!==this.name)throw Error(`Mismatching Component ${t.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=t,!!this.shouldAutoInitialize()){if(Up(t))try{this.getOrInitializeService({instanceIdentifier:Zt})}catch{}for(const[n,r]of this.instancesDeferred.entries()){const s=this.normalizeInstanceIdentifier(n);try{const i=this.getOrInitializeService({instanceIdentifier:s});r.resolve(i)}catch{}}}}clearInstance(t=Zt){this.instancesDeferred.delete(t),this.instancesOptions.delete(t),this.instances.delete(t)}async delete(){const t=Array.from(this.instances.values());await Promise.all([...t.filter(n=>"INTERNAL"in n).map(n=>n.INTERNAL.delete()),...t.filter(n=>"_delete"in n).map(n=>n._delete())])}isComponentSet(){return this.component!=null}isInitialized(t=Zt){return this.instances.has(t)}getOptions(t=Zt){return this.instancesOptions.get(t)||{}}initialize(t={}){const{options:n={}}=t,r=this.normalizeInstanceIdentifier(t.instanceIdentifier);if(this.isInitialized(r))throw Error(`${this.name}(${r}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const s=this.getOrInitializeService({instanceIdentifier:r,options:n});for(const[i,o]of this.instancesDeferred.entries()){const a=this.normalizeInstanceIdentifier(i);r===a&&o.resolve(s)}return s}onInit(t,n){var r;const s=this.normalizeInstanceIdentifier(n),i=(r=this.onInitCallbacks.get(s))!==null&&r!==void 0?r:new Set;i.add(t),this.onInitCallbacks.set(s,i);const o=this.instances.get(s);return o&&t(o,s),()=>{i.delete(t)}}invokeOnInitCallbacks(t,n){const r=this.onInitCallbacks.get(n);if(r)for(const s of r)try{s(t,n)}catch{}}getOrInitializeService({instanceIdentifier:t,options:n={}}){let r=this.instances.get(t);if(!r&&this.component&&(r=this.component.instanceFactory(this.container,{instanceIdentifier:Mp(t),options:n}),this.instances.set(t,r),this.instancesOptions.set(t,n),this.invokeOnInitCallbacks(r,t),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,t,r)}catch{}return r||null}normalizeInstanceIdentifier(t=Zt){return this.component?this.component.multipleInstances?t:Zt:t}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function Mp(e){return e===Zt?void 0:e}function Up(e){return e.instantiationMode==="EAGER"}/**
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
 */class Fp{constructor(t){this.name=t,this.providers=new Map}addComponent(t){const n=this.getProvider(t.name);if(n.isComponentSet())throw new Error(`Component ${t.name} has already been registered with ${this.name}`);n.setComponent(t)}addOrOverwriteComponent(t){this.getProvider(t.name).isComponentSet()&&this.providers.delete(t.name),this.addComponent(t)}getProvider(t){if(this.providers.has(t))return this.providers.get(t);const n=new xp(t,this);return this.providers.set(t,n),n}getProviders(){return Array.from(this.providers.values())}}/**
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
 */var ae;(function(e){e[e.DEBUG=0]="DEBUG",e[e.VERBOSE=1]="VERBOSE",e[e.INFO=2]="INFO",e[e.WARN=3]="WARN",e[e.ERROR=4]="ERROR",e[e.SILENT=5]="SILENT"})(ae||(ae={}));const Bp={debug:ae.DEBUG,verbose:ae.VERBOSE,info:ae.INFO,warn:ae.WARN,error:ae.ERROR,silent:ae.SILENT},Vp=ae.INFO,Hp={[ae.DEBUG]:"log",[ae.VERBOSE]:"log",[ae.INFO]:"info",[ae.WARN]:"warn",[ae.ERROR]:"error"},jp=(e,t,...n)=>{if(t<e.logLevel)return;const r=new Date().toISOString(),s=Hp[t];if(s)console[s](`[${r}]  ${e.name}:`,...n);else throw new Error(`Attempted to log a message with an invalid logType (value: ${t})`)};class Il{constructor(t){this.name=t,this._logLevel=Vp,this._logHandler=jp,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(t){if(!(t in ae))throw new TypeError(`Invalid value "${t}" assigned to \`logLevel\``);this._logLevel=t}setLogLevel(t){this._logLevel=typeof t=="string"?Bp[t]:t}get logHandler(){return this._logHandler}set logHandler(t){if(typeof t!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=t}get userLogHandler(){return this._userLogHandler}set userLogHandler(t){this._userLogHandler=t}debug(...t){this._userLogHandler&&this._userLogHandler(this,ae.DEBUG,...t),this._logHandler(this,ae.DEBUG,...t)}log(...t){this._userLogHandler&&this._userLogHandler(this,ae.VERBOSE,...t),this._logHandler(this,ae.VERBOSE,...t)}info(...t){this._userLogHandler&&this._userLogHandler(this,ae.INFO,...t),this._logHandler(this,ae.INFO,...t)}warn(...t){this._userLogHandler&&this._userLogHandler(this,ae.WARN,...t),this._logHandler(this,ae.WARN,...t)}error(...t){this._userLogHandler&&this._userLogHandler(this,ae.ERROR,...t),this._logHandler(this,ae.ERROR,...t)}}const $p=(e,t)=>t.some(n=>e instanceof n);let ia,oa;function Wp(){return ia||(ia=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function Kp(){return oa||(oa=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const wl=new WeakMap,si=new WeakMap,Sl=new WeakMap,xs=new WeakMap,Li=new WeakMap;function Gp(e){const t=new Promise((n,r)=>{const s=()=>{e.removeEventListener("success",i),e.removeEventListener("error",o)},i=()=>{n(Bt(e.result)),s()},o=()=>{r(e.error),s()};e.addEventListener("success",i),e.addEventListener("error",o)});return t.then(n=>{n instanceof IDBCursor&&wl.set(n,e)}).catch(()=>{}),Li.set(t,e),t}function zp(e){if(si.has(e))return;const t=new Promise((n,r)=>{const s=()=>{e.removeEventListener("complete",i),e.removeEventListener("error",o),e.removeEventListener("abort",o)},i=()=>{n(),s()},o=()=>{r(e.error||new DOMException("AbortError","AbortError")),s()};e.addEventListener("complete",i),e.addEventListener("error",o),e.addEventListener("abort",o)});si.set(e,t)}let ii={get(e,t,n){if(e instanceof IDBTransaction){if(t==="done")return si.get(e);if(t==="objectStoreNames")return e.objectStoreNames||Sl.get(e);if(t==="store")return n.objectStoreNames[1]?void 0:n.objectStore(n.objectStoreNames[0])}return Bt(e[t])},set(e,t,n){return e[t]=n,!0},has(e,t){return e instanceof IDBTransaction&&(t==="done"||t==="store")?!0:t in e}};function qp(e){ii=e(ii)}function Jp(e){return e===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(t,...n){const r=e.call(Ms(this),t,...n);return Sl.set(r,t.sort?t.sort():[t]),Bt(r)}:Kp().includes(e)?function(...t){return e.apply(Ms(this),t),Bt(wl.get(this))}:function(...t){return Bt(e.apply(Ms(this),t))}}function Yp(e){return typeof e=="function"?Jp(e):(e instanceof IDBTransaction&&zp(e),$p(e,Wp())?new Proxy(e,ii):e)}function Bt(e){if(e instanceof IDBRequest)return Gp(e);if(xs.has(e))return xs.get(e);const t=Yp(e);return t!==e&&(xs.set(e,t),Li.set(t,e)),t}const Ms=e=>Li.get(e);function Xp(e,t,{blocked:n,upgrade:r,blocking:s,terminated:i}={}){const o=indexedDB.open(e,t),a=Bt(o);return r&&o.addEventListener("upgradeneeded",c=>{r(Bt(o.result),c.oldVersion,c.newVersion,Bt(o.transaction),c)}),n&&o.addEventListener("blocked",c=>n(c.oldVersion,c.newVersion,c)),a.then(c=>{i&&c.addEventListener("close",()=>i()),s&&c.addEventListener("versionchange",l=>s(l.oldVersion,l.newVersion,l))}).catch(()=>{}),a}const Qp=["get","getKey","getAll","getAllKeys","count"],Zp=["put","add","delete","clear"],Us=new Map;function aa(e,t){if(!(e instanceof IDBDatabase&&!(t in e)&&typeof t=="string"))return;if(Us.get(t))return Us.get(t);const n=t.replace(/FromIndex$/,""),r=t!==n,s=Zp.includes(n);if(!(n in(r?IDBIndex:IDBObjectStore).prototype)||!(s||Qp.includes(n)))return;const i=async function(o,...a){const c=this.transaction(o,s?"readwrite":"readonly");let l=c.store;return r&&(l=l.index(a.shift())),(await Promise.all([l[n](...a),s&&c.done]))[0]};return Us.set(t,i),i}qp(e=>({...e,get:(t,n,r)=>aa(t,n)||e.get(t,n,r),has:(t,n)=>!!aa(t,n)||e.has(t,n)}));/**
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
 */class eg{constructor(t){this.container=t}getPlatformInfoString(){return this.container.getProviders().map(n=>{if(tg(n)){const r=n.getImmediate();return`${r.library}/${r.version}`}else return null}).filter(n=>n).join(" ")}}function tg(e){const t=e.getComponent();return(t==null?void 0:t.type)==="VERSION"}const oi="@firebase/app",ca="0.10.13";/**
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
 */const St=new Il("@firebase/app"),ng="@firebase/app-compat",rg="@firebase/analytics-compat",sg="@firebase/analytics",ig="@firebase/app-check-compat",og="@firebase/app-check",ag="@firebase/auth",cg="@firebase/auth-compat",lg="@firebase/database",ug="@firebase/data-connect",fg="@firebase/database-compat",dg="@firebase/functions",hg="@firebase/functions-compat",pg="@firebase/installations",gg="@firebase/installations-compat",mg="@firebase/messaging",_g="@firebase/messaging-compat",vg="@firebase/performance",yg="@firebase/performance-compat",bg="@firebase/remote-config",Eg="@firebase/remote-config-compat",Ig="@firebase/storage",wg="@firebase/storage-compat",Sg="@firebase/firestore",Tg="@firebase/vertexai-preview",Ag="@firebase/firestore-compat",Cg="firebase",Rg="10.14.1";/**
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
 */const ai="[DEFAULT]",Pg={[oi]:"fire-core",[ng]:"fire-core-compat",[sg]:"fire-analytics",[rg]:"fire-analytics-compat",[og]:"fire-app-check",[ig]:"fire-app-check-compat",[ag]:"fire-auth",[cg]:"fire-auth-compat",[lg]:"fire-rtdb",[ug]:"fire-data-connect",[fg]:"fire-rtdb-compat",[dg]:"fire-fn",[hg]:"fire-fn-compat",[pg]:"fire-iid",[gg]:"fire-iid-compat",[mg]:"fire-fcm",[_g]:"fire-fcm-compat",[vg]:"fire-perf",[yg]:"fire-perf-compat",[bg]:"fire-rc",[Eg]:"fire-rc-compat",[Ig]:"fire-gcs",[wg]:"fire-gcs-compat",[Sg]:"fire-fst",[Ag]:"fire-fst-compat",[Tg]:"fire-vertex","fire-js":"fire-js",[Cg]:"fire-js-all"};/**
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
 */const $r=new Map,Og=new Map,ci=new Map;function la(e,t){try{e.container.addComponent(t)}catch(n){St.debug(`Component ${t.name} failed to register with FirebaseApp ${e.name}`,n)}}function nr(e){const t=e.name;if(ci.has(t))return St.debug(`There were multiple attempts to register component ${t}.`),!1;ci.set(t,e);for(const n of $r.values())la(n,e);for(const n of Og.values())la(n,e);return!0}function Tl(e,t){const n=e.container.getProvider("heartbeat").getImmediate({optional:!0});return n&&n.triggerHeartbeat(),e.container.getProvider(t)}function $e(e){return e.settings!==void 0}/**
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
 */const Ng={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},Vt=new fr("app","Firebase",Ng);/**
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
 */const hr=Rg;function Al(e,t={}){let n=e;typeof t!="object"&&(t={name:t});const r=Object.assign({name:ai,automaticDataCollectionEnabled:!1},t),s=r.name;if(typeof s!="string"||!s)throw Vt.create("bad-app-name",{appName:String(s)});if(n||(n=bl()),!n)throw Vt.create("no-options");const i=$r.get(s);if(i){if(jr(n,i.options)&&jr(r,i.config))return i;throw Vt.create("duplicate-app",{appName:s})}const o=new Fp(s);for(const c of ci.values())o.addComponent(c);const a=new kg(n,r,o);return $r.set(s,a),a}function Dg(e=ai){const t=$r.get(e);if(!t&&e===ai&&bl())return Al();if(!t)throw Vt.create("no-app",{appName:e});return t}function bn(e,t,n){var r;let s=(r=Pg[e])!==null&&r!==void 0?r:e;n&&(s+=`-${n}`);const i=s.match(/\s|\//),o=t.match(/\s|\//);if(i||o){const a=[`Unable to register library "${s}" with version "${t}":`];i&&a.push(`library name "${s}" contains illegal characters (whitespace or "/")`),i&&o&&a.push("and"),o&&a.push(`version name "${t}" contains illegal characters (whitespace or "/")`),St.warn(a.join(" "));return}nr(new Cn(`${s}-version`,()=>({library:s,version:t}),"VERSION"))}/**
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
 */const Lg="firebase-heartbeat-database",xg=1,rr="firebase-heartbeat-store";let Fs=null;function Cl(){return Fs||(Fs=Xp(Lg,xg,{upgrade:(e,t)=>{switch(t){case 0:try{e.createObjectStore(rr)}catch(n){console.warn(n)}}}}).catch(e=>{throw Vt.create("idb-open",{originalErrorMessage:e.message})})),Fs}async function Mg(e){try{const n=(await Cl()).transaction(rr),r=await n.objectStore(rr).get(Rl(e));return await n.done,r}catch(t){if(t instanceof $t)St.warn(t.message);else{const n=Vt.create("idb-get",{originalErrorMessage:t==null?void 0:t.message});St.warn(n.message)}}}async function ua(e,t){try{const r=(await Cl()).transaction(rr,"readwrite");await r.objectStore(rr).put(t,Rl(e)),await r.done}catch(n){if(n instanceof $t)St.warn(n.message);else{const r=Vt.create("idb-set",{originalErrorMessage:n==null?void 0:n.message});St.warn(r.message)}}}function Rl(e){return`${e.name}!${e.options.appId}`}/**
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
 */const Ug=1024,Fg=720*60*60*1e3;class Bg{constructor(t){this.container=t,this._heartbeatsCache=null;const n=this.container.getProvider("app").getImmediate();this._storage=new Hg(n),this._heartbeatsCachePromise=this._storage.read().then(r=>(this._heartbeatsCache=r,r))}async triggerHeartbeat(){var t,n;try{const s=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),i=fa();return((t=this._heartbeatsCache)===null||t===void 0?void 0:t.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((n=this._heartbeatsCache)===null||n===void 0?void 0:n.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===i||this._heartbeatsCache.heartbeats.some(o=>o.date===i)?void 0:(this._heartbeatsCache.heartbeats.push({date:i,agent:s}),this._heartbeatsCache.heartbeats=this._heartbeatsCache.heartbeats.filter(o=>{const a=new Date(o.date).valueOf();return Date.now()-a<=Fg}),this._storage.overwrite(this._heartbeatsCache))}catch(r){St.warn(r)}}async getHeartbeatsHeader(){var t;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((t=this._heartbeatsCache)===null||t===void 0?void 0:t.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";const n=fa(),{heartbeatsToSend:r,unsentEntries:s}=Vg(this._heartbeatsCache.heartbeats),i=vl(JSON.stringify({version:2,heartbeats:r}));return this._heartbeatsCache.lastSentHeartbeatDate=n,s.length>0?(this._heartbeatsCache.heartbeats=s,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),i}catch(n){return St.warn(n),""}}}function fa(){return new Date().toISOString().substring(0,10)}function Vg(e,t=Ug){const n=[];let r=e.slice();for(const s of e){const i=n.find(o=>o.agent===s.agent);if(i){if(i.dates.push(s.date),da(n)>t){i.dates.pop();break}}else if(n.push({agent:s.agent,dates:[s.date]}),da(n)>t){n.pop();break}r=r.slice(1)}return{heartbeatsToSend:n,unsentEntries:r}}class Hg{constructor(t){this.app=t,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return Ap()?Cp().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const n=await Mg(this.app);return n!=null&&n.heartbeats?n:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(t){var n;if(await this._canUseIndexedDBPromise){const s=await this.read();return ua(this.app,{lastSentHeartbeatDate:(n=t.lastSentHeartbeatDate)!==null&&n!==void 0?n:s.lastSentHeartbeatDate,heartbeats:t.heartbeats})}else return}async add(t){var n;if(await this._canUseIndexedDBPromise){const s=await this.read();return ua(this.app,{lastSentHeartbeatDate:(n=t.lastSentHeartbeatDate)!==null&&n!==void 0?n:s.lastSentHeartbeatDate,heartbeats:[...s.heartbeats,...t.heartbeats]})}else return}}function da(e){return vl(JSON.stringify({version:2,heartbeats:e})).length}/**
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
 */function jg(e){nr(new Cn("platform-logger",t=>new eg(t),"PRIVATE")),nr(new Cn("heartbeat",t=>new Bg(t),"PRIVATE")),bn(oi,ca,e),bn(oi,ca,"esm2017"),bn("fire-js","")}jg("");var $g="firebase",Wg="10.14.1";/**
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
 */bn($g,Wg,"app");function xi(e,t){var n={};for(var r in e)Object.prototype.hasOwnProperty.call(e,r)&&t.indexOf(r)<0&&(n[r]=e[r]);if(e!=null&&typeof Object.getOwnPropertySymbols=="function")for(var s=0,r=Object.getOwnPropertySymbols(e);s<r.length;s++)t.indexOf(r[s])<0&&Object.prototype.propertyIsEnumerable.call(e,r[s])&&(n[r[s]]=e[r[s]]);return n}function Pl(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}const Kg=Pl,Ol=new fr("auth","Firebase",Pl());/**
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
 */const Wr=new Il("@firebase/auth");function Gg(e,...t){Wr.logLevel<=ae.WARN&&Wr.warn(`Auth (${hr}): ${e}`,...t)}function Cr(e,...t){Wr.logLevel<=ae.ERROR&&Wr.error(`Auth (${hr}): ${e}`,...t)}/**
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
 */function je(e,...t){throw Ui(e,...t)}function Ke(e,...t){return Ui(e,...t)}function Mi(e,t,n){const r=Object.assign(Object.assign({},Kg()),{[t]:n});return new fr("auth","Firebase",r).create(t,{appName:e.name})}function bt(e){return Mi(e,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function zg(e,t,n){const r=n;if(!(t instanceof r))throw r.name!==t.constructor.name&&je(e,"argument-error"),Mi(e,"argument-error",`Type of ${t.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)}function Ui(e,...t){if(typeof e!="string"){const n=t[0],r=[...t.slice(1)];return r[0]&&(r[0].appName=e.name),e._errorFactory.create(n,...r)}return Ol.create(e,...t)}function j(e,t,...n){if(!e)throw Ui(t,...n)}function mt(e){const t="INTERNAL ASSERTION FAILED: "+e;throw Cr(t),new Error(t)}function Tt(e,t){e||mt(t)}/**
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
 */function li(){var e;return typeof self<"u"&&((e=self.location)===null||e===void 0?void 0:e.href)||""}function qg(){return ha()==="http:"||ha()==="https:"}function ha(){var e;return typeof self<"u"&&((e=self.location)===null||e===void 0?void 0:e.protocol)||null}/**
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
 */function Jg(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(qg()||wp()||"connection"in navigator)?navigator.onLine:!0}function Yg(){if(typeof navigator>"u")return null;const e=navigator;return e.languages&&e.languages[0]||e.language||null}/**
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
 */class pr{constructor(t,n){this.shortDelay=t,this.longDelay=n,Tt(n>t,"Short delay should be less than long delay!"),this.isMobile=Ep()||Sp()}get(){return Jg()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}}/**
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
 */function Fi(e,t){Tt(e.emulator,"Emulator should always be set here");const{url:n}=e.emulator;return t?`${n}${t.startsWith("/")?t.slice(1):t}`:n}/**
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
 */class Nl{static initialize(t,n,r){this.fetchImpl=t,n&&(this.headersImpl=n),r&&(this.responseImpl=r)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;mt("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;mt("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;mt("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}}/**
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
 */const Xg={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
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
 */const Qg=new pr(3e4,6e4);function Wt(e,t){return e.tenantId&&!t.tenantId?Object.assign(Object.assign({},t),{tenantId:e.tenantId}):t}async function Kt(e,t,n,r,s={}){return kl(e,s,async()=>{let i={},o={};r&&(t==="GET"?o=r:i={body:JSON.stringify(r)});const a=dr(Object.assign({key:e.config.apiKey},o)).slice(1),c=await e._getAdditionalHeaders();c["Content-Type"]="application/json",e.languageCode&&(c["X-Firebase-Locale"]=e.languageCode);const l=Object.assign({method:t,headers:c},i);return Ip()||(l.referrerPolicy="no-referrer"),Nl.fetch()(Dl(e,e.config.apiHost,n,a),l)})}async function kl(e,t,n){e._canInitEmulator=!1;const r=Object.assign(Object.assign({},Xg),t);try{const s=new em(e),i=await Promise.race([n(),s.promise]);s.clearNetworkTimeout();const o=await i.json();if("needConfirmation"in o)throw Er(e,"account-exists-with-different-credential",o);if(i.ok&&!("errorMessage"in o))return o;{const a=i.ok?o.errorMessage:o.error.message,[c,l]=a.split(" : ");if(c==="FEDERATED_USER_ID_ALREADY_LINKED")throw Er(e,"credential-already-in-use",o);if(c==="EMAIL_EXISTS")throw Er(e,"email-already-in-use",o);if(c==="USER_DISABLED")throw Er(e,"user-disabled",o);const u=r[c]||c.toLowerCase().replace(/[_\s]+/g,"-");if(l)throw Mi(e,u,l);je(e,u)}}catch(s){if(s instanceof $t)throw s;je(e,"network-request-failed",{message:String(s)})}}async function gr(e,t,n,r,s={}){const i=await Kt(e,t,n,r,s);return"mfaPendingCredential"in i&&je(e,"multi-factor-auth-required",{_serverResponse:i}),i}function Dl(e,t,n,r){const s=`${t}${n}?${r}`;return e.config.emulator?Fi(e.config,s):`${e.config.apiScheme}://${s}`}function Zg(e){switch(e){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}class em{constructor(t){this.auth=t,this.timer=null,this.promise=new Promise((n,r)=>{this.timer=setTimeout(()=>r(Ke(this.auth,"network-request-failed")),Qg.get())})}clearNetworkTimeout(){clearTimeout(this.timer)}}function Er(e,t,n){const r={appName:e.name};n.email&&(r.email=n.email),n.phoneNumber&&(r.phoneNumber=n.phoneNumber);const s=Ke(e,t,r);return s.customData._tokenResponse=n,s}function pa(e){return e!==void 0&&e.enterprise!==void 0}class tm{constructor(t){if(this.siteKey="",this.recaptchaEnforcementState=[],t.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=t.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=t.recaptchaEnforcementState}getProviderEnforcementState(t){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(const n of this.recaptchaEnforcementState)if(n.provider&&n.provider===t)return Zg(n.enforcementState);return null}isProviderEnabled(t){return this.getProviderEnforcementState(t)==="ENFORCE"||this.getProviderEnforcementState(t)==="AUDIT"}}async function nm(e,t){return Kt(e,"GET","/v2/recaptchaConfig",Wt(e,t))}/**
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
 */async function rm(e,t){return Kt(e,"POST","/v1/accounts:delete",t)}async function Ll(e,t){return Kt(e,"POST","/v1/accounts:lookup",t)}/**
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
 */function zn(e){if(e)try{const t=new Date(Number(e));if(!isNaN(t.getTime()))return t.toUTCString()}catch{}}async function sm(e,t=!1){const n=Ct(e),r=await n.getIdToken(t),s=Bi(r);j(s&&s.exp&&s.auth_time&&s.iat,n.auth,"internal-error");const i=typeof s.firebase=="object"?s.firebase:void 0,o=i==null?void 0:i.sign_in_provider;return{claims:s,token:r,authTime:zn(Bs(s.auth_time)),issuedAtTime:zn(Bs(s.iat)),expirationTime:zn(Bs(s.exp)),signInProvider:o||null,signInSecondFactor:(i==null?void 0:i.sign_in_second_factor)||null}}function Bs(e){return Number(e)*1e3}function Bi(e){const[t,n,r]=e.split(".");if(t===void 0||n===void 0||r===void 0)return Cr("JWT malformed, contained fewer than 3 sections"),null;try{const s=yl(n);return s?JSON.parse(s):(Cr("Failed to decode base64 JWT payload"),null)}catch(s){return Cr("Caught error parsing JWT payload as JSON",s==null?void 0:s.toString()),null}}function ga(e){const t=Bi(e);return j(t,"internal-error"),j(typeof t.exp<"u","internal-error"),j(typeof t.iat<"u","internal-error"),Number(t.exp)-Number(t.iat)}/**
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
 */async function sr(e,t,n=!1){if(n)return t;try{return await t}catch(r){throw r instanceof $t&&im(r)&&e.auth.currentUser===e&&await e.auth.signOut(),r}}function im({code:e}){return e==="auth/user-disabled"||e==="auth/user-token-expired"}/**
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
 */class om{constructor(t){this.user=t,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(t){var n;if(t){const r=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),r}else{this.errorBackoff=3e4;const s=((n=this.user.stsTokenManager.expirationTime)!==null&&n!==void 0?n:0)-Date.now()-3e5;return Math.max(0,s)}}schedule(t=!1){if(!this.isRunning)return;const n=this.getInterval(t);this.timerId=setTimeout(async()=>{await this.iteration()},n)}async iteration(){try{await this.user.getIdToken(!0)}catch(t){(t==null?void 0:t.code)==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}}/**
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
 */class ui{constructor(t,n){this.createdAt=t,this.lastLoginAt=n,this._initializeTime()}_initializeTime(){this.lastSignInTime=zn(this.lastLoginAt),this.creationTime=zn(this.createdAt)}_copy(t){this.createdAt=t.createdAt,this.lastLoginAt=t.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}}/**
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
 */async function Kr(e){var t;const n=e.auth,r=await e.getIdToken(),s=await sr(e,Ll(n,{idToken:r}));j(s==null?void 0:s.users.length,n,"internal-error");const i=s.users[0];e._notifyReloadListener(i);const o=!((t=i.providerUserInfo)===null||t===void 0)&&t.length?xl(i.providerUserInfo):[],a=cm(e.providerData,o),c=e.isAnonymous,l=!(e.email&&i.passwordHash)&&!(a!=null&&a.length),u=c?l:!1,f={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:a,metadata:new ui(i.createdAt,i.lastLoginAt),isAnonymous:u};Object.assign(e,f)}async function am(e){const t=Ct(e);await Kr(t),await t.auth._persistUserIfCurrent(t),t.auth._notifyListenersIfCurrent(t)}function cm(e,t){return[...e.filter(r=>!t.some(s=>s.providerId===r.providerId)),...t]}function xl(e){return e.map(t=>{var{providerId:n}=t,r=xi(t,["providerId"]);return{providerId:n,uid:r.rawId||"",displayName:r.displayName||null,email:r.email||null,phoneNumber:r.phoneNumber||null,photoURL:r.photoUrl||null}})}/**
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
 */async function lm(e,t){const n=await kl(e,{},async()=>{const r=dr({grant_type:"refresh_token",refresh_token:t}).slice(1),{tokenApiHost:s,apiKey:i}=e.config,o=Dl(e,s,"/v1/token",`key=${i}`),a=await e._getAdditionalHeaders();return a["Content-Type"]="application/x-www-form-urlencoded",Nl.fetch()(o,{method:"POST",headers:a,body:r})});return{accessToken:n.access_token,expiresIn:n.expires_in,refreshToken:n.refresh_token}}async function um(e,t){return Kt(e,"POST","/v2/accounts:revokeToken",Wt(e,t))}/**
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
 */class En{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(t){j(t.idToken,"internal-error"),j(typeof t.idToken<"u","internal-error"),j(typeof t.refreshToken<"u","internal-error");const n="expiresIn"in t&&typeof t.expiresIn<"u"?Number(t.expiresIn):ga(t.idToken);this.updateTokensAndExpiration(t.idToken,t.refreshToken,n)}updateFromIdToken(t){j(t.length!==0,"internal-error");const n=ga(t);this.updateTokensAndExpiration(t,null,n)}async getToken(t,n=!1){return!n&&this.accessToken&&!this.isExpired?this.accessToken:(j(this.refreshToken,t,"user-token-expired"),this.refreshToken?(await this.refresh(t,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(t,n){const{accessToken:r,refreshToken:s,expiresIn:i}=await lm(t,n);this.updateTokensAndExpiration(r,s,Number(i))}updateTokensAndExpiration(t,n,r){this.refreshToken=n||null,this.accessToken=t||null,this.expirationTime=Date.now()+r*1e3}static fromJSON(t,n){const{refreshToken:r,accessToken:s,expirationTime:i}=n,o=new En;return r&&(j(typeof r=="string","internal-error",{appName:t}),o.refreshToken=r),s&&(j(typeof s=="string","internal-error",{appName:t}),o.accessToken=s),i&&(j(typeof i=="number","internal-error",{appName:t}),o.expirationTime=i),o}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(t){this.accessToken=t.accessToken,this.refreshToken=t.refreshToken,this.expirationTime=t.expirationTime}_clone(){return Object.assign(new En,this.toJSON())}_performRefresh(){return mt("not implemented")}}/**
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
 */function Nt(e,t){j(typeof e=="string"||typeof e>"u","internal-error",{appName:t})}class _t{constructor(t){var{uid:n,auth:r,stsTokenManager:s}=t,i=xi(t,["uid","auth","stsTokenManager"]);this.providerId="firebase",this.proactiveRefresh=new om(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=n,this.auth=r,this.stsTokenManager=s,this.accessToken=s.accessToken,this.displayName=i.displayName||null,this.email=i.email||null,this.emailVerified=i.emailVerified||!1,this.phoneNumber=i.phoneNumber||null,this.photoURL=i.photoURL||null,this.isAnonymous=i.isAnonymous||!1,this.tenantId=i.tenantId||null,this.providerData=i.providerData?[...i.providerData]:[],this.metadata=new ui(i.createdAt||void 0,i.lastLoginAt||void 0)}async getIdToken(t){const n=await sr(this,this.stsTokenManager.getToken(this.auth,t));return j(n,this.auth,"internal-error"),this.accessToken!==n&&(this.accessToken=n,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),n}getIdTokenResult(t){return sm(this,t)}reload(){return am(this)}_assign(t){this!==t&&(j(this.uid===t.uid,this.auth,"internal-error"),this.displayName=t.displayName,this.photoURL=t.photoURL,this.email=t.email,this.emailVerified=t.emailVerified,this.phoneNumber=t.phoneNumber,this.isAnonymous=t.isAnonymous,this.tenantId=t.tenantId,this.providerData=t.providerData.map(n=>Object.assign({},n)),this.metadata._copy(t.metadata),this.stsTokenManager._assign(t.stsTokenManager))}_clone(t){const n=new _t(Object.assign(Object.assign({},this),{auth:t,stsTokenManager:this.stsTokenManager._clone()}));return n.metadata._copy(this.metadata),n}_onReload(t){j(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=t,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(t){this.reloadListener?this.reloadListener(t):this.reloadUserInfo=t}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(t,n=!1){let r=!1;t.idToken&&t.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(t),r=!0),n&&await Kr(this),await this.auth._persistUserIfCurrent(this),r&&this.auth._notifyListenersIfCurrent(this)}async delete(){if($e(this.auth.app))return Promise.reject(bt(this.auth));const t=await this.getIdToken();return await sr(this,rm(this.auth,{idToken:t})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return Object.assign(Object.assign({uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(t=>Object.assign({},t)),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId},this.metadata.toJSON()),{apiKey:this.auth.config.apiKey,appName:this.auth.name})}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(t,n){var r,s,i,o,a,c,l,u;const f=(r=n.displayName)!==null&&r!==void 0?r:void 0,p=(s=n.email)!==null&&s!==void 0?s:void 0,m=(i=n.phoneNumber)!==null&&i!==void 0?i:void 0,I=(o=n.photoURL)!==null&&o!==void 0?o:void 0,w=(a=n.tenantId)!==null&&a!==void 0?a:void 0,M=(c=n._redirectEventId)!==null&&c!==void 0?c:void 0,x=(l=n.createdAt)!==null&&l!==void 0?l:void 0,A=(u=n.lastLoginAt)!==null&&u!==void 0?u:void 0,{uid:D,emailVerified:k,isAnonymous:H,providerData:Z,stsTokenManager:q}=n;j(D&&q,t,"internal-error");const K=En.fromJSON(this.name,q);j(typeof D=="string",t,"internal-error"),Nt(f,t.name),Nt(p,t.name),j(typeof k=="boolean",t,"internal-error"),j(typeof H=="boolean",t,"internal-error"),Nt(m,t.name),Nt(I,t.name),Nt(w,t.name),Nt(M,t.name),Nt(x,t.name),Nt(A,t.name);const C=new _t({uid:D,auth:t,email:p,emailVerified:k,displayName:f,isAnonymous:H,photoURL:I,phoneNumber:m,tenantId:w,stsTokenManager:K,createdAt:x,lastLoginAt:A});return Z&&Array.isArray(Z)&&(C.providerData=Z.map($=>Object.assign({},$))),M&&(C._redirectEventId=M),C}static async _fromIdTokenResponse(t,n,r=!1){const s=new En;s.updateFromServerResponse(n);const i=new _t({uid:n.localId,auth:t,stsTokenManager:s,isAnonymous:r});return await Kr(i),i}static async _fromGetAccountInfoResponse(t,n,r){const s=n.users[0];j(s.localId!==void 0,"internal-error");const i=s.providerUserInfo!==void 0?xl(s.providerUserInfo):[],o=!(s.email&&s.passwordHash)&&!(i!=null&&i.length),a=new En;a.updateFromIdToken(r);const c=new _t({uid:s.localId,auth:t,stsTokenManager:a,isAnonymous:o}),l={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:i,metadata:new ui(s.createdAt,s.lastLoginAt),isAnonymous:!(s.email&&s.passwordHash)&&!(i!=null&&i.length)};return Object.assign(c,l),c}}/**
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
 */const ma=new Map;function vt(e){Tt(e instanceof Function,"Expected a class definition");let t=ma.get(e);return t?(Tt(t instanceof e,"Instance stored in cache mismatched with class"),t):(t=new e,ma.set(e,t),t)}/**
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
 */class Ml{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(t,n){this.storage[t]=n}async _get(t){const n=this.storage[t];return n===void 0?null:n}async _remove(t){delete this.storage[t]}_addListener(t,n){}_removeListener(t,n){}}Ml.type="NONE";const _a=Ml;/**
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
 */function Rr(e,t,n){return`firebase:${e}:${t}:${n}`}class In{constructor(t,n,r){this.persistence=t,this.auth=n,this.userKey=r;const{config:s,name:i}=this.auth;this.fullUserKey=Rr(this.userKey,s.apiKey,i),this.fullPersistenceKey=Rr("persistence",s.apiKey,i),this.boundEventHandler=n._onStorageEvent.bind(n),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(t){return this.persistence._set(this.fullUserKey,t.toJSON())}async getCurrentUser(){const t=await this.persistence._get(this.fullUserKey);return t?_t._fromJSON(this.auth,t):null}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(t){if(this.persistence===t)return;const n=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=t,n)return this.setCurrentUser(n)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(t,n,r="authUser"){if(!n.length)return new In(vt(_a),t,r);const s=(await Promise.all(n.map(async l=>{if(await l._isAvailable())return l}))).filter(l=>l);let i=s[0]||vt(_a);const o=Rr(r,t.config.apiKey,t.name);let a=null;for(const l of n)try{const u=await l._get(o);if(u){const f=_t._fromJSON(t,u);l!==i&&(a=f),i=l;break}}catch{}const c=s.filter(l=>l._shouldAllowMigration);return!i._shouldAllowMigration||!c.length?new In(i,t,r):(i=c[0],a&&await i._set(o,a.toJSON()),await Promise.all(n.map(async l=>{if(l!==i)try{await l._remove(o)}catch{}})),new In(i,t,r))}}/**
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
 */function va(e){const t=e.toLowerCase();if(t.includes("opera/")||t.includes("opr/")||t.includes("opios/"))return"Opera";if(Vl(t))return"IEMobile";if(t.includes("msie")||t.includes("trident/"))return"IE";if(t.includes("edge/"))return"Edge";if(Ul(t))return"Firefox";if(t.includes("silk/"))return"Silk";if(jl(t))return"Blackberry";if($l(t))return"Webos";if(Fl(t))return"Safari";if((t.includes("chrome/")||Bl(t))&&!t.includes("edge/"))return"Chrome";if(Hl(t))return"Android";{const n=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,r=e.match(n);if((r==null?void 0:r.length)===2)return r[1]}return"Other"}function Ul(e=Pe()){return/firefox\//i.test(e)}function Fl(e=Pe()){const t=e.toLowerCase();return t.includes("safari/")&&!t.includes("chrome/")&&!t.includes("crios/")&&!t.includes("android")}function Bl(e=Pe()){return/crios\//i.test(e)}function Vl(e=Pe()){return/iemobile/i.test(e)}function Hl(e=Pe()){return/android/i.test(e)}function jl(e=Pe()){return/blackberry/i.test(e)}function $l(e=Pe()){return/webos/i.test(e)}function Vi(e=Pe()){return/iphone|ipad|ipod/i.test(e)||/macintosh/i.test(e)&&/mobile/i.test(e)}function fm(e=Pe()){var t;return Vi(e)&&!!(!((t=window.navigator)===null||t===void 0)&&t.standalone)}function dm(){return Tp()&&document.documentMode===10}function Wl(e=Pe()){return Vi(e)||Hl(e)||$l(e)||jl(e)||/windows phone/i.test(e)||Vl(e)}/**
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
 */function Kl(e,t=[]){let n;switch(e){case"Browser":n=va(Pe());break;case"Worker":n=`${va(Pe())}-${e}`;break;default:n=e}const r=t.length?t.join(","):"FirebaseCore-web";return`${n}/JsCore/${hr}/${r}`}/**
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
 */class hm{constructor(t){this.auth=t,this.queue=[]}pushCallback(t,n){const r=i=>new Promise((o,a)=>{try{const c=t(i);o(c)}catch(c){a(c)}});r.onAbort=n,this.queue.push(r);const s=this.queue.length-1;return()=>{this.queue[s]=()=>Promise.resolve()}}async runMiddleware(t){if(this.auth.currentUser===t)return;const n=[];try{for(const r of this.queue)await r(t),r.onAbort&&n.push(r.onAbort)}catch(r){n.reverse();for(const s of n)try{s()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:r==null?void 0:r.message})}}}/**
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
 */async function pm(e,t={}){return Kt(e,"GET","/v2/passwordPolicy",Wt(e,t))}/**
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
 */const gm=6;class mm{constructor(t){var n,r,s,i;const o=t.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=(n=o.minPasswordLength)!==null&&n!==void 0?n:gm,o.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=o.maxPasswordLength),o.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=o.containsLowercaseCharacter),o.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=o.containsUppercaseCharacter),o.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=o.containsNumericCharacter),o.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=o.containsNonAlphanumericCharacter),this.enforcementState=t.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=(s=(r=t.allowedNonAlphanumericCharacters)===null||r===void 0?void 0:r.join(""))!==null&&s!==void 0?s:"",this.forceUpgradeOnSignin=(i=t.forceUpgradeOnSignin)!==null&&i!==void 0?i:!1,this.schemaVersion=t.schemaVersion}validatePassword(t){var n,r,s,i,o,a;const c={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(t,c),this.validatePasswordCharacterOptions(t,c),c.isValid&&(c.isValid=(n=c.meetsMinPasswordLength)!==null&&n!==void 0?n:!0),c.isValid&&(c.isValid=(r=c.meetsMaxPasswordLength)!==null&&r!==void 0?r:!0),c.isValid&&(c.isValid=(s=c.containsLowercaseLetter)!==null&&s!==void 0?s:!0),c.isValid&&(c.isValid=(i=c.containsUppercaseLetter)!==null&&i!==void 0?i:!0),c.isValid&&(c.isValid=(o=c.containsNumericCharacter)!==null&&o!==void 0?o:!0),c.isValid&&(c.isValid=(a=c.containsNonAlphanumericCharacter)!==null&&a!==void 0?a:!0),c}validatePasswordLengthOptions(t,n){const r=this.customStrengthOptions.minPasswordLength,s=this.customStrengthOptions.maxPasswordLength;r&&(n.meetsMinPasswordLength=t.length>=r),s&&(n.meetsMaxPasswordLength=t.length<=s)}validatePasswordCharacterOptions(t,n){this.updatePasswordCharacterOptionsStatuses(n,!1,!1,!1,!1);let r;for(let s=0;s<t.length;s++)r=t.charAt(s),this.updatePasswordCharacterOptionsStatuses(n,r>="a"&&r<="z",r>="A"&&r<="Z",r>="0"&&r<="9",this.allowedNonAlphanumericCharacters.includes(r))}updatePasswordCharacterOptionsStatuses(t,n,r,s,i){this.customStrengthOptions.containsLowercaseLetter&&(t.containsLowercaseLetter||(t.containsLowercaseLetter=n)),this.customStrengthOptions.containsUppercaseLetter&&(t.containsUppercaseLetter||(t.containsUppercaseLetter=r)),this.customStrengthOptions.containsNumericCharacter&&(t.containsNumericCharacter||(t.containsNumericCharacter=s)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(t.containsNonAlphanumericCharacter||(t.containsNonAlphanumericCharacter=i))}}/**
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
 */class _m{constructor(t,n,r,s){this.app=t,this.heartbeatServiceProvider=n,this.appCheckServiceProvider=r,this.config=s,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new ya(this),this.idTokenSubscription=new ya(this),this.beforeStateQueue=new hm(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=Ol,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=t.name,this.clientVersion=s.sdkClientVersion}_initializeWithPersistence(t,n){return n&&(this._popupRedirectResolver=vt(n)),this._initializationPromise=this.queue(async()=>{var r,s;if(!this._deleted&&(this.persistenceManager=await In.create(this,t),!this._deleted)){if(!((r=this._popupRedirectResolver)===null||r===void 0)&&r._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(n),this.lastNotifiedUid=((s=this.currentUser)===null||s===void 0?void 0:s.uid)||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;const t=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!t)){if(this.currentUser&&t&&this.currentUser.uid===t.uid){this._currentUser._assign(t),await this.currentUser.getIdToken();return}await this._updateCurrentUser(t,!0)}}async initializeCurrentUserFromIdToken(t){try{const n=await Ll(this,{idToken:t}),r=await _t._fromGetAccountInfoResponse(this,n,t);await this.directlySetCurrentUser(r)}catch(n){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",n),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(t){var n;if($e(this.app)){const o=this.app.settings.authIdToken;return o?new Promise(a=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(o).then(a,a))}):this.directlySetCurrentUser(null)}const r=await this.assertedPersistence.getCurrentUser();let s=r,i=!1;if(t&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();const o=(n=this.redirectUser)===null||n===void 0?void 0:n._redirectEventId,a=s==null?void 0:s._redirectEventId,c=await this.tryRedirectSignIn(t);(!o||o===a)&&(c!=null&&c.user)&&(s=c.user,i=!0)}if(!s)return this.directlySetCurrentUser(null);if(!s._redirectEventId){if(i)try{await this.beforeStateQueue.runMiddleware(s)}catch(o){s=r,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(o))}return s?this.reloadAndSetCurrentUserOrClear(s):this.directlySetCurrentUser(null)}return j(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===s._redirectEventId?this.directlySetCurrentUser(s):this.reloadAndSetCurrentUserOrClear(s)}async tryRedirectSignIn(t){let n=null;try{n=await this._popupRedirectResolver._completeRedirectFn(this,t,!0)}catch{await this._setRedirectUser(null)}return n}async reloadAndSetCurrentUserOrClear(t){try{await Kr(t)}catch(n){if((n==null?void 0:n.code)!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(t)}useDeviceLanguage(){this.languageCode=Yg()}async _delete(){this._deleted=!0}async updateCurrentUser(t){if($e(this.app))return Promise.reject(bt(this));const n=t?Ct(t):null;return n&&j(n.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(n&&n._clone(this))}async _updateCurrentUser(t,n=!1){if(!this._deleted)return t&&j(this.tenantId===t.tenantId,this,"tenant-id-mismatch"),n||await this.beforeStateQueue.runMiddleware(t),this.queue(async()=>{await this.directlySetCurrentUser(t),this.notifyAuthListeners()})}async signOut(){return $e(this.app)?Promise.reject(bt(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(t){return $e(this.app)?Promise.reject(bt(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(vt(t))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(t){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();const n=this._getPasswordPolicyInternal();return n.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):n.validatePassword(t)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){const t=await pm(this),n=new mm(t);this.tenantId===null?this._projectPasswordPolicy=n:this._tenantPasswordPolicies[this.tenantId]=n}_getPersistence(){return this.assertedPersistence.persistence.type}_updateErrorMap(t){this._errorFactory=new fr("auth","Firebase",t())}onAuthStateChanged(t,n,r){return this.registerStateListener(this.authStateSubscription,t,n,r)}beforeAuthStateChanged(t,n){return this.beforeStateQueue.pushCallback(t,n)}onIdTokenChanged(t,n,r){return this.registerStateListener(this.idTokenSubscription,t,n,r)}authStateReady(){return new Promise((t,n)=>{if(this.currentUser)t();else{const r=this.onAuthStateChanged(()=>{r(),t()},n)}})}async revokeAccessToken(t){if(this.currentUser){const n=await this.currentUser.getIdToken(),r={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:t,idToken:n};this.tenantId!=null&&(r.tenantId=this.tenantId),await um(this,r)}}toJSON(){var t;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(t=this._currentUser)===null||t===void 0?void 0:t.toJSON()}}async _setRedirectUser(t,n){const r=await this.getOrInitRedirectPersistenceManager(n);return t===null?r.removeCurrentUser():r.setCurrentUser(t)}async getOrInitRedirectPersistenceManager(t){if(!this.redirectPersistenceManager){const n=t&&vt(t)||this._popupRedirectResolver;j(n,this,"argument-error"),this.redirectPersistenceManager=await In.create(this,[vt(n._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(t){var n,r;return this._isInitialized&&await this.queue(async()=>{}),((n=this._currentUser)===null||n===void 0?void 0:n._redirectEventId)===t?this._currentUser:((r=this.redirectUser)===null||r===void 0?void 0:r._redirectEventId)===t?this.redirectUser:null}async _persistUserIfCurrent(t){if(t===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(t))}_notifyListenersIfCurrent(t){t===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var t,n;if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);const r=(n=(t=this.currentUser)===null||t===void 0?void 0:t.uid)!==null&&n!==void 0?n:null;this.lastNotifiedUid!==r&&(this.lastNotifiedUid=r,this.authStateSubscription.next(this.currentUser))}registerStateListener(t,n,r,s){if(this._deleted)return()=>{};const i=typeof n=="function"?n:n.next.bind(n);let o=!1;const a=this._isInitialized?Promise.resolve():this._initializationPromise;if(j(a,this,"internal-error"),a.then(()=>{o||i(this.currentUser)}),typeof n=="function"){const c=t.addObserver(n,r,s);return()=>{o=!0,c()}}else{const c=t.addObserver(n);return()=>{o=!0,c()}}}async directlySetCurrentUser(t){this.currentUser&&this.currentUser!==t&&this._currentUser._stopProactiveRefresh(),t&&this.isProactiveRefreshEnabled&&t._startProactiveRefresh(),this.currentUser=t,t?await this.assertedPersistence.setCurrentUser(t):await this.assertedPersistence.removeCurrentUser()}queue(t){return this.operations=this.operations.then(t,t),this.operations}get assertedPersistence(){return j(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(t){!t||this.frameworks.includes(t)||(this.frameworks.push(t),this.frameworks.sort(),this.clientVersion=Kl(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var t;const n={"X-Client-Version":this.clientVersion};this.app.options.appId&&(n["X-Firebase-gmpid"]=this.app.options.appId);const r=await((t=this.heartbeatServiceProvider.getImmediate({optional:!0}))===null||t===void 0?void 0:t.getHeartbeatsHeader());r&&(n["X-Firebase-Client"]=r);const s=await this._getAppCheckToken();return s&&(n["X-Firebase-AppCheck"]=s),n}async _getAppCheckToken(){var t;const n=await((t=this.appCheckServiceProvider.getImmediate({optional:!0}))===null||t===void 0?void 0:t.getToken());return n!=null&&n.error&&Gg(`Error while retrieving App Check token: ${n.error}`),n==null?void 0:n.token}}function Gt(e){return Ct(e)}class ya{constructor(t){this.auth=t,this.observer=null,this.addObserver=kp(n=>this.observer=n)}get next(){return j(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}}/**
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
 */let gs={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function vm(e){gs=e}function Gl(e){return gs.loadJS(e)}function ym(){return gs.recaptchaEnterpriseScript}function bm(){return gs.gapiScript}function Em(e){return`__${e}${Math.floor(Math.random()*1e6)}`}const Im="recaptcha-enterprise",wm="NO_RECAPTCHA";class Sm{constructor(t){this.type=Im,this.auth=Gt(t)}async verify(t="verify",n=!1){async function r(i){if(!n){if(i.tenantId==null&&i._agentRecaptchaConfig!=null)return i._agentRecaptchaConfig.siteKey;if(i.tenantId!=null&&i._tenantRecaptchaConfigs[i.tenantId]!==void 0)return i._tenantRecaptchaConfigs[i.tenantId].siteKey}return new Promise(async(o,a)=>{nm(i,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(c=>{if(c.recaptchaKey===void 0)a(new Error("recaptcha Enterprise site key undefined"));else{const l=new tm(c);return i.tenantId==null?i._agentRecaptchaConfig=l:i._tenantRecaptchaConfigs[i.tenantId]=l,o(l.siteKey)}}).catch(c=>{a(c)})})}function s(i,o,a){const c=window.grecaptcha;pa(c)?c.enterprise.ready(()=>{c.enterprise.execute(i,{action:t}).then(l=>{o(l)}).catch(()=>{o(wm)})}):a(Error("No reCAPTCHA enterprise script loaded."))}return new Promise((i,o)=>{r(this.auth).then(a=>{if(!n&&pa(window.grecaptcha))s(a,i,o);else{if(typeof window>"u"){o(new Error("RecaptchaVerifier is only supported in browser"));return}let c=ym();c.length!==0&&(c+=a),Gl(c).then(()=>{s(a,i,o)}).catch(l=>{o(l)})}}).catch(a=>{o(a)})})}}async function ba(e,t,n,r=!1){const s=new Sm(e);let i;try{i=await s.verify(n)}catch{i=await s.verify(n,!0)}const o=Object.assign({},t);return r?Object.assign(o,{captchaResp:i}):Object.assign(o,{captchaResponse:i}),Object.assign(o,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(o,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),o}async function fi(e,t,n,r){var s;if(!((s=e._getRecaptchaConfig())===null||s===void 0)&&s.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){const i=await ba(e,t,n,n==="getOobCode");return r(e,i)}else return r(e,t).catch(async i=>{if(i.code==="auth/missing-recaptcha-token"){console.log(`${n} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);const o=await ba(e,t,n,n==="getOobCode");return r(e,o)}else return Promise.reject(i)})}/**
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
 */function Tm(e,t){const n=Tl(e,"auth");if(n.isInitialized()){const s=n.getImmediate(),i=n.getOptions();if(jr(i,t??{}))return s;je(s,"already-initialized")}return n.initialize({options:t})}function Am(e,t){const n=(t==null?void 0:t.persistence)||[],r=(Array.isArray(n)?n:[n]).map(vt);t!=null&&t.errorMap&&e._updateErrorMap(t.errorMap),e._initializeWithPersistence(r,t==null?void 0:t.popupRedirectResolver)}function Cm(e,t,n){const r=Gt(e);j(r._canInitEmulator,r,"emulator-config-failed"),j(/^https?:\/\//.test(t),r,"invalid-emulator-scheme");const s=!1,i=zl(t),{host:o,port:a}=Rm(t),c=a===null?"":`:${a}`;r.config.emulator={url:`${i}//${o}${c}/`},r.settings.appVerificationDisabledForTesting=!0,r.emulatorConfig=Object.freeze({host:o,port:a,protocol:i.replace(":",""),options:Object.freeze({disableWarnings:s})}),Pm()}function zl(e){const t=e.indexOf(":");return t<0?"":e.substr(0,t+1)}function Rm(e){const t=zl(e),n=/(\/\/)?([^?#/]+)/.exec(e.substr(t.length));if(!n)return{host:"",port:null};const r=n[2].split("@").pop()||"",s=/^(\[[^\]]+\])(:|$)/.exec(r);if(s){const i=s[1];return{host:i,port:Ea(r.substr(i.length+1))}}else{const[i,o]=r.split(":");return{host:i,port:Ea(o)}}}function Ea(e){if(!e)return null;const t=Number(e);return isNaN(t)?null:t}function Pm(){function e(){const t=document.createElement("p"),n=t.style;t.innerText="Running in emulator mode. Do not use with production credentials.",n.position="fixed",n.width="100%",n.backgroundColor="#ffffff",n.border=".1em solid #000000",n.color="#b50000",n.bottom="0px",n.left="0px",n.margin="0px",n.zIndex="10000",n.textAlign="center",t.classList.add("firebase-emulator-warning"),document.body.appendChild(t)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",e):e())}/**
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
 */class Hi{constructor(t,n){this.providerId=t,this.signInMethod=n}toJSON(){return mt("not implemented")}_getIdTokenResponse(t){return mt("not implemented")}_linkToIdToken(t,n){return mt("not implemented")}_getReauthenticationResolver(t){return mt("not implemented")}}async function Om(e,t){return Kt(e,"POST","/v1/accounts:signUp",t)}/**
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
 */async function Nm(e,t){return gr(e,"POST","/v1/accounts:signInWithPassword",Wt(e,t))}/**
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
 */async function km(e,t){return gr(e,"POST","/v1/accounts:signInWithEmailLink",Wt(e,t))}async function Dm(e,t){return gr(e,"POST","/v1/accounts:signInWithEmailLink",Wt(e,t))}/**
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
 */class ir extends Hi{constructor(t,n,r,s=null){super("password",r),this._email=t,this._password=n,this._tenantId=s}static _fromEmailAndPassword(t,n){return new ir(t,n,"password")}static _fromEmailAndCode(t,n,r=null){return new ir(t,n,"emailLink",r)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(t){const n=typeof t=="string"?JSON.parse(t):t;if(n!=null&&n.email&&(n!=null&&n.password)){if(n.signInMethod==="password")return this._fromEmailAndPassword(n.email,n.password);if(n.signInMethod==="emailLink")return this._fromEmailAndCode(n.email,n.password,n.tenantId)}return null}async _getIdTokenResponse(t){switch(this.signInMethod){case"password":const n={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return fi(t,n,"signInWithPassword",Nm);case"emailLink":return km(t,{email:this._email,oobCode:this._password});default:je(t,"internal-error")}}async _linkToIdToken(t,n){switch(this.signInMethod){case"password":const r={idToken:n,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return fi(t,r,"signUpPassword",Om);case"emailLink":return Dm(t,{idToken:n,email:this._email,oobCode:this._password});default:je(t,"internal-error")}}_getReauthenticationResolver(t){return this._getIdTokenResponse(t)}}/**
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
 */async function wn(e,t){return gr(e,"POST","/v1/accounts:signInWithIdp",Wt(e,t))}/**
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
 */const Lm="http://localhost";class cn extends Hi{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(t){const n=new cn(t.providerId,t.signInMethod);return t.idToken||t.accessToken?(t.idToken&&(n.idToken=t.idToken),t.accessToken&&(n.accessToken=t.accessToken),t.nonce&&!t.pendingToken&&(n.nonce=t.nonce),t.pendingToken&&(n.pendingToken=t.pendingToken)):t.oauthToken&&t.oauthTokenSecret?(n.accessToken=t.oauthToken,n.secret=t.oauthTokenSecret):je("argument-error"),n}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(t){const n=typeof t=="string"?JSON.parse(t):t,{providerId:r,signInMethod:s}=n,i=xi(n,["providerId","signInMethod"]);if(!r||!s)return null;const o=new cn(r,s);return o.idToken=i.idToken||void 0,o.accessToken=i.accessToken||void 0,o.secret=i.secret,o.nonce=i.nonce,o.pendingToken=i.pendingToken||null,o}_getIdTokenResponse(t){const n=this.buildRequest();return wn(t,n)}_linkToIdToken(t,n){const r=this.buildRequest();return r.idToken=n,wn(t,r)}_getReauthenticationResolver(t){const n=this.buildRequest();return n.autoCreate=!1,wn(t,n)}buildRequest(){const t={requestUri:Lm,returnSecureToken:!0};if(this.pendingToken)t.pendingToken=this.pendingToken;else{const n={};this.idToken&&(n.id_token=this.idToken),this.accessToken&&(n.access_token=this.accessToken),this.secret&&(n.oauth_token_secret=this.secret),n.providerId=this.providerId,this.nonce&&!this.pendingToken&&(n.nonce=this.nonce),t.postBody=dr(n)}return t}}/**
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
 */function xm(e){switch(e){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function Mm(e){const t=xn(Mn(e)).link,n=t?xn(Mn(t)).deep_link_id:null,r=xn(Mn(e)).deep_link_id;return(r?xn(Mn(r)).link:null)||r||n||t||e}class ji{constructor(t){var n,r,s,i,o,a;const c=xn(Mn(t)),l=(n=c.apiKey)!==null&&n!==void 0?n:null,u=(r=c.oobCode)!==null&&r!==void 0?r:null,f=xm((s=c.mode)!==null&&s!==void 0?s:null);j(l&&u&&f,"argument-error"),this.apiKey=l,this.operation=f,this.code=u,this.continueUrl=(i=c.continueUrl)!==null&&i!==void 0?i:null,this.languageCode=(o=c.languageCode)!==null&&o!==void 0?o:null,this.tenantId=(a=c.tenantId)!==null&&a!==void 0?a:null}static parseLink(t){const n=Mm(t);try{return new ji(n)}catch{return null}}}/**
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
 */class Rn{constructor(){this.providerId=Rn.PROVIDER_ID}static credential(t,n){return ir._fromEmailAndPassword(t,n)}static credentialWithLink(t,n){const r=ji.parseLink(n);return j(r,"argument-error"),ir._fromEmailAndCode(t,r.code,r.tenantId)}}Rn.PROVIDER_ID="password";Rn.EMAIL_PASSWORD_SIGN_IN_METHOD="password";Rn.EMAIL_LINK_SIGN_IN_METHOD="emailLink";/**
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
 */class $i{constructor(t){this.providerId=t,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(t){this.defaultLanguageCode=t}setCustomParameters(t){return this.customParameters=t,this}getCustomParameters(){return this.customParameters}}/**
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
 */class mr extends $i{constructor(){super(...arguments),this.scopes=[]}addScope(t){return this.scopes.includes(t)||this.scopes.push(t),this}getScopes(){return[...this.scopes]}}/**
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
 */class xt extends mr{constructor(){super("facebook.com")}static credential(t){return cn._fromParams({providerId:xt.PROVIDER_ID,signInMethod:xt.FACEBOOK_SIGN_IN_METHOD,accessToken:t})}static credentialFromResult(t){return xt.credentialFromTaggedObject(t)}static credentialFromError(t){return xt.credentialFromTaggedObject(t.customData||{})}static credentialFromTaggedObject({_tokenResponse:t}){if(!t||!("oauthAccessToken"in t)||!t.oauthAccessToken)return null;try{return xt.credential(t.oauthAccessToken)}catch{return null}}}xt.FACEBOOK_SIGN_IN_METHOD="facebook.com";xt.PROVIDER_ID="facebook.com";/**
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
 */class Mt extends mr{constructor(){super("google.com"),this.addScope("profile")}static credential(t,n){return cn._fromParams({providerId:Mt.PROVIDER_ID,signInMethod:Mt.GOOGLE_SIGN_IN_METHOD,idToken:t,accessToken:n})}static credentialFromResult(t){return Mt.credentialFromTaggedObject(t)}static credentialFromError(t){return Mt.credentialFromTaggedObject(t.customData||{})}static credentialFromTaggedObject({_tokenResponse:t}){if(!t)return null;const{oauthIdToken:n,oauthAccessToken:r}=t;if(!n&&!r)return null;try{return Mt.credential(n,r)}catch{return null}}}Mt.GOOGLE_SIGN_IN_METHOD="google.com";Mt.PROVIDER_ID="google.com";/**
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
 */class Ut extends mr{constructor(){super("github.com")}static credential(t){return cn._fromParams({providerId:Ut.PROVIDER_ID,signInMethod:Ut.GITHUB_SIGN_IN_METHOD,accessToken:t})}static credentialFromResult(t){return Ut.credentialFromTaggedObject(t)}static credentialFromError(t){return Ut.credentialFromTaggedObject(t.customData||{})}static credentialFromTaggedObject({_tokenResponse:t}){if(!t||!("oauthAccessToken"in t)||!t.oauthAccessToken)return null;try{return Ut.credential(t.oauthAccessToken)}catch{return null}}}Ut.GITHUB_SIGN_IN_METHOD="github.com";Ut.PROVIDER_ID="github.com";/**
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
 */class Ft extends mr{constructor(){super("twitter.com")}static credential(t,n){return cn._fromParams({providerId:Ft.PROVIDER_ID,signInMethod:Ft.TWITTER_SIGN_IN_METHOD,oauthToken:t,oauthTokenSecret:n})}static credentialFromResult(t){return Ft.credentialFromTaggedObject(t)}static credentialFromError(t){return Ft.credentialFromTaggedObject(t.customData||{})}static credentialFromTaggedObject({_tokenResponse:t}){if(!t)return null;const{oauthAccessToken:n,oauthTokenSecret:r}=t;if(!n||!r)return null;try{return Ft.credential(n,r)}catch{return null}}}Ft.TWITTER_SIGN_IN_METHOD="twitter.com";Ft.PROVIDER_ID="twitter.com";/**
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
 */async function Um(e,t){return gr(e,"POST","/v1/accounts:signUp",Wt(e,t))}/**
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
 */class ln{constructor(t){this.user=t.user,this.providerId=t.providerId,this._tokenResponse=t._tokenResponse,this.operationType=t.operationType}static async _fromIdTokenResponse(t,n,r,s=!1){const i=await _t._fromIdTokenResponse(t,r,s),o=Ia(r);return new ln({user:i,providerId:o,_tokenResponse:r,operationType:n})}static async _forOperation(t,n,r){await t._updateTokensIfNecessary(r,!0);const s=Ia(r);return new ln({user:t,providerId:s,_tokenResponse:r,operationType:n})}}function Ia(e){return e.providerId?e.providerId:"phoneNumber"in e?"phone":null}/**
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
 */class Gr extends $t{constructor(t,n,r,s){var i;super(n.code,n.message),this.operationType=r,this.user=s,Object.setPrototypeOf(this,Gr.prototype),this.customData={appName:t.name,tenantId:(i=t.tenantId)!==null&&i!==void 0?i:void 0,_serverResponse:n.customData._serverResponse,operationType:r}}static _fromErrorAndOperation(t,n,r,s){return new Gr(t,n,r,s)}}function ql(e,t,n,r){return(t==="reauthenticate"?n._getReauthenticationResolver(e):n._getIdTokenResponse(e)).catch(i=>{throw i.code==="auth/multi-factor-auth-required"?Gr._fromErrorAndOperation(e,i,t,r):i})}async function Fm(e,t,n=!1){const r=await sr(e,t._linkToIdToken(e.auth,await e.getIdToken()),n);return ln._forOperation(e,"link",r)}/**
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
 */async function Bm(e,t,n=!1){const{auth:r}=e;if($e(r.app))return Promise.reject(bt(r));const s="reauthenticate";try{const i=await sr(e,ql(r,s,t,e),n);j(i.idToken,r,"internal-error");const o=Bi(i.idToken);j(o,r,"internal-error");const{sub:a}=o;return j(e.uid===a,r,"user-mismatch"),ln._forOperation(e,s,i)}catch(i){throw(i==null?void 0:i.code)==="auth/user-not-found"&&je(r,"user-mismatch"),i}}/**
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
 */async function Jl(e,t,n=!1){if($e(e.app))return Promise.reject(bt(e));const r="signIn",s=await ql(e,r,t),i=await ln._fromIdTokenResponse(e,r,s);return n||await e._updateCurrentUser(i.user),i}async function Vm(e,t){return Jl(Gt(e),t)}/**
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
 */async function Yl(e){const t=Gt(e);t._getPasswordPolicyInternal()&&await t._updatePasswordPolicy()}async function _v(e,t,n){if($e(e.app))return Promise.reject(bt(e));const r=Gt(e),o=await fi(r,{returnSecureToken:!0,email:t,password:n,clientType:"CLIENT_TYPE_WEB"},"signUpPassword",Um).catch(c=>{throw c.code==="auth/password-does-not-meet-requirements"&&Yl(e),c}),a=await ln._fromIdTokenResponse(r,"signIn",o);return await r._updateCurrentUser(a.user),a}function vv(e,t,n){return $e(e.app)?Promise.reject(bt(e)):Vm(Ct(e),Rn.credential(t,n)).catch(async r=>{throw r.code==="auth/password-does-not-meet-requirements"&&Yl(e),r})}function Hm(e,t,n,r){return Ct(e).onIdTokenChanged(t,n,r)}function jm(e,t,n){return Ct(e).beforeAuthStateChanged(t,n)}function $m(e,t,n,r){return Ct(e).onAuthStateChanged(t,n,r)}function yv(e){return Ct(e).signOut()}const zr="__sak";/**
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
 */class Xl{constructor(t,n){this.storageRetriever=t,this.type=n}_isAvailable(){try{return this.storage?(this.storage.setItem(zr,"1"),this.storage.removeItem(zr),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(t,n){return this.storage.setItem(t,JSON.stringify(n)),Promise.resolve()}_get(t){const n=this.storage.getItem(t);return Promise.resolve(n?JSON.parse(n):null)}_remove(t){return this.storage.removeItem(t),Promise.resolve()}get storage(){return this.storageRetriever()}}/**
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
 */const Wm=1e3,Km=10;class Ql extends Xl{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(t,n)=>this.onStorageEvent(t,n),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=Wl(),this._shouldAllowMigration=!0}forAllChangedKeys(t){for(const n of Object.keys(this.listeners)){const r=this.storage.getItem(n),s=this.localCache[n];r!==s&&t(n,s,r)}}onStorageEvent(t,n=!1){if(!t.key){this.forAllChangedKeys((o,a,c)=>{this.notifyListeners(o,c)});return}const r=t.key;n?this.detachListener():this.stopPolling();const s=()=>{const o=this.storage.getItem(r);!n&&this.localCache[r]===o||this.notifyListeners(r,o)},i=this.storage.getItem(r);dm()&&i!==t.newValue&&t.newValue!==t.oldValue?setTimeout(s,Km):s()}notifyListeners(t,n){this.localCache[t]=n;const r=this.listeners[t];if(r)for(const s of Array.from(r))s(n&&JSON.parse(n))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((t,n,r)=>{this.onStorageEvent(new StorageEvent("storage",{key:t,oldValue:n,newValue:r}),!0)})},Wm)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(t,n){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[t]||(this.listeners[t]=new Set,this.localCache[t]=this.storage.getItem(t)),this.listeners[t].add(n)}_removeListener(t,n){this.listeners[t]&&(this.listeners[t].delete(n),this.listeners[t].size===0&&delete this.listeners[t]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(t,n){await super._set(t,n),this.localCache[t]=JSON.stringify(n)}async _get(t){const n=await super._get(t);return this.localCache[t]=JSON.stringify(n),n}async _remove(t){await super._remove(t),delete this.localCache[t]}}Ql.type="LOCAL";const Gm=Ql;/**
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
 */class Zl extends Xl{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(t,n){}_removeListener(t,n){}}Zl.type="SESSION";const eu=Zl;/**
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
 */function zm(e){return Promise.all(e.map(async t=>{try{return{fulfilled:!0,value:await t}}catch(n){return{fulfilled:!1,reason:n}}}))}/**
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
 */class ms{constructor(t){this.eventTarget=t,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(t){const n=this.receivers.find(s=>s.isListeningto(t));if(n)return n;const r=new ms(t);return this.receivers.push(r),r}isListeningto(t){return this.eventTarget===t}async handleEvent(t){const n=t,{eventId:r,eventType:s,data:i}=n.data,o=this.handlersMap[s];if(!(o!=null&&o.size))return;n.ports[0].postMessage({status:"ack",eventId:r,eventType:s});const a=Array.from(o).map(async l=>l(n.origin,i)),c=await zm(a);n.ports[0].postMessage({status:"done",eventId:r,eventType:s,response:c})}_subscribe(t,n){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[t]||(this.handlersMap[t]=new Set),this.handlersMap[t].add(n)}_unsubscribe(t,n){this.handlersMap[t]&&n&&this.handlersMap[t].delete(n),(!n||this.handlersMap[t].size===0)&&delete this.handlersMap[t],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}}ms.receivers=[];/**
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
 */function Wi(e="",t=10){let n="";for(let r=0;r<t;r++)n+=Math.floor(Math.random()*10);return e+n}/**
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
 */class qm{constructor(t){this.target=t,this.handlers=new Set}removeMessageHandler(t){t.messageChannel&&(t.messageChannel.port1.removeEventListener("message",t.onMessage),t.messageChannel.port1.close()),this.handlers.delete(t)}async _send(t,n,r=50){const s=typeof MessageChannel<"u"?new MessageChannel:null;if(!s)throw new Error("connection_unavailable");let i,o;return new Promise((a,c)=>{const l=Wi("",20);s.port1.start();const u=setTimeout(()=>{c(new Error("unsupported_event"))},r);o={messageChannel:s,onMessage(f){const p=f;if(p.data.eventId===l)switch(p.data.status){case"ack":clearTimeout(u),i=setTimeout(()=>{c(new Error("timeout"))},3e3);break;case"done":clearTimeout(i),a(p.data.response);break;default:clearTimeout(u),clearTimeout(i),c(new Error("invalid_response"));break}}},this.handlers.add(o),s.port1.addEventListener("message",o.onMessage),this.target.postMessage({eventType:t,eventId:l,data:n},[s.port2])}).finally(()=>{o&&this.removeMessageHandler(o)})}}/**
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
 */function at(){return window}function Jm(e){at().location.href=e}/**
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
 */function tu(){return typeof at().WorkerGlobalScope<"u"&&typeof at().importScripts=="function"}async function Ym(){if(!(navigator!=null&&navigator.serviceWorker))return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function Xm(){var e;return((e=navigator==null?void 0:navigator.serviceWorker)===null||e===void 0?void 0:e.controller)||null}function Qm(){return tu()?self:null}/**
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
 */const nu="firebaseLocalStorageDb",Zm=1,qr="firebaseLocalStorage",ru="fbase_key";class _r{constructor(t){this.request=t}toPromise(){return new Promise((t,n)=>{this.request.addEventListener("success",()=>{t(this.request.result)}),this.request.addEventListener("error",()=>{n(this.request.error)})})}}function _s(e,t){return e.transaction([qr],t?"readwrite":"readonly").objectStore(qr)}function e_(){const e=indexedDB.deleteDatabase(nu);return new _r(e).toPromise()}function di(){const e=indexedDB.open(nu,Zm);return new Promise((t,n)=>{e.addEventListener("error",()=>{n(e.error)}),e.addEventListener("upgradeneeded",()=>{const r=e.result;try{r.createObjectStore(qr,{keyPath:ru})}catch(s){n(s)}}),e.addEventListener("success",async()=>{const r=e.result;r.objectStoreNames.contains(qr)?t(r):(r.close(),await e_(),t(await di()))})})}async function wa(e,t,n){const r=_s(e,!0).put({[ru]:t,value:n});return new _r(r).toPromise()}async function t_(e,t){const n=_s(e,!1).get(t),r=await new _r(n).toPromise();return r===void 0?null:r.value}function Sa(e,t){const n=_s(e,!0).delete(t);return new _r(n).toPromise()}const n_=800,r_=3;class su{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await di(),this.db)}async _withRetries(t){let n=0;for(;;)try{const r=await this._openDb();return await t(r)}catch(r){if(n++>r_)throw r;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return tu()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=ms._getInstance(Qm()),this.receiver._subscribe("keyChanged",async(t,n)=>({keyProcessed:(await this._poll()).includes(n.key)})),this.receiver._subscribe("ping",async(t,n)=>["keyChanged"])}async initializeSender(){var t,n;if(this.activeServiceWorker=await Ym(),!this.activeServiceWorker)return;this.sender=new qm(this.activeServiceWorker);const r=await this.sender._send("ping",{},800);r&&!((t=r[0])===null||t===void 0)&&t.fulfilled&&!((n=r[0])===null||n===void 0)&&n.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(t){if(!(!this.sender||!this.activeServiceWorker||Xm()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:t},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;const t=await di();return await wa(t,zr,"1"),await Sa(t,zr),!0}catch{}return!1}async _withPendingWrite(t){this.pendingWrites++;try{await t()}finally{this.pendingWrites--}}async _set(t,n){return this._withPendingWrite(async()=>(await this._withRetries(r=>wa(r,t,n)),this.localCache[t]=n,this.notifyServiceWorker(t)))}async _get(t){const n=await this._withRetries(r=>t_(r,t));return this.localCache[t]=n,n}async _remove(t){return this._withPendingWrite(async()=>(await this._withRetries(n=>Sa(n,t)),delete this.localCache[t],this.notifyServiceWorker(t)))}async _poll(){const t=await this._withRetries(s=>{const i=_s(s,!1).getAll();return new _r(i).toPromise()});if(!t)return[];if(this.pendingWrites!==0)return[];const n=[],r=new Set;if(t.length!==0)for(const{fbase_key:s,value:i}of t)r.add(s),JSON.stringify(this.localCache[s])!==JSON.stringify(i)&&(this.notifyListeners(s,i),n.push(s));for(const s of Object.keys(this.localCache))this.localCache[s]&&!r.has(s)&&(this.notifyListeners(s,null),n.push(s));return n}notifyListeners(t,n){this.localCache[t]=n;const r=this.listeners[t];if(r)for(const s of Array.from(r))s(n)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),n_)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(t,n){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[t]||(this.listeners[t]=new Set,this._get(t)),this.listeners[t].add(n)}_removeListener(t,n){this.listeners[t]&&(this.listeners[t].delete(n),this.listeners[t].size===0&&delete this.listeners[t]),Object.keys(this.listeners).length===0&&this.stopPolling()}}su.type="LOCAL";const s_=su;new pr(3e4,6e4);/**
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
 */function iu(e,t){return t?vt(t):(j(e._popupRedirectResolver,e,"argument-error"),e._popupRedirectResolver)}/**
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
 */class Ki extends Hi{constructor(t){super("custom","custom"),this.params=t}_getIdTokenResponse(t){return wn(t,this._buildIdpRequest())}_linkToIdToken(t,n){return wn(t,this._buildIdpRequest(n))}_getReauthenticationResolver(t){return wn(t,this._buildIdpRequest())}_buildIdpRequest(t){const n={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return t&&(n.idToken=t),n}}function i_(e){return Jl(e.auth,new Ki(e),e.bypassAuthState)}function o_(e){const{auth:t,user:n}=e;return j(n,t,"internal-error"),Bm(n,new Ki(e),e.bypassAuthState)}async function a_(e){const{auth:t,user:n}=e;return j(n,t,"internal-error"),Fm(n,new Ki(e),e.bypassAuthState)}/**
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
 */class ou{constructor(t,n,r,s,i=!1){this.auth=t,this.resolver=r,this.user=s,this.bypassAuthState=i,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(n)?n:[n]}execute(){return new Promise(async(t,n)=>{this.pendingPromise={resolve:t,reject:n};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(r){this.reject(r)}})}async onAuthEvent(t){const{urlResponse:n,sessionId:r,postBody:s,tenantId:i,error:o,type:a}=t;if(o){this.reject(o);return}const c={auth:this.auth,requestUri:n,sessionId:r,tenantId:i||void 0,postBody:s||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(a)(c))}catch(l){this.reject(l)}}onError(t){this.reject(t)}getIdpTask(t){switch(t){case"signInViaPopup":case"signInViaRedirect":return i_;case"linkViaPopup":case"linkViaRedirect":return a_;case"reauthViaPopup":case"reauthViaRedirect":return o_;default:je(this.auth,"internal-error")}}resolve(t){Tt(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(t),this.unregisterAndCleanUp()}reject(t){Tt(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(t),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}}/**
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
 */const c_=new pr(2e3,1e4);async function bv(e,t,n){if($e(e.app))return Promise.reject(Ke(e,"operation-not-supported-in-this-environment"));const r=Gt(e);zg(e,t,$i);const s=iu(r,n);return new rn(r,"signInViaPopup",t,s).executeNotNull()}class rn extends ou{constructor(t,n,r,s,i){super(t,n,s,i),this.provider=r,this.authWindow=null,this.pollId=null,rn.currentPopupAction&&rn.currentPopupAction.cancel(),rn.currentPopupAction=this}async executeNotNull(){const t=await this.execute();return j(t,this.auth,"internal-error"),t}async onExecution(){Tt(this.filter.length===1,"Popup operations only handle one event");const t=Wi();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],t),this.authWindow.associatedEvent=t,this.resolver._originValidation(this.auth).catch(n=>{this.reject(n)}),this.resolver._isIframeWebStorageSupported(this.auth,n=>{n||this.reject(Ke(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){var t;return((t=this.authWindow)===null||t===void 0?void 0:t.associatedEvent)||null}cancel(){this.reject(Ke(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,rn.currentPopupAction=null}pollUserCancellation(){const t=()=>{var n,r;if(!((r=(n=this.authWindow)===null||n===void 0?void 0:n.window)===null||r===void 0)&&r.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(Ke(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(t,c_.get())};t()}}rn.currentPopupAction=null;/**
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
 */const l_="pendingRedirect",Pr=new Map;class u_ extends ou{constructor(t,n,r=!1){super(t,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],n,void 0,r),this.eventId=null}async execute(){let t=Pr.get(this.auth._key());if(!t){try{const r=await f_(this.resolver,this.auth)?await super.execute():null;t=()=>Promise.resolve(r)}catch(n){t=()=>Promise.reject(n)}Pr.set(this.auth._key(),t)}return this.bypassAuthState||Pr.set(this.auth._key(),()=>Promise.resolve(null)),t()}async onAuthEvent(t){if(t.type==="signInViaRedirect")return super.onAuthEvent(t);if(t.type==="unknown"){this.resolve(null);return}if(t.eventId){const n=await this.auth._redirectUserForId(t.eventId);if(n)return this.user=n,super.onAuthEvent(t);this.resolve(null)}}async onExecution(){}cleanUp(){}}async function f_(e,t){const n=p_(t),r=h_(e);if(!await r._isAvailable())return!1;const s=await r._get(n)==="true";return await r._remove(n),s}function d_(e,t){Pr.set(e._key(),t)}function h_(e){return vt(e._redirectPersistence)}function p_(e){return Rr(l_,e.config.apiKey,e.name)}async function g_(e,t,n=!1){if($e(e.app))return Promise.reject(bt(e));const r=Gt(e),s=iu(r,t),o=await new u_(r,s,n).execute();return o&&!n&&(delete o.user._redirectEventId,await r._persistUserIfCurrent(o.user),await r._setRedirectUser(null,t)),o}/**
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
 */const m_=600*1e3;class __{constructor(t){this.auth=t,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(t){this.consumers.add(t),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,t)&&(this.sendToConsumer(this.queuedRedirectEvent,t),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(t){this.consumers.delete(t)}onEvent(t){if(this.hasEventBeenHandled(t))return!1;let n=!1;return this.consumers.forEach(r=>{this.isEventForConsumer(t,r)&&(n=!0,this.sendToConsumer(t,r),this.saveEventToCache(t))}),this.hasHandledPotentialRedirect||!v_(t)||(this.hasHandledPotentialRedirect=!0,n||(this.queuedRedirectEvent=t,n=!0)),n}sendToConsumer(t,n){var r;if(t.error&&!au(t)){const s=((r=t.error.code)===null||r===void 0?void 0:r.split("auth/")[1])||"internal-error";n.onError(Ke(this.auth,s))}else n.onAuthEvent(t)}isEventForConsumer(t,n){const r=n.eventId===null||!!t.eventId&&t.eventId===n.eventId;return n.filter.includes(t.type)&&r}hasEventBeenHandled(t){return Date.now()-this.lastProcessedEventTime>=m_&&this.cachedEventUids.clear(),this.cachedEventUids.has(Ta(t))}saveEventToCache(t){this.cachedEventUids.add(Ta(t)),this.lastProcessedEventTime=Date.now()}}function Ta(e){return[e.type,e.eventId,e.sessionId,e.tenantId].filter(t=>t).join("-")}function au({type:e,error:t}){return e==="unknown"&&(t==null?void 0:t.code)==="auth/no-auth-event"}function v_(e){switch(e.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return au(e);default:return!1}}/**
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
 */async function y_(e,t={}){return Kt(e,"GET","/v1/projects",t)}/**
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
 */const b_=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,E_=/^https?/;async function I_(e){if(e.config.emulator)return;const{authorizedDomains:t}=await y_(e);for(const n of t)try{if(w_(n))return}catch{}je(e,"unauthorized-domain")}function w_(e){const t=li(),{protocol:n,hostname:r}=new URL(t);if(e.startsWith("chrome-extension://")){const o=new URL(e);return o.hostname===""&&r===""?n==="chrome-extension:"&&e.replace("chrome-extension://","")===t.replace("chrome-extension://",""):n==="chrome-extension:"&&o.hostname===r}if(!E_.test(n))return!1;if(b_.test(e))return r===e;const s=e.replace(/\./g,"\\.");return new RegExp("^(.+\\."+s+"|"+s+")$","i").test(r)}/**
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
 */const S_=new pr(3e4,6e4);function Aa(){const e=at().___jsl;if(e!=null&&e.H){for(const t of Object.keys(e.H))if(e.H[t].r=e.H[t].r||[],e.H[t].L=e.H[t].L||[],e.H[t].r=[...e.H[t].L],e.CP)for(let n=0;n<e.CP.length;n++)e.CP[n]=null}}function T_(e){return new Promise((t,n)=>{var r,s,i;function o(){Aa(),gapi.load("gapi.iframes",{callback:()=>{t(gapi.iframes.getContext())},ontimeout:()=>{Aa(),n(Ke(e,"network-request-failed"))},timeout:S_.get()})}if(!((s=(r=at().gapi)===null||r===void 0?void 0:r.iframes)===null||s===void 0)&&s.Iframe)t(gapi.iframes.getContext());else if(!((i=at().gapi)===null||i===void 0)&&i.load)o();else{const a=Em("iframefcb");return at()[a]=()=>{gapi.load?o():n(Ke(e,"network-request-failed"))},Gl(`${bm()}?onload=${a}`).catch(c=>n(c))}}).catch(t=>{throw Or=null,t})}let Or=null;function A_(e){return Or=Or||T_(e),Or}/**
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
 */const C_=new pr(5e3,15e3),R_="__/auth/iframe",P_="emulator/auth/iframe",O_={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},N_=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function k_(e){const t=e.config;j(t.authDomain,e,"auth-domain-config-required");const n=t.emulator?Fi(t,P_):`https://${e.config.authDomain}/${R_}`,r={apiKey:t.apiKey,appName:e.name,v:hr},s=N_.get(e.config.apiHost);s&&(r.eid=s);const i=e._getFrameworks();return i.length&&(r.fw=i.join(",")),`${n}?${dr(r).slice(1)}`}async function D_(e){const t=await A_(e),n=at().gapi;return j(n,e,"internal-error"),t.open({where:document.body,url:k_(e),messageHandlersFilter:n.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:O_,dontclear:!0},r=>new Promise(async(s,i)=>{await r.restyle({setHideOnLeave:!1});const o=Ke(e,"network-request-failed"),a=at().setTimeout(()=>{i(o)},C_.get());function c(){at().clearTimeout(a),s(r)}r.ping(c).then(c,()=>{i(o)})}))}/**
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
 */const L_={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},x_=500,M_=600,U_="_blank",F_="http://localhost";class Ca{constructor(t){this.window=t,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}}function B_(e,t,n,r=x_,s=M_){const i=Math.max((window.screen.availHeight-s)/2,0).toString(),o=Math.max((window.screen.availWidth-r)/2,0).toString();let a="";const c=Object.assign(Object.assign({},L_),{width:r.toString(),height:s.toString(),top:i,left:o}),l=Pe().toLowerCase();n&&(a=Bl(l)?U_:n),Ul(l)&&(t=t||F_,c.scrollbars="yes");const u=Object.entries(c).reduce((p,[m,I])=>`${p}${m}=${I},`,"");if(fm(l)&&a!=="_self")return V_(t||"",a),new Ca(null);const f=window.open(t||"",a,u);j(f,e,"popup-blocked");try{f.focus()}catch{}return new Ca(f)}function V_(e,t){const n=document.createElement("a");n.href=e,n.target=t;const r=document.createEvent("MouseEvent");r.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),n.dispatchEvent(r)}/**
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
 */const H_="__/auth/handler",j_="emulator/auth/handler",$_=encodeURIComponent("fac");async function Ra(e,t,n,r,s,i){j(e.config.authDomain,e,"auth-domain-config-required"),j(e.config.apiKey,e,"invalid-api-key");const o={apiKey:e.config.apiKey,appName:e.name,authType:n,redirectUrl:r,v:hr,eventId:s};if(t instanceof $i){t.setDefaultLanguage(e.languageCode),o.providerId=t.providerId||"",Np(t.getCustomParameters())||(o.customParameters=JSON.stringify(t.getCustomParameters()));for(const[u,f]of Object.entries({}))o[u]=f}if(t instanceof mr){const u=t.getScopes().filter(f=>f!=="");u.length>0&&(o.scopes=u.join(","))}e.tenantId&&(o.tid=e.tenantId);const a=o;for(const u of Object.keys(a))a[u]===void 0&&delete a[u];const c=await e._getAppCheckToken(),l=c?`#${$_}=${encodeURIComponent(c)}`:"";return`${W_(e)}?${dr(a).slice(1)}${l}`}function W_({config:e}){return e.emulator?Fi(e,j_):`https://${e.authDomain}/${H_}`}/**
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
 */const Vs="webStorageSupport";class K_{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=eu,this._completeRedirectFn=g_,this._overrideRedirectResult=d_}async _openPopup(t,n,r,s){var i;Tt((i=this.eventManagers[t._key()])===null||i===void 0?void 0:i.manager,"_initialize() not called before _openPopup()");const o=await Ra(t,n,r,li(),s);return B_(t,o,Wi())}async _openRedirect(t,n,r,s){await this._originValidation(t);const i=await Ra(t,n,r,li(),s);return Jm(i),new Promise(()=>{})}_initialize(t){const n=t._key();if(this.eventManagers[n]){const{manager:s,promise:i}=this.eventManagers[n];return s?Promise.resolve(s):(Tt(i,"If manager is not set, promise should be"),i)}const r=this.initAndGetManager(t);return this.eventManagers[n]={promise:r},r.catch(()=>{delete this.eventManagers[n]}),r}async initAndGetManager(t){const n=await D_(t),r=new __(t);return n.register("authEvent",s=>(j(s==null?void 0:s.authEvent,t,"invalid-auth-event"),{status:r.onEvent(s.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[t._key()]={manager:r},this.iframes[t._key()]=n,r}_isIframeWebStorageSupported(t,n){this.iframes[t._key()].send(Vs,{type:Vs},s=>{var i;const o=(i=s==null?void 0:s[0])===null||i===void 0?void 0:i[Vs];o!==void 0&&n(!!o),je(t,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(t){const n=t._key();return this.originValidationPromises[n]||(this.originValidationPromises[n]=I_(t)),this.originValidationPromises[n]}get _shouldInitProactively(){return Wl()||Fl()||Vi()}}const G_=K_;var Pa="@firebase/auth",Oa="1.7.9";/**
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
 */class z_{constructor(t){this.auth=t,this.internalListeners=new Map}getUid(){var t;return this.assertAuthConfigured(),((t=this.auth.currentUser)===null||t===void 0?void 0:t.uid)||null}async getToken(t){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(t)}:null}addAuthTokenListener(t){if(this.assertAuthConfigured(),this.internalListeners.has(t))return;const n=this.auth.onIdTokenChanged(r=>{t((r==null?void 0:r.stsTokenManager.accessToken)||null)});this.internalListeners.set(t,n),this.updateProactiveRefresh()}removeAuthTokenListener(t){this.assertAuthConfigured();const n=this.internalListeners.get(t);n&&(this.internalListeners.delete(t),n(),this.updateProactiveRefresh())}assertAuthConfigured(){j(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}/**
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
 */function q_(e){switch(e){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function J_(e){nr(new Cn("auth",(t,{options:n})=>{const r=t.getProvider("app").getImmediate(),s=t.getProvider("heartbeat"),i=t.getProvider("app-check-internal"),{apiKey:o,authDomain:a}=r.options;j(o&&!o.includes(":"),"invalid-api-key",{appName:r.name});const c={apiKey:o,authDomain:a,clientPlatform:e,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:Kl(e)},l=new _m(r,s,i,c);return Am(l,n),l},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((t,n,r)=>{t.getProvider("auth-internal").initialize()})),nr(new Cn("auth-internal",t=>{const n=Gt(t.getProvider("auth").getImmediate());return(r=>new z_(r))(n)},"PRIVATE").setInstantiationMode("EXPLICIT")),bn(Pa,Oa,q_(e)),bn(Pa,Oa,"esm2017")}/**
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
 */const Y_=300,X_=El("authIdTokenMaxAge")||Y_;let Na=null;const Q_=e=>async t=>{const n=t&&await t.getIdTokenResult(),r=n&&(new Date().getTime()-Date.parse(n.issuedAtTime))/1e3;if(r&&r>X_)return;const s=n==null?void 0:n.token;Na!==s&&(Na=s,await fetch(e,{method:s?"POST":"DELETE",headers:s?{Authorization:`Bearer ${s}`}:{}}))};function Z_(e=Dg()){const t=Tl(e,"auth");if(t.isInitialized())return t.getImmediate();const n=Tm(e,{popupRedirectResolver:G_,persistence:[s_,Gm,eu]}),r=El("authTokenSyncURL");if(r&&typeof isSecureContext=="boolean"&&isSecureContext){const i=new URL(r,location.origin);if(location.origin===i.origin){const o=Q_(i.toString());jm(n,o,()=>o(n.currentUser)),Hm(n,a=>o(a))}}const s=yp("auth");return s&&Cm(n,`http://${s}`),n}function ev(){var e,t;return(t=(e=document.getElementsByTagName("head"))===null||e===void 0?void 0:e[0])!==null&&t!==void 0?t:document}vm({loadJS(e){return new Promise((t,n)=>{const r=document.createElement("script");r.setAttribute("src",e),r.onload=t,r.onerror=s=>{const i=Ke("internal-error");i.customData=s,n(i)},r.type="text/javascript",r.charset="UTF-8",ev().appendChild(r)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});J_("Browser");const tv={apiKey:"AIzaSyCkSPNYf5UtcFklAyXg5McWj33OovskQjI",authDomain:"meu-portifolio-a9e1a.firebaseapp.com",projectId:"meu-portifolio-a9e1a",storageBucket:"meu-portifolio-a9e1a.firebasestorage.app",messagingSenderId:"232433069725",appId:"1:232433069725:web:0f44003873798611e9ae74",measurementId:"G-8SZ9Z8P3NM"},nv=Al(tv),cu=Z_(nv),rv=[{path:"/login",name:"Login",component:()=>Fe(()=>import("./Login-C0EbQuxP.js"),__vite__mapDeps([0,1])),meta:{public:!0}},{path:"/",component:()=>Fe(()=>import("./AppLayout-DoPsbHrD.js"),__vite__mapDeps([2,1,3,4,5,6,7,8])),meta:{requiresAuth:!0},children:[{path:"",name:"Dashboard",component:()=>Fe(()=>import("./Dashboard-Did4g0Db.js"),__vite__mapDeps([9,1,3,4,5,6,7,8,10]))},{path:"projetos",name:"Projects",component:()=>Fe(()=>import("./Projects-CQupzNT2.js"),__vite__mapDeps([11,3,4,12,10]))},{path:"projetos/:id",name:"ProjectDetail",component:()=>Fe(()=>import("./ProjectDetail-Mu5My18C.js"),__vite__mapDeps([13,3,4,7,10]))},{path:"livros",name:"Books",component:()=>Fe(()=>import("./Books-Ch7B0hMB.js"),__vite__mapDeps([14,5,4,12,10]))},{path:"livros/:id",name:"BookDetail",component:()=>Fe(()=>import("./BookDetail-DuwK6vLC.js"),__vite__mapDeps([15,5,4,10,12]))},{path:"livros/:id/ler",name:"BookReader",component:()=>Fe(()=>import("./BookReader-B4gkrD9r.js"),__vite__mapDeps([16,5,4,17]))},{path:"estudos",name:"Studies",component:()=>Fe(()=>import("./Studies-C7H7Y65n.js"),__vite__mapDeps([18,6,4,12,10]))},{path:"estudos/:id",name:"StudyDetail",component:()=>Fe(()=>import("./StudyDetail-BT4O6KGB.js"),__vite__mapDeps([19,6,4,10]))},{path:"todos",name:"Todos",component:()=>Fe(()=>import("./Todos-DQI_Fnv1.js"),__vite__mapDeps([20,7,4,3]))},{path:"frases",name:"Frases",component:()=>Fe(()=>import("./Frases-BzZy8rk9.js"),__vite__mapDeps([21,8,4]))}]}],lu=fp({history:$h(),routes:rv});let ka=!1,uu;const sv=new Promise(e=>{uu=e});$m(cu,()=>{ka||(ka=!0,uu())});lu.beforeEach(async e=>{await sv;const t=cu.currentUser;if(e.meta.requiresAuth&&!t)return{name:"Login"};if(e.meta.public&&t)return{name:"Dashboard"}});const Gi=Kd(rh);Gi.use(qd());Gi.use(lu);Gi.mount("#app");export{Ce as A,eh as B,$m as C,cu as D,vv as E,rt as F,_v as G,Mt as H,bv as I,yv as J,dv as K,pv as L,gi as M,Sc as N,uv as T,Jc as a,iv as b,Qf as c,lv as d,nd as e,cr as f,gv as g,mv as h,Sf as i,cv as j,av as k,Zf as l,sf as m,ov as n,Gc as o,mi as p,Be as q,Si as r,th as s,Su as t,on as u,fv as v,hv as w,Vn as x,wc as y,Tc as z};
