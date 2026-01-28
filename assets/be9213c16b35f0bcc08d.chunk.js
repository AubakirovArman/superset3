(globalThis.webpackChunksuperset=globalThis.webpackChunksuperset||[]).push([[8853],{7452(e){var t=function(e){"use strict";var t,r=Object.prototype,n=r.hasOwnProperty,l=Object.defineProperty||function(e,t,r){e[t]=r.value},o="function"==typeof Symbol?Symbol:{},i=o.iterator||"@@iterator",a=o.asyncIterator||"@@asyncIterator",c=o.toStringTag||"@@toStringTag";function u(e,t,r){return Object.defineProperty(e,t,{value:r,enumerable:!0,configurable:!0,writable:!0}),e[t]}try{u({},"")}catch(e){u=function(e,t,r){return e[t]=r}}function s(e,r,n,o){var i,a,c,u,s=Object.create((r&&r.prototype instanceof m?r:m).prototype);return l(s,"_invoke",{value:(i=e,a=n,c=new O(o||[]),u=h,function(e,r){if(u===p)throw Error("Generator is already running");if(u===f){if("throw"===e)throw r;return{value:t,done:!0}}for(c.method=e,c.arg=r;;){var n=c.delegate;if(n){var l=function e(r,n){var l=n.method,o=r.iterator[l];if(t===o)return(n.delegate=null,"throw"===l&&r.iterator.return&&(n.method="return",n.arg=t,e(r,n),"throw"===n.method))?g:("return"!==l&&(n.method="throw",n.arg=TypeError("The iterator does not provide a '"+l+"' method")),g);var i=d(o,r.iterator,n.arg);if("throw"===i.type)return n.method="throw",n.arg=i.arg,n.delegate=null,g;var a=i.arg;return a?a.done?(n[r.resultName]=a.value,n.next=r.nextLoc,"return"!==n.method&&(n.method="next",n.arg=t),n.delegate=null,g):a:(n.method="throw",n.arg=TypeError("iterator result is not an object"),n.delegate=null,g)}(n,c);if(l){if(l===g)continue;return l}}if("next"===c.method)c.sent=c._sent=c.arg;else if("throw"===c.method){if(u===h)throw u=f,c.arg;c.dispatchException(c.arg)}else"return"===c.method&&c.abrupt("return",c.arg);u=p;var o=d(i,a,c);if("normal"===o.type){if(u=c.done?f:"suspendedYield",o.arg===g)continue;return{value:o.arg,done:c.done}}"throw"===o.type&&(u=f,c.method="throw",c.arg=o.arg)}})}),s}function d(e,t,r){try{return{type:"normal",arg:e.call(t,r)}}catch(e){return{type:"throw",arg:e}}}e.wrap=s;var h="suspendedStart",p="executing",f="completed",g={};function m(){}function y(){}function v(){}var b={};u(b,i,function(){return this});var w=Object.getPrototypeOf,S=w&&w(w(N([])));S&&S!==r&&n.call(S,i)&&(b=S);var k=v.prototype=m.prototype=Object.create(b);function x(e){["next","throw","return"].forEach(function(t){u(e,t,function(e){return this._invoke(t,e)})})}function C(e,t){var r;l(this,"_invoke",{value:function(l,o){function i(){return new t(function(r,i){!function r(l,o,i,a){var c=d(e[l],e,o);if("throw"===c.type)a(c.arg);else{var u=c.arg,s=u.value;return s&&"object"==typeof s&&n.call(s,"__await")?t.resolve(s.__await).then(function(e){r("next",e,i,a)},function(e){r("throw",e,i,a)}):t.resolve(s).then(function(e){u.value=e,i(u)},function(e){return r("throw",e,i,a)})}}(l,o,r,i)})}return r=r?r.then(i,i):i()}})}function E(e){var t={tryLoc:e[0]};1 in e&&(t.catchLoc=e[1]),2 in e&&(t.finallyLoc=e[2],t.afterLoc=e[3]),this.tryEntries.push(t)}function A(e){var t=e.completion||{};t.type="normal",delete t.arg,e.completion=t}function O(e){this.tryEntries=[{tryLoc:"root"}],e.forEach(E,this),this.reset(!0)}function N(e){if(null!=e){var r=e[i];if(r)return r.call(e);if("function"==typeof e.next)return e;if(!isNaN(e.length)){var l=-1,o=function r(){for(;++l<e.length;)if(n.call(e,l))return r.value=e[l],r.done=!1,r;return r.value=t,r.done=!0,r};return o.next=o}}throw TypeError(typeof e+" is not iterable")}return y.prototype=v,l(k,"constructor",{value:v,configurable:!0}),l(v,"constructor",{value:y,configurable:!0}),y.displayName=u(v,c,"GeneratorFunction"),e.isGeneratorFunction=function(e){var t="function"==typeof e&&e.constructor;return!!t&&(t===y||"GeneratorFunction"===(t.displayName||t.name))},e.mark=function(e){return Object.setPrototypeOf?Object.setPrototypeOf(e,v):(e.__proto__=v,u(e,c,"GeneratorFunction")),e.prototype=Object.create(k),e},e.awrap=function(e){return{__await:e}},x(C.prototype),u(C.prototype,a,function(){return this}),e.AsyncIterator=C,e.async=function(t,r,n,l,o){void 0===o&&(o=Promise);var i=new C(s(t,r,n,l),o);return e.isGeneratorFunction(r)?i:i.next().then(function(e){return e.done?e.value:i.next()})},x(k),u(k,c,"Generator"),u(k,i,function(){return this}),u(k,"toString",function(){return"[object Generator]"}),e.keys=function(e){var t=Object(e),r=[];for(var n in t)r.push(n);return r.reverse(),function e(){for(;r.length;){var n=r.pop();if(n in t)return e.value=n,e.done=!1,e}return e.done=!0,e}},e.values=N,O.prototype={constructor:O,reset:function(e){if(this.prev=0,this.next=0,this.sent=this._sent=t,this.done=!1,this.delegate=null,this.method="next",this.arg=t,this.tryEntries.forEach(A),!e)for(var r in this)"t"===r.charAt(0)&&n.call(this,r)&&!isNaN(+r.slice(1))&&(this[r]=t)},stop:function(){this.done=!0;var e=this.tryEntries[0].completion;if("throw"===e.type)throw e.arg;return this.rval},dispatchException:function(e){if(this.done)throw e;var r=this;function l(n,l){return a.type="throw",a.arg=e,r.next=n,l&&(r.method="next",r.arg=t),!!l}for(var o=this.tryEntries.length-1;o>=0;--o){var i=this.tryEntries[o],a=i.completion;if("root"===i.tryLoc)return l("end");if(i.tryLoc<=this.prev){var c=n.call(i,"catchLoc"),u=n.call(i,"finallyLoc");if(c&&u){if(this.prev<i.catchLoc)return l(i.catchLoc,!0);else if(this.prev<i.finallyLoc)return l(i.finallyLoc)}else if(c){if(this.prev<i.catchLoc)return l(i.catchLoc,!0)}else if(u){if(this.prev<i.finallyLoc)return l(i.finallyLoc)}else throw Error("try statement without catch or finally")}}},abrupt:function(e,t){for(var r=this.tryEntries.length-1;r>=0;--r){var l=this.tryEntries[r];if(l.tryLoc<=this.prev&&n.call(l,"finallyLoc")&&this.prev<l.finallyLoc){var o=l;break}}o&&("break"===e||"continue"===e)&&o.tryLoc<=t&&t<=o.finallyLoc&&(o=null);var i=o?o.completion:{};return(i.type=e,i.arg=t,o)?(this.method="next",this.next=o.finallyLoc,g):this.complete(i)},complete:function(e,t){if("throw"===e.type)throw e.arg;return"break"===e.type||"continue"===e.type?this.next=e.arg:"return"===e.type?(this.rval=this.arg=e.arg,this.method="return",this.next="end"):"normal"===e.type&&t&&(this.next=t),g},finish:function(e){for(var t=this.tryEntries.length-1;t>=0;--t){var r=this.tryEntries[t];if(r.finallyLoc===e)return this.complete(r.completion,r.afterLoc),A(r),g}},catch:function(e){for(var t=this.tryEntries.length-1;t>=0;--t){var r=this.tryEntries[t];if(r.tryLoc===e){var n=r.completion;if("throw"===n.type){var l=n.arg;A(r)}return l}}throw Error("illegal catch attempt")},delegateYield:function(e,r,n){return this.delegate={iterator:N(e),resultName:r,nextLoc:n},"next"===this.method&&(this.arg=t),g}},e}(e.exports);try{regeneratorRuntime=t}catch(e){"object"==typeof globalThis?globalThis.regeneratorRuntime=t:Function("r","regeneratorRuntime = r")(t)}},35697(e,t,r){var n=r(75972).k5;e.exports.X=function(e){return n({tag:"svg",attr:{viewBox:"0 0 320 512"},child:[{tag:"path",attr:{d:"M279 224H41c-21.4 0-32.1-25.9-17-41L143 64c9.4-9.4 24.6-9.4 33.9 0l119 119c15.2 15.1 4.5 41-16.9 41z"}}]})(e)}},51545(e,t,r){"use strict";r.d(t,{Ht:()=>a,cG:()=>o});var n=r(70731),l=r.n(n);let o={CASE_SENSITIVE_EQUAL:7,EQUAL:6,STARTS_WITH:5,WORD_STARTS_WITH:4,CONTAINS:3,ACRONYM:2,MATCHES:1,NO_MATCH:0},i=(e,t)=>String(e.rankedValue).localeCompare(String(t.rankedValue));function a(e,t,r){void 0===r&&(r={});let{keys:n,threshold:l=o.MATCHES,baseSort:a=i,sorter:u=e=>e.sort((e,t)=>(function(e,t,r){let{rank:n,keyIndex:l}=e,{rank:o,keyIndex:i}=t;return n!==o?n>o?-1:1:l===i?r(e,t):l<i?-1:1})(e,t,a))}=r;return u(e.reduce(function(e,i,a){var u,d,h,p;let f=(u=i,d=n,h=t,p=r,d?(function(e,t){let r=[];for(let l=0,o=t.length;l<o;l++){var n;let o=t[l],i="string"==typeof(n=o)?s:{...s,...n},a=function(e,t){let r;if("object"==typeof t&&(t=t.key),"function"==typeof t)r=t(e);else if(null==e)r=null;else if(Object.hasOwnProperty.call(e,t))r=e[t];else{if(t.includes("."))return function(e,t){let r=e.split("."),n=[t];for(let e=0,t=r.length;e<t;e++){let t=r[e],l=[];for(let e=0,r=n.length;e<r;e++){let r=n[e];if(null!=r)if(Object.hasOwnProperty.call(r,t)){let e=r[t];null!=e&&l.push(e)}else"*"===t&&(l=l.concat(r))}n=l}return Array.isArray(n[0])?[].concat(...n):n}(t,e);r=null}return null==r?[]:Array.isArray(r)?r:[String(r)]}(e,o);for(let e=0,t=a.length;e<t;e++)r.push({itemValue:a[e],attributes:i})}return r})(u,d).reduce((e,t,r)=>{let{rank:n,rankedValue:l,keyIndex:i,keyThreshold:a}=e,{itemValue:u,attributes:s}=t,d=c(u,h,p),f=l,{minRanking:g,maxRanking:m,threshold:y}=s;return d<g&&d>=o.MATCHES?d=g:d>m&&(d=m),d>n&&(n=d,i=r,a=y,f=u),{rankedValue:f,rank:n,keyIndex:i,keyThreshold:a}},{rankedValue:u,rank:o.NO_MATCH,keyIndex:-1,keyThreshold:p.threshold}):{rankedValue:u,rank:c(u,h,p),keyIndex:-1,keyThreshold:p.threshold}),{rank:g,keyThreshold:m=l}=f;return g>=m&&e.push({...f,item:i,index:a}),e},[])).map(e=>{let{item:t}=e;return t})}function c(e,t,r){let n;return(e=u(e,r),(t=u(t,r)).length>e.length)?o.NO_MATCH:e===t?o.CASE_SENSITIVE_EQUAL:(e=e.toLowerCase())===(t=t.toLowerCase())?o.EQUAL:e.startsWith(t)?o.STARTS_WITH:e.includes(` ${t}`)?o.WORD_STARTS_WITH:e.includes(t)?o.CONTAINS:1===t.length?o.NO_MATCH:(n="",e.split(" ").forEach(e=>{e.split("-").forEach(e=>{n+=e.substr(0,1)})}),n).includes(t)?o.ACRONYM:function(e,t){var r;let n,l=0,i=0;function a(e,t,r){for(let n=r,o=t.length;n<o;n++)if(t[n]===e)return l+=1,n+1;return -1}let c=a(t[0],e,0);if(c<0)return o.NO_MATCH;i=c;for(let r=1,n=t.length;r<n;r++)if(!((i=a(t[r],e,i))>-1))return o.NO_MATCH;return r=i-c,n=l/t.length,o.MATCHES+1/r*n}(e,t)}function u(e,t){let{keepDiacritics:r}=t;return e=`${e}`,r||(e=l()(e)),e}a.rankings=o;let s={maxRanking:1/0,minRanking:-1/0}},58853(e,t,r){"use strict";let n;r.r(t),r.d(t,{default:()=>eE,sanitizeHeaderId:()=>eb});var l=r(2445),o=r(24002),i=r(69856),a=r(77796),c=r(35697),u=r(46942),s=r.n(u),d=r(42964),h=r(1800),p=r(79843),f=r(46597),g=r(99562),m=r(21346),y=r(13291),v=r(17437),b=r(12491),w=r(22022),S=r(1032),k=r(34813),x=r(26067),C=r(13341),E=r(14103),A=r(39822),O=r(35709),N=r(29248),T=r(62193),$=r.n(T),Y=r(38221),M=r.n(Y),F=r(2404),I=r.n(F),L=r(48259),z=r(87962),H=r(22074),R=r(32885),P=r(51545),D=r(19633);r(7452);let j=new Map;function B({count:e,value:t,onChange:r,onBlur:n,inputRef:o}){return(0,l.FD)(w.Space,{direction:"horizontal",size:4,className:"dt-global-filter",children:["Search",(0,l.Y)(w.Input,{size:"small",ref:o,placeholder:`${e} records...`,value:t,onChange:r,onBlur:n,className:"form-control input-sm"})]})}let U=(0,o.memo)(function({preGlobalFilteredRows:e,filterValue:t="",searchInput:r,setGlobalFilter:n,id:i="",serverPagination:a,rowCount:c}){let u=a?c:e.length,s=(0,o.useRef)(null),[d,h]=function(e,t,r=200){let[n,l]=(0,o.useState)(e),i=(0,o.useRef)(e),a=(0,R.useAsyncDebounce)(t,r);return i.current!==e&&(i.current=e,n!==e&&l(e)),[n,e=>{l(e),a(e)}]}(t,e=>{n(e||void 0)},200);return(0,o.useEffect)(()=>{if(a&&j.get(i)&&document.activeElement!==s.current){var e;null==(e=s.current)||e.focus()}},[d,a]),(0,l.Y)(r||B,{count:u,value:d,inputRef:s,onChange:e=>{let t=e.target;e.preventDefault(),j.set(i,!0),h(t.value)},onBlur:()=>{j.set(i,!1)}})});var _=r(82784);function G({current:e,options:t,onChange:r}){let{Option:n}=w.Select;return(0,l.FD)("span",{className:"dt-select-page-size form-inline",children:[(0,y.t)("Show")," ",(0,l.Y)(w.Select,{value:e,onChange:e=>r(e),size:"small",css:e=>(0,v.AH)`
          width: ${18*e.sizeUnit}px;
        `,children:t.map(e=>{let[t,r]=Array.isArray(e)?e:[e,e],o=0===t?(0,y.t)("all"):t;return(0,l.Y)(n,{value:Number(t),"aria-label":(0,y.t)("Show %s entries",o),children:r},t)})})," ",(0,y.t)("entries")]})}function W(e){return Array.isArray(e)?e[0]:e}let V=(0,o.memo)(function({total:e,options:t,current:r,selectRenderer:n,onChange:o}){let i=t.map(W),a=[...t];void 0===r||r===e&&i.includes(0)||i.includes(r)||(a=[...t]).splice(i.findIndex(e=>e>r),0,(0,_.u)([r])[0]);let c=void 0===r?i[0]:r;return(0,l.Y)(n||G,{current:c,options:a,onChange:o})}),X=(0,o.memo)((0,o.forwardRef)(function({style:e,pageCount:t,currentPage:r=0,maxPageItemCount:n=9,onPageChange:o},i){let a=function(e,t,r){if(r<7)throw Error("Must allow at least 7 page items");if(r%2==0)throw Error("Must allow odd number of page items");if(e<r)return[...Array(e).keys()];let n=Math.max(0,Math.min(e-r,t-Math.floor(r/2))),l=Array(r);for(let e=0;e<r;e+=1)l[e]=e+n;"number"==typeof l[0]&&l[0]>0&&(l[0]=0,l[1]="prev-more");let o=l[l.length-1];return"number"==typeof o&&o<e-1&&(l[l.length-1]=e-1,l[l.length-2]="next-more"),l}(t,r,n);return(0,l.Y)("div",{ref:i,className:"dt-pagination",style:e,children:(0,l.Y)("ul",{className:"pagination pagination-sm",children:a.map(e=>"number"==typeof e?(0,l.Y)("li",{className:r===e?"active":void 0,children:(0,l.Y)("a",{href:`#page-${e}`,role:"button",onClick:t=>{t.preventDefault(),o(e)},children:e+1})},e):(0,l.Y)("li",{className:"dt-pagination-ellipsis",children:(0,l.Y)("span",{children:"…"})},e))})})})),K=e=>e.join(`
`);function Q(e=!1){if("undefined"==typeof document)return 0;if(void 0===n||e){let e=document.createElement("div"),t=document.createElement("div");e.style.cssText=K`
      width: auto;
      height: 100%;
      overflow: scroll;
    `,t.style.cssText=K`
      position: absolute;
      visibility: hidden;
      overflow: hidden;
      width: 100px;
      height: 50px;
    `,t.append(e),document.body.append(t),n=t.clientWidth-e.clientWidth,t.remove()}return n}function Z(){return(Z=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var n in r)Object.prototype.hasOwnProperty.call(r,n)&&(e[n]=r[n])}return e}).apply(this,arguments)}let q=(e,t)=>e+t,J=(e,t)=>({style:Z({},e.props.style,t)}),ee={tableLayout:"fixed"};function et({sticky:e={},width:t,height:r,children:n,setStickyState:i}){let a,c,u,s,d,h,p,f=(0,m.DP)();if(!n||"table"!==n.type)throw Error("<StickyWrap> must have only one <table> element as child");if(o.Children.forEach(n.props.children,e=>{e&&("thead"===e.type?a=e:"tbody"===e.type?c=e:"tfoot"===e.type&&(u=e))}),!a||!c)throw Error("<table> in <StickyWrap> must contain both thead and tbody.");let g=(0,o.useMemo)(()=>o.Children.toArray(null==a?void 0:a.props.children).pop().props.children.length,[a]),y=(0,o.useRef)(null),b=(0,o.useRef)(null),w=(0,o.useRef)(null),S=(0,o.useRef)(null),k=(0,o.useRef)(null),x=Q(),{bodyHeight:C,columnWidths:E,hasVerticalScroll:A}=e,O=!E||e.width!==t||e.height!==r||e.setStickyState!==i;(0,o.useLayoutEffect)(()=>{var e,n;if(!y.current)return;let l=y.current,o=l.clientHeight,a=b.current?b.current.clientHeight:0;if(!o)return;let c=l.parentNode.clientHeight,u=Array.from(null==(n=l.childNodes)?void 0:n[(null==(e=l.childNodes)?void 0:e.length)-1||0].childNodes).map(e=>{var t;return(null==(t=e.getBoundingClientRect())?void 0:t.width)||e.clientWidth}),[s,d]=function({width:e,height:t,innerHeight:r,innerWidth:n,scrollBarSize:l}){let o=r>t;return[o,n>e-(o?l:0)]}({width:t,height:r-o-a,innerHeight:c,innerWidth:u.reduce(q),scrollBarSize:x}),h=Math.min(r,d?c+x:c);i({hasVerticalScroll:s,hasHorizontalScroll:d,setStickyState:i,width:t,height:r,realHeight:h,tableHeight:c,bodyHeight:h-o-a,columnWidths:u})},[t,r,i,x]);let N=(0,v.AH)`
    &::-webkit-scrollbar {
      width: 8px;
      height: 8px;
    }
    &::-webkit-scrollbar-track {
      background: ${f.colorFillQuaternary};
    }
    &::-webkit-scrollbar-thumb {
      background: ${f.colorFillSecondary};
      border-radius: ${f.borderRadiusSM}px;
      &:hover {
        background: ${f.colorFillTertiary};
      }
    }
    &::-webkit-scrollbar-corner {
      background: ${f.colorFillQuaternary};
    }
  `;if(O){let e=(0,o.cloneElement)(a,{ref:y}),t=u&&(0,o.cloneElement)(u,{ref:b});s=(0,l.Y)("div",{style:{height:r,overflow:"auto",visibility:"hidden",scrollbarGutter:"stable"},css:N,role:"presentation",children:(0,o.cloneElement)(n,{role:"presentation"},e,c,t)},"sizer")}let T=null==E?void 0:E.slice(0,g);if(T&&C){let r=(0,l.Y)("colgroup",{children:T.map((e,t)=>(0,l.Y)("col",{width:e},t))}),i=A?t-x:t;d=(0,l.FD)("div",{ref:w,style:{overflow:"hidden",width:i,boxSizing:"border-box"},role:"presentation",children:[(0,o.cloneElement)((0,o.cloneElement)(n,{role:"presentation"}),J(n,ee),r,a),d]},"header"),h=u&&(0,l.FD)("div",{ref:S,style:{overflow:"hidden",width:i,boxSizing:"border-box"},role:"presentation",children:[(0,o.cloneElement)((0,o.cloneElement)(n,{role:"presentation"}),J(n,ee),r,u),h]},"footer"),p=(0,l.Y)("div",{ref:k,style:{height:C,overflow:"auto",scrollbarGutter:A?"stable":void 0,width:t,boxSizing:"border-box"},css:N,onScroll:e.hasHorizontalScroll?e=>{w.current&&(w.current.scrollLeft=e.currentTarget.scrollLeft),S.current&&(S.current.scrollLeft=e.currentTarget.scrollLeft)}:void 0,role:"presentation",children:(0,o.cloneElement)((0,o.cloneElement)(n,{role:"presentation"}),J(n,ee),r,c)},"body")}return(0,l.FD)("div",{style:{width:t,height:e.realHeight||r,overflow:"hidden"},role:"table",children:[d,p,h,s]})}function er(e){let{dispatch:t,state:{sticky:r},data:n,page:i,rows:a,allColumns:c,getTableSize:u=()=>void 0}=e,s=(0,o.useCallback)(e=>{t({type:"setStickyState",size:e})},[t,u,i,a]);Object.assign(e,{setStickyState:s,wrapStickyTable:e=>{var t;let d,{width:h,height:p}=(t=[u],d=(0,o.useRef)(),(0,o.useLayoutEffect)(()=>{d.current=u}),(0,o.useMemo)(()=>{if(d.current)return u()},[d.current,d.current===u,...t||[]])||r),f=(0,o.useMemo)(e,[i,a,c]);return((0,o.useLayoutEffect)(()=>{h&&p||s()},[h,p]),h&&p)?0===n.length?f:(0,l.Y)(et,{width:h,height:p,sticky:r,setStickyState:s,children:f}):null}})}function en(e){e.useInstance.push(er),e.stateReducers.push((e,t,r)=>{if("init"===t.type)return Z({},e,{sticky:Z({},null==r?void 0:r.sticky)});if("setStickyState"===t.type){let{size:n}=t;return n?Z({},e,{sticky:Z({},null==r?void 0:r.sticky,null==e?void 0:e.sticky,t.size)}):Z({},e)}return e})}en.pluginName="useSticky";var el=r(24236);let eo=(0,m.I4)(w.Select)`
  width: 120px;
  margin-right: 8px;
`,ei=function({value:e,onChange:t,searchOptions:r}){var n,o;return(0,l.Y)(eo,{className:"search-select",value:e||(null!=(o=null==r||null==(n=r[0])?void 0:n.value)?o:""),options:r,onChange:t})};function ea(){return(ea=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var n in r)Object.prototype.hasOwnProperty.call(r,n)&&(e[n]=r[n])}return e}).apply(this,arguments)}function ec(e,t){if(null==e)return{};var r,n,l={},o=Object.keys(e);for(n=0;n<o.length;n++)r=o[n],t.indexOf(r)>=0||(l[r]=e[r]);return l}let eu={alphanumeric:(e,t,r)=>{let n=e.values[r],l=t.values[r];return n&&"string"==typeof n?l&&"string"==typeof l?n.localeCompare(l):1:-1}},es=(0,z.v)(function(e){var t,r,{tableClassName:n,columns:i,data:a,serverPaginationData:c,width:u="100%",height:s=300,pageSize:d=0,initialState:h={},pageSizeOptions:p=el.x,maxPageItemCount:f=9,sticky:g,searchInput:m=!0,onServerPaginationChange:y,rowCount:v,selectPageSize:b,noResults:S="No data found",hooks:k,serverPagination:x,wrapperRef:C,onColumnOrderChange:E,renderGroupingHeaders:A,renderTimeComparisonDropdown:O,handleSortByChange:N,sortByFromParent:T=[],manualSearch:$=!1,onSearchChange:Y,initialSearchText:M,searchInputId:F,onSearchColChange:L,searchOptions:z,onFilteredDataChange:j,onFilteredRowsChange:B}=e,_=ec(e,["tableClassName","columns","data","serverPaginationData","width","height","pageSize","initialState","pageSizeOptions","maxPageItemCount","sticky","searchInput","onServerPaginationChange","rowCount","selectPageSize","noResults","hooks","serverPagination","wrapperRef","onColumnOrderChange","renderGroupingHeaders","renderTimeComparisonDropdown","handleSortByChange","sortByFromParent","manualSearch","onSearchChange","initialSearchText","searchInputId","onSearchColChange","searchOptions","onFilteredDataChange","onFilteredRowsChange"]);let G=[R.useGlobalFilter,R.useSortBy,R.usePagination,R.useColumnOrder,g?en:[],k||[]].flat(),W=Object.keys((null==a?void 0:a[0])||{}),K=(0,H.Z)(W),Q=x?v:a.length,Z=(0,o.useRef)([]),q=(0,o.useRef)([d,Q]),J=d>0&&Q>0,ee=J||!!m||O,et=ea({},h,{sortBy:x?T:Z.current,pageSize:d>0?d:Q||10}),er=(0,o.useRef)(null),eo=(0,o.useRef)(null),es=(0,o.useRef)(null),ed=C||er,eh=JSON.stringify(c),ep=(0,o.useCallback)(()=>{if(ed.current){var e,t;return{width:Number(u)||ed.current.clientWidth,height:(Number(s)||ed.current.clientHeight)-((null==(e=eo.current)?void 0:e.clientHeight)||0)-((null==(t=es.current)?void 0:t.clientHeight)||0)}}},[s,u,ed,J,ee,es,Q,eh]),ef=(0,o.useCallback)((e,t,r)=>(0,P.Ht)(e,r,{keys:[...t,e=>t.map(t=>e.values[t]).join(" ")],threshold:P.cG.ACRONYM}),[]),{rows:eg,getTableProps:em,getTableBodyProps:ey,prepareRow:ev,headerGroups:eb,footerGroups:ew,page:eS,pageCount:ek,gotoPage:ex,preGlobalFilteredRows:eC,setGlobalFilter:eE,setPageSize:eA,wrapStickyTable:eO,setColumnOrder:eN,allColumns:eT,state:{pageIndex:e$,pageSize:eY,globalFilter:eM,sticky:eF={},sortBy:eI}}=(0,R.useTable)(ea({columns:i,data:a,initialState:et,getTableSize:ep,globalFilter:ef,sortTypes:eu,autoResetSortBy:!I()(W,K),manualSortBy:!!x},_),...G),eL=(0,o.useMemo)(()=>eg.map((e,t)=>{var r;return null!=(r=e.id)?r:t}).sort().join("|"),[eg]),ez=(0,o.useRef)(eg);ez.current=eg,(0,o.useEffect)(()=>{if(!j)return;let e="string"==typeof eM?eM:void 0;j(ez.current,e)},[eM,j,eL]);let eH=(0,o.useCallback)(e=>{$&&Y?Y(e):eE(e)},[$,Y,eE]);(0,o.useEffect)(()=>{let e=(null==c?void 0:c.sortBy)||[];if(x&&!I()(eI,e))if(Array.isArray(eI)&&eI.length>0){let[e]=eI,t=i.find(t=>(null==t?void 0:t.id)===(null==e?void 0:e.id));t&&"columnKey"in t&&N([ea({},e,{key:t.columnKey})])}else N([])},[eI]);let eR=e=>{x&&y(0,e),(e||0!==Q)&&eA(0===e?Q:e)},eP="function"==typeof S?S(eM):S,eD=()=>(0,l.Y)("div",{className:"dt-no-results",children:eP});if(!i||0===i.length)return eO?eO(eD):eD();let ej=i.some(e=>!!e.Footer),eB=-1,eU=e=>{let t=e.target;eB=eT.findIndex(e=>e.id===t.dataset.columnName),e.dataTransfer.setData("text/plain",`${eB}`)},e_=e=>{let t=e.target,r=eT.findIndex(e=>e.id===t.dataset.columnName);if(-1!==r){let e=eT.map(e=>e.id),t=e.splice(eB,1);e.splice(r,0,t[0]),eN(e),null==E||E()}e.preventDefault()},eG=()=>(0,l.FD)("table",ea({},em({className:n}),{children:[(0,l.FD)("thead",{children:[A?A():null,eb.map(e=>{let t=e.getHeaderGroupProps(),{key:r}=t,n=ec(t,["key"]);return(0,l.Y)("tr",ea({},n,{children:e.headers.map(e=>e.render("Header",ea({key:e.id},e.getSortByToggleProps(),{onDragStart:eU,onDrop:e_})))}),r||e.id)})]}),(0,l.Y)("tbody",ea({},ey(),{children:eS&&eS.length>0?eS.map(e=>{ev(e);let t=e.getRowProps(),{key:r}=t,n=ec(t,["key"]);return(0,l.Y)("tr",ea({},n,{role:"row",children:e.cells.map(e=>e.render("Cell",{key:e.column.id}))}),r||e.id)}):(0,l.Y)("tr",{children:(0,l.Y)("td",{className:"dt-no-results",colSpan:i.length,children:eP})})})),ej&&(0,l.Y)("tfoot",{children:ew.map(e=>{let t=e.getHeaderGroupProps(),{key:r}=t,n=ec(t,["key"]);return(0,l.Y)("tr",ea({},n,{role:"row",children:e.headers.map(e=>e.render("Footer",{key:e.id}))}),r||e.id)})})]}));(q.current[0]!==d||0===d&&q.current[1]!==Q)&&(q.current=[d,Q],eR(d));let eW=eF.height?{}:{visibility:"hidden"},eV=ek,eX=eY,eK=e$,eQ=ex;if(x){let e=null!=(t=null==c?void 0:c.pageSize)?t:d;Number.isFinite(eV=Math.ceil(v/e))||(eV=0),eX=e,-1===p.findIndex(([e])=>e>=eX)&&(eX=0),eK=null!=(r=null==c?void 0:c.currentPage)?r:0,eQ=t=>y(t,e)}let eZ=(0,o.useRef)(!0);(0,o.useEffect)(()=>(eZ.current=!0,()=>{eZ.current=!1}),[]);let eq=(0,o.useRef)(null),eJ=(0,o.useRef)("");function e0(e){let t=e.original;if(t){var r,n,l;let e=null!=(l=null!=(n=null!=(r=t.id)?r:t.ID)?n:t.key)?l:t.uuid;if(null!=e)return String(e)}let o=e.values;return Object.keys(o).sort().map(e=>{var t;return String(null!=(t=o[e])?t:"")}).join("|")}return(0,o.useEffect)(()=>{var e,t;let r,n,l,o,i;if(x||"function"!=typeof B)return;let a=(n=(r=eg.map(e0)).length,l=null!=(e=r[0])?e:"",o=null!=(t=r[n-1])?t:"",i=function(e){let t=0;for(let r=0;r<e.length;r+=1)t=31*t+e.charCodeAt(r)|0;return String(t)}(r.join("\x01")),`${n}|${l}|${o}|${i}`);return a!==eJ.current&&(eJ.current=a,null!=eq.current&&cancelAnimationFrame(eq.current),eq.current=requestAnimationFrame(()=>{eZ.current&&B(eg.map(e=>e.original))})),()=>{null!=eq.current&&(cancelAnimationFrame(eq.current),eq.current=null)}},[eg,x,B]),(0,l.FD)("div",{ref:ed,style:{width:u,height:s},children:[ee?(0,l.Y)("div",{ref:eo,className:"form-inline dt-controls",children:(0,l.FD)(D.s,{wrap:!0,className:"row",align:"center",justify:"space-between",gap:"middle",children:[J?(0,l.Y)(V,{total:Q,current:eX,options:p,selectRenderer:"boolean"==typeof b?void 0:b,onChange:eR}):null,(0,l.FD)(D.s,{wrap:!0,align:"center",gap:"middle",children:[x&&(0,l.FD)(w.Space,{size:"small",className:"search-select-container",children:[(0,l.Y)("span",{className:"search-by-label",children:"Search by:"}),(0,l.Y)(ei,{searchOptions:z,value:(null==c?void 0:c.searchColumn)||"",onChange:L})]}),m&&(0,l.Y)(U,{searchInput:"boolean"==typeof m?void 0:m,preGlobalFilteredRows:eC,setGlobalFilter:$?eH:eE,filterValue:$?M:eM,id:F,serverPagination:!!x,rowCount:v}),O?O():null]})]})}):null,eO?eO(eG):eG(),J&&eV>1?(0,l.Y)(X,{ref:es,style:eW,maxPageItemCount:f,pageCount:eV,currentPage:eK,onPageChange:eQ}):null]})}),ed=m.I4.div`
  ${({theme:e})=>(0,v.AH)`
    /* Base table styles */
    table {
      width: 100%;
      min-width: auto;
      max-width: none;
      margin: 0;
      border-collapse: collapse;
    }

    /* Cell styling */
    th,
    td {
      min-width: 4.3em;
      padding: 0.75rem;
      vertical-align: top;
    }

    /* Header styling */
    thead > tr > th {
      padding-right: 0;
      position: relative;
      background-color: ${e.colorBgBase};
      text-align: left;
      border-bottom: 2px solid ${e.colorSplit};
      color: ${e.colorText};
      vertical-align: bottom;
    }

    /* Icons in header */
    th svg {
      margin: 1px ${e.sizeUnit/2}px;
      fill-opacity: 0.2;
    }

    th.is-sorted svg {
      color: ${e.colorText};
      fill-opacity: 1;
    }

    /* Table body styling */
    .table > tbody > tr:first-of-type > td,
    .table > tbody > tr:first-of-type > th {
      border-top: 0;
    }

    .table > tbody tr td {
      font-feature-settings: 'tnum' 1;
      border-top: 1px solid ${e.colorSplit};
    }

    /* Bootstrap-like condensed table styles */
    table.table-condensed,
    table.table-sm {
      font-size: ${e.fontSizeSM}px;
    }

    table.table-condensed th,
    table.table-condensed td,
    table.table-sm th,
    table.table-sm td {
      padding: 0.3rem;
    }

    /* Bootstrap-like bordered table styles */
    table.table-bordered {
      border: 1px solid ${e.colorSplit};
    }

    table.table-bordered th,
    table.table-bordered td {
      border: 1px solid ${e.colorSplit};
    }

    /* Bootstrap-like striped table styles */
    table.table-striped tbody tr:nth-of-type(odd) {
      background-color: ${e.colorBgLayout};
    }

    /* Controls and metrics */
    .dt-controls {
      padding-bottom: 0.65em;
    }

    .dt-metric {
      text-align: right;
    }

    .dt-totals {
      font-weight: ${e.fontWeightStrong};
    }

    .dt-is-null {
      color: ${e.colorTextTertiary};
    }

    td.dt-is-filter {
      cursor: pointer;
    }

    td.dt-is-filter:hover {
      background-color: ${e.colorFillContentHover};
    }

    td.dt-is-active-filter,
    td.dt-is-active-filter:hover {
      background-color: ${e.colorFillContentHover};
    }

    .dt-global-filter {
      float: right;
    }

    /* Cell truncation */
    .dt-truncate-cell {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .dt-truncate-cell:hover {
      overflow: visible;
      white-space: normal;
      height: auto;
    }

    /* Pagination styling */
    .dt-pagination {
      text-align: right;
      /* use padding instead of margin so clientHeight can capture it */
      padding: ${e.paddingXXS}px 0px;
    }

    .dt-pagination .pagination > li {
      display: inline;
      margin: 0 ${e.marginXXS}px;
    }

    .dt-pagination .pagination > li > a,
    .dt-pagination .pagination > li > span {
      background-color: ${e.colorBgBase};
      color: ${e.colorText};
      border-color: ${e.colorBorderSecondary};
      padding: ${e.paddingXXS}px ${e.paddingXS}px;
      border-radius: ${e.borderRadius}px;
    }

    .dt-pagination .pagination > li.active > a,
    .dt-pagination .pagination > li.active > span,
    .dt-pagination .pagination > li.active > a:focus,
    .dt-pagination .pagination > li.active > a:hover,
    .dt-pagination .pagination > li.active > span:focus,
    .dt-pagination .pagination > li.active > span:hover {
      background-color: ${e.colorPrimary};
      color: ${e.colorBgContainer};
      border-color: ${e.colorBorderSecondary};
    }

    .pagination > li > span.dt-pagination-ellipsis:focus,
    .pagination > li > span.dt-pagination-ellipsis:hover {
      background: ${e.colorBgLayout};
      border-color: ${e.colorBorderSecondary};
    }

    .dt-no-results {
      text-align: center;
      padding: 1em 0.6em;
    }

    .right-border-only {
      border-right: 2px solid ${e.colorSplit};
    }

    table .right-border-only:last-child {
      border-right: none;
    }
  `}
`;var eh=r(59927),ep=r(6603),ef=r(66794);function eg(e,t){var r;let{dataType:n,formatter:l,config:o={}}=e,i=n===b.GenericDataType.Numeric,a=void 0===o.d3SmallNumberFormat?l:o.currencyFormat?new eh.A({d3Format:o.d3SmallNumberFormat,currency:o.currencyFormat}):(0,ep.gV)(o.d3SmallNumberFormat);return r=i&&"number"==typeof t&&1>Math.abs(t)?a:l,void 0===t?[!1,""]:null===t||t instanceof ef.A&&null===t.input?[!1,"N/A"]:r?[!1,r(t)]:"string"==typeof t?(0,f.fE)(t)?[!0,(0,f.pn)(t)]:[!1,t]:[!1,t.toString()]}var em=r(51293);function ey(){return(ey=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var n in r)Object.prototype.hasOwnProperty.call(r,n)&&(e[n]=r[n])}return e}).apply(this,arguments)}let ev={enter:"Enter",spacebar:"Spacebar",space:" "};function eb(e){return e.replace(/%/g,"percent").replace(/#/g,"hash").replace(/△/g,"delta").replace(/\s+/g,"_").replace(/[^a-zA-Z0-9_-]/g,"_").replace(/_+/g,"_").replace(/^_+|_+$/g,"")}function ew({column:e}){let{isSorted:t,isSortedDesc:r}=e,n=(0,l.Y)(i.M,{});return t&&(n=r?(0,l.Y)(a.G,{}):(0,l.Y)(c.X,{})),n}let eS=m.I4.label`
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
`;function ek({count:e,value:t,onChange:r,onBlur:n,inputRef:o}){return(0,l.FD)(w.Space,{direction:"horizontal",size:4,className:"dt-global-filter",children:[(0,y.t)("Search"),(0,l.Y)(w.Input,{"aria-label":(0,y.t)("Search %s records",e),placeholder:(0,y.tn)("%s record","%s records...",e,e),value:t,onChange:r,onBlur:n,ref:o})]})}function ex({options:e,current:t,onChange:r}){let{Option:n}=w.Select;return(0,l.FD)("span",{className:"dt-select-page-size",children:[(0,l.Y)(eS,{htmlFor:"pageSizeSelect",children:(0,y.t)("Select page size")}),(0,y.t)("Show")," ",(0,l.Y)(w.Select,{id:"pageSizeSelect",value:t,onChange:e=>r(e),size:"small",css:e=>(0,v.AH)`
          width: ${18*e.sizeUnit}px;
        `,"aria-label":(0,y.t)("Show entries per page"),children:e.map(e=>{let[t,r]=Array.isArray(e)?e:[e,e];return(0,l.Y)(n,{value:Number(t),children:r},t)})})," ",(0,y.t)("entries per page")]})}let eC=e=>e?(0,y.t)("No matching records found"):(0,y.t)("No records found");function eE(e){let{timeGrain:t,height:r,width:n,data:i,totals:a,isRawRecords:c,rowCount:u=0,columns:w,alignPositiveNegative:T=!1,colorPositiveNegative:Y=!1,includeSearch:F=!1,pageSize:z=0,serverPagination:H=!1,serverPaginationData:R,setDataMask:P,showCellBars:D=!0,sortDesc:j=!1,filters:B,sticky:U=!0,columnColorFormatters:_,allowRearrangeColumns:G=!1,allowRenderHtml:W=!0,onContextMenu:V,emitCrossFilters:X,isUsingTimeComparison:K,basicColorFormatters:Z,basicColorColumnFormatters:q,hasServerPageLengthChanged:J,serverPageLength:ee,slice_id:et}=e,er=(0,o.useMemo)(()=>[{key:"all",label:(0,y.t)("Display all")},{key:"#",label:"#"},{key:"△",label:"△"},{key:"%",label:"%"}],[]),en=(0,o.useCallback)(e=>(0,d.PT)(t)(e),[t]),[eo,ei]=(0,o.useState)({width:0,height:0}),[ea,ec]=(0,o.useState)(!1),[eu,eh]=(0,o.useState)(!1),[ep,eS]=(0,o.useState)([er[0].key]),[eE,eA]=(0,o.useState)([]),[eO,eN]=(0,o.useState)(a),eT=(0,m.DP)();(0,o.useEffect)(()=>{eN(a)},[a]);let e$=(0,o.useMemo)(()=>(H?el.D:el.x).filter(([e])=>H?e<=u:e<=2*i.length),[i.length,u,H]),eY=(0,o.useCallback)(function(e,t){let r=null==i?void 0:i.map(t=>null==t?void 0:t[e]).filter(e=>"number"==typeof e);return r.length>0?t?[0,function(e,t){let r;for(let t of e)null!=t&&(r<t||void 0===r&&t>=t)&&(r=t);return r}(r.map(Math.abs))]:function(e,t){let r,n;for(let t of e)null!=t&&(void 0===r?t>=t&&(r=n=t):(r>t&&(r=t),n<t&&(n=t)));return[r,n]}(r):null},[i]),eM=(0,o.useCallback)(function(e,t){var r;return!!B&&(null==(r=B[e])?void 0:r.includes(t))},[B]),eF=(0,o.useCallback)((e,r)=>{let n=ey({},B);Array.isArray((n=B&&eM(e,r)?{}:{[e]:[r]})[e])&&0===n[e].length&&delete n[e];let l=Object.keys(n),o=Object.values(n),i=[];return l.forEach(e=>{let t=e===h.Tf,r=(0,p.A)(null==n?void 0:n[e]);if(r.length){let e=r.map(e=>t?en(e):e);i.push(`${e.join(", ")}`)}}),{dataMask:{extraFormData:{filters:0===l.length?[]:l.map(e=>{let r=(0,p.A)(null==n?void 0:n[e]);return r.length?{col:e,op:"IN",val:r.map(e=>e instanceof Date?e.getTime():e),grain:e===h.Tf?t:void 0}:{col:e,op:"IS NULL"}})},filterState:{label:i.join(", "),value:o.length?o:null,filters:n&&Object.keys(n).length?n:null}},isCurrentValueSelected:eM(e,r)}},[B,eM,en,t]),eI=(0,o.useCallback)(function(e,t){X&&P(eF(e,t).dataMask)},[X,eF,P]),eL=(0,o.useCallback)(e=>{let{isNumeric:t,config:r={}}=e;return{textAlign:r.horizontalAlign||(t&&!K?"right":"left")}},[K]),ez=(0,o.useMemo)(()=>[(0,y.t)("Main"),"#","△","%"],[]),eH=(0,o.useMemo)(()=>{if(!K)return w;let e=er[0].key,t=ez[0],r=ep.includes(e);return w.filter(({label:e,key:n})=>{let l=n.substring(e.length),o=eE.includes(l);return e===t||!o&&(!ez.includes(e)||r||ep.includes(e))})},[w,er,ez,K,eE,ep]),eR=(0,o.useMemo)(()=>{if(V&&!c)return(e,t,r,n)=>{let l=[];eH.forEach(t=>{if(!t.isMetric){let r=e[t.key];r=(0,f.y4)(r),l.push({col:t.key,op:"==",val:r,formattedVal:eg(t,r)[1]})}}),V(r,n,{drillToDetail:l,crossFilter:t.isMetric?void 0:eF(t.key,t.value),drillBy:t.isMetric?void 0:{filters:[{col:t.key,op:"==",val:(0,f.y4)(t.value)}],groupbyFieldName:"groupby"}})}},[V,c,eH,eF]),eP=(0,o.useCallback)((e,t)=>{let r={};return t&&e.forEach((e,t)=>{if(ez.includes(e.label)){let n=e.key.substring(e.label.length);r[n]?r[n].push(t):r[n]=[t]}}),r},[ez]),eD=(0,o.useMemo)(()=>eP(eH,K),[eH,eP,K]),ej=(0,o.useCallback)((e,t)=>{var r;let{key:n,label:o,dataType:i,isMetric:a,isPercentMetric:u,config:d={}}=e,h=d.customColumnName||o,p=h;["#","△","%",(0,y.t)("Main")].includes(e.label)&&(e.label===(0,y.t)("Main")?p=d.customColumnName||e.originalLabel||"":d.customColumnName?p=!1!==d.displayTypeIcon?`${e.label} ${d.customColumnName}`:d.customColumnName:!1===d.displayTypeIcon&&(p=""));let f=Number.isNaN(Number(d.columnWidth))?d.columnWidth:Number(d.columnWidth),w=eL(e),S=void 0===d.alignPositiveNegative?T:d.alignPositiveNegative,x=void 0===d.colorPositiveNegative?Y:d.colorPositiveNegative,{truncateLongCells:C}=d,E=Array.isArray(_)&&_.length>0,A=K&&Array.isArray(Z)&&Z.length>0,O=!A&&!E&&(void 0===d.showCellBars?D:d.showCellBars)&&(a||c||u)&&eY(n,S),$="";if(X&&!a&&($+=" dt-is-filter"),a||u){if(ez.includes(h)){let e=eD[n.substring(h.length)]||[];t===e[e.length-1]&&($+=" right-border-only")}}else $+=" right-border-only";let M=eb(null!=(r=e.originalLabel)?r:e.key);return{id:String(t),columnKey:n,accessor:e=>e[n],Cell:({value:t,row:r})=>{var o,i,c,u,d,h;let p,y,[b,k]=eg(e,t),N=b&&W?{__html:k}:void 0,T="",Y=e.key.substring(e.label.length).trim();if(!E&&A&&(p=null==(i=Z[r.index][Y])?void 0:i.backgroundColor,T=e.label===ez[0]?null==(c=Z[r.index][Y])?void 0:c.mainArrow:""),E){let n=(e,t)=>{let r=e.getColorFromValue(t);r&&(e.toTextColor?y=r.slice(0,-2):p=r)};_.filter(t=>t.column===e.key).forEach(e=>n(e,t)),_.filter(e=>e.toAllRow).forEach(e=>n(e,r.original[e.column]))}q&&(null==q?void 0:q.length)>0&&(p=(null==(u=q[r.index][e.key])?void 0:u.backgroundColor)||p,T=e.label===ez[0]?null==(d=q[r.index][e.key])?void 0:d.mainArrow:"");let F=m.I4.td`
            color: ${y?`${y}FF`:eT.colorText};
            text-align: ${w.textAlign};
            white-space: ${t instanceof Date?"nowrap":void 0};
            position: relative;
            background: ${p||void 0};
            padding-left: ${e.isChildColumn?`${5*eT.sizeUnit}px`:`${eT.sizeUnit}px`};
          `,I=(0,v.AH)`
            position: absolute;
            height: 100%;
            display: block;
            top: 0;
            ${O&&"number"==typeof t&&`
                width: ${function({value:e,valueRange:t,alignPositiveNegative:r}){let[n,l]=t;return r?Math.abs(Math.round(e/l*100)):Math.round(Math.abs(e)/(Math.abs(Math.max(l,0))+Math.abs(Math.min(n,0)))*100)}({value:t,valueRange:O,alignPositiveNegative:S})}%;
                left: ${function({value:e,valueRange:t,alignPositiveNegative:r}){if(r)return 0;let[n,l]=t,o=Math.abs(Math.min(n,0));return Math.round(Math.min(o+e,o)/(Math.abs(Math.max(l,0))+o)*100)}({value:t,valueRange:O,alignPositiveNegative:S})}%;
                background-color: ${function({value:e,colorPositiveNegative:t=!1,theme:r}){return t?e<0?`${r.colorError}50`:`${r.colorSuccess}50`:`${r.colorFill}`}({value:t,colorPositiveNegative:x,theme:eT})};
              `}
          `,z=(0,v.AH)`
            color: ${Z&&(null==(o=Z[r.index][Y])?void 0:o.arrowColor)===L.m.Green?eT.colorSuccess:eT.colorError};
            margin-right: ${eT.sizeUnit}px;
          `;q&&(null==q?void 0:q.length)>0&&(z=(0,v.AH)`
              color: ${(null==(h=q[r.index][e.key])?void 0:h.arrowColor)===L.m.Green?eT.colorSuccess:eT.colorError};
              margin-right: ${eT.sizeUnit}px;
            `);let H={"aria-labelledby":`header-${M}`,role:"cell",title:"number"==typeof t?String(t):void 0,onClick:!X||O||a?void 0:()=>{(0,g.j)()||eI(n,t)},onContextMenu:e=>{eR&&(e.preventDefault(),e.stopPropagation(),eR(r.original,{key:n,value:t,isMetric:a},e.nativeEvent.clientX,e.nativeEvent.clientY))},className:[$,null==t||t instanceof ef.A&&null==t.input?"dt-is-null":"",eM(n,t)?" dt-is-active-filter":""].join(" "),tabIndex:0};return N?C?(0,l.Y)(F,ey({},H,{children:(0,l.Y)("div",{className:"dt-truncate-cell",style:f?{width:f}:void 0,dangerouslySetInnerHTML:N})})):(0,l.Y)(F,ey({},H,{dangerouslySetInnerHTML:N})):(0,l.FD)(F,ey({},H,{children:[O&&(0,l.Y)("div",{className:s()("cell-bar","number"==typeof t&&t<0?"negative":"positive"),css:I,role:"presentation"}),C?(0,l.FD)("div",{className:"dt-truncate-cell",style:f?{width:f}:void 0,children:[T&&(0,l.Y)("span",{css:z,children:T}),k]}):(0,l.FD)(l.FK,{children:[T&&(0,l.Y)("span",{css:z,children:T}),k]})]}))},Header:({column:e,onClick:t,style:r,onDragStart:n,onDrop:o})=>(0,l.FD)("th",ey({id:`header-${M}`,title:(0,y.t)("Shift + Click to sort by multiple columns"),className:[$,e.isSorted?"is-sorted":""].join(" "),style:ey({},w,r),onKeyDown:t=>{Object.values(ev).includes(t.key)&&e.toggleSortBy()},role:"columnheader button",onClick:t,"data-column-name":e.id},G&&{draggable:"true",onDragStart:n,onDragOver:e=>e.preventDefault(),onDragEnter:e=>e.preventDefault(),onDrop:o},{tabIndex:0,children:[d.columnWidth?(0,l.Y)("div",{style:{width:f,height:.01}}):null,(0,l.FD)("div",{"data-column-name":e.id,css:{display:"inline-flex",alignItems:"flex-end"},children:[(0,l.Y)("span",{"data-column-name":e.id,children:p}),(0,l.Y)(ew,{column:e})]})]})),Footer:eO?0===t?(0,l.Y)("th",{children:(0,l.FD)("div",{css:(0,v.AH)`
                  display: flex;
                  align-items: center;
                  & svg {
                    margin-left: ${eT.sizeUnit}px;
                    color: ${eT.colorBorder} !important;
                  }
                `,children:[(0,y.t)("Summary"),(0,l.Y)(k.m,{overlay:(0,y.t)("Show total aggregations of selected metrics. Note that row limit does not apply to the result."),children:(0,l.Y)(N.A,{})})]})},`footer-summary-${t}`):(0,l.Y)("td",{style:w,children:(0,l.Y)("strong",{children:eg(e,eO[n])[1]})},`footer-total-${t}`):void 0,sortDescFirst:j,sortType:i===b.GenericDataType.Temporal?"datetime":i===b.GenericDataType.String?"alphanumeric":"basic"}},[eL,T,Y,_,K,Z,D,c,eY,X,ez,eO,eT,j,eD,W,q,eM,eI,eR,G]),eB=(0,o.useMemo)(()=>eH.filter(e=>{var t;return(null==(t=e.config)?void 0:t.visible)!==!1}),[eH]),eU=(0,o.useMemo)(()=>eB.map(ej),[eB,ej]),[e_,eG]=(0,o.useState)([]),eW=(0,o.useCallback)((e,t)=>{if(!a||H)return;if(!(null==t?void 0:t.trim()))return void eN(a);let r=ey({},a);eH.forEach(t=>{if(t.isMetric||t.isPercentMetric){let n=e.reduce((e,r)=>{var n;let l=null==(n=r.original)?void 0:n[t.key],o=Number(String(null!=l?l:"").replace(/,/g,""));return Number.isFinite(o)?e+o:e},0);r[t.key]=n}}),eN(r)},[eH,H,a]);(0,o.useEffect)(()=>{let e=eU.filter(e=>(null==e?void 0:e.sortType)==="alphanumeric").map(e=>({value:e.columnKey,label:e.columnKey}));I()(e,e_)||eG(e||[])},[eU,e_]);let eV=(0,o.useCallback)((e,t)=>{let r=ey({},R,{currentPage:e,pageSize:t});(0,em.F)(P,r)},[R,P]);(0,o.useEffect)(()=>{if(J){let e=ey({},R,{currentPage:0,pageSize:ee});(0,em.F)(P,e)}},[J,ee,R,P]);let eX=(0,o.useCallback)(({width:e,height:t})=>{ei({width:e,height:t})},[]);(0,o.useLayoutEffect)(()=>{let e=Q(),{width:t,height:l}=eo;n-t>e||r-l>e?eX({width:n-e,height:r-e}):(t-n>e||l-r>e)&&eX({width:n,height:r})},[n,r,eX,eo]);let{width:eK,height:eQ}=eo,eZ=(0,o.useCallback)(e=>{if(!H)return;let t=ey({},R,{sortBy:e});(0,em.F)(P,t)},[H,R,P]),eq=M()(e=>{var t;let r=ey({},R,{searchColumn:(null==R?void 0:R.searchColumn)||(null==(t=e_[0])?void 0:t.value),searchText:e,currentPage:0});(0,em.F)(P,r)},800),[eJ,e0]=(0,o.useState)([]),e1=(0,o.useMemo)(()=>eB.map(e=>{var t;return{key:e.key,label:(null==(t=e.config)?void 0:t.customColumnName)||e.originalLabel||e.key}}),[eB]),e2=(0,o.useRef)(null);return(0,o.useEffect)(()=>{if(H)return;let e=e2.current,t=!e||!I()(e.rows,eJ),r=!e||!I()(e.columns,e1);(t||r)&&(e2.current={rows:eJ,columns:e1},(0,em.F)(P,ey({},R,{clientView:{rows:eJ,columns:e1,count:eJ.length}})))},[eJ,e1,H,P,R]),(0,l.Y)(ed,{children:(0,l.Y)(es,{columns:eU,data:i,rowCount:u,tableClassName:"table table-striped table-condensed",pageSize:z,serverPaginationData:R,pageSizeOptions:e$,width:eK,height:eQ,serverPagination:H,onServerPaginationChange:eV,onColumnOrderChange:()=>ec(!ea),initialSearchText:(null==R?void 0:R.searchText)||"",sortByFromParent:(null==R?void 0:R.sortBy)||[],searchInputId:`${et}-search`,maxPageItemCount:n>340?9:7,noResults:eC,searchInput:F&&ek,selectPageSize:null!==z&&ex,sticky:U,renderGroupingHeaders:$()(eD)?void 0:()=>{let e=[],t=0;return Object.entries(eD||{}).forEach(([r,n])=>{var o;let i=n[0],a=n.length,c=eH[i],u=c&&(null==(o=w.find(e=>e.key===c.key))?void 0:o.originalLabel)||r;for(let r=t;r<i;r+=1)e.push((0,l.Y)("th",{style:{borderBottom:0},"aria-label":`Header-${r}`},`placeholder-${r}`));e.push((0,l.FD)("th",{colSpan:a,style:{borderBottom:0},children:[u,(0,l.Y)("span",{css:(0,v.AH)`
              float: right;
              & svg {
                color: ${eT.colorIcon} !important;
              }
            `,children:eE.includes(r)?(0,l.Y)(A.A,{onClick:()=>eA(eE.filter(e=>e!==r))}):(0,l.Y)(O.A,{onClick:()=>eA([...eE,r])})})]},`header-${r}`)),t=i+a}),(0,l.Y)("tr",{css:(0,v.AH)`
          th {
            border-right: 1px solid ${eT.colorSplit};
          }
          th:first-child {
            border-left: none;
          }
          th:last-child {
            border-right: none;
          }
        `,children:e})},renderTimeComparisonDropdown:K?()=>{let e=er[0].key;return(0,l.Y)(S.ms,{placement:"bottomRight",open:eu,onOpenChange:e=>{eh(e)},menu:{multiple:!0,onClick:t=>{let{key:r}=t;r===e?eS([e]):ep.includes(e)?eS([r]):eS(ep.includes(r)?ep.filter(e=>e!==r):[...ep,r])},onBlur:()=>{3===ep.length&&eS([er[0].key])},selectedKeys:ep,items:[{key:"all",label:(0,l.Y)("div",{css:(0,v.AH)`
                    max-width: 242px;
                    padding: 0 ${2*eT.sizeUnit}px;
                    color: ${eT.colorText};
                    font-size: ${eT.fontSizeSM}px;
                  `,children:(0,y.t)("Select columns that will be displayed in the table. You can multiselect columns.")}),type:"group",children:er.map(e=>({key:e.key,label:(0,l.FD)(l.FK,{children:[(0,l.Y)("span",{css:(0,v.AH)`
                          color: ${eT.colorText};
                        `,children:e.label}),(0,l.Y)("span",{css:(0,v.AH)`
                          float: right;
                          font-size: ${eT.fontSizeSM}px;
                        `,children:ep.includes(e.key)&&(0,l.Y)(x.A,{})})]})}))}]},trigger:["click"],children:(0,l.FD)("span",{children:[(0,l.Y)(C.A,{})," ",(0,l.Y)(E.A,{})]})})}:void 0,handleSortByChange:eZ,onSearchColChange:e=>{if(!I()(e,null==R?void 0:R.searchColumn)){let t=ey({},R,{searchColumn:e,searchText:""});(0,em.F)(P,t)}},manualSearch:H,onSearchChange:eq,searchOptions:e_,onFilteredDataChange:eW,onFilteredRowsChange:e0})})}},69856(e,t,r){var n=r(75972).k5;e.exports.M=function(e){return n({tag:"svg",attr:{viewBox:"0 0 320 512"},child:[{tag:"path",attr:{d:"M41 288h238c21.4 0 32.1 25.9 17 41L177 448c-9.4 9.4-24.6 9.4-33.9 0L24 329c-15.1-15.1-4.4-41 17-41zm255-105L177 64c-9.4-9.4-24.6-9.4-33.9 0L24 183c-15.1 15.1-4.4 41 17 41h238c21.4 0 32.1-25.9 17-41z"}}]})(e)}},70731(e){var t={À:"A",Á:"A",Â:"A",Ã:"A",Ä:"A",Å:"A",Ấ:"A",Ắ:"A",Ẳ:"A",Ẵ:"A",Ặ:"A",Æ:"AE",Ầ:"A",Ằ:"A",Ȃ:"A",Ả:"A",Ạ:"A",Ẩ:"A",Ẫ:"A",Ậ:"A",Ç:"C",Ḉ:"C",È:"E",É:"E",Ê:"E",Ë:"E",Ế:"E",Ḗ:"E",Ề:"E",Ḕ:"E",Ḝ:"E",Ȇ:"E",Ẻ:"E",Ẽ:"E",Ẹ:"E",Ể:"E",Ễ:"E",Ệ:"E",Ì:"I",Í:"I",Î:"I",Ï:"I",Ḯ:"I",Ȋ:"I",Ỉ:"I",Ị:"I",Ð:"D",Ñ:"N",Ò:"O",Ó:"O",Ô:"O",Õ:"O",Ö:"O",Ø:"O",Ố:"O",Ṍ:"O",Ṓ:"O",Ȏ:"O",Ỏ:"O",Ọ:"O",Ổ:"O",Ỗ:"O",Ộ:"O",Ờ:"O",Ở:"O",Ỡ:"O",Ớ:"O",Ợ:"O",Ù:"U",Ú:"U",Û:"U",Ü:"U",Ủ:"U",Ụ:"U",Ử:"U",Ữ:"U",Ự:"U",Ý:"Y",à:"a",á:"a",â:"a",ã:"a",ä:"a",å:"a",ấ:"a",ắ:"a",ẳ:"a",ẵ:"a",ặ:"a",æ:"ae",ầ:"a",ằ:"a",ȃ:"a",ả:"a",ạ:"a",ẩ:"a",ẫ:"a",ậ:"a",ç:"c",ḉ:"c",è:"e",é:"e",ê:"e",ë:"e",ế:"e",ḗ:"e",ề:"e",ḕ:"e",ḝ:"e",ȇ:"e",ẻ:"e",ẽ:"e",ẹ:"e",ể:"e",ễ:"e",ệ:"e",ì:"i",í:"i",î:"i",ï:"i",ḯ:"i",ȋ:"i",ỉ:"i",ị:"i",ð:"d",ñ:"n",ò:"o",ó:"o",ô:"o",õ:"o",ö:"o",ø:"o",ố:"o",ṍ:"o",ṓ:"o",ȏ:"o",ỏ:"o",ọ:"o",ổ:"o",ỗ:"o",ộ:"o",ờ:"o",ở:"o",ỡ:"o",ớ:"o",ợ:"o",ù:"u",ú:"u",û:"u",ü:"u",ủ:"u",ụ:"u",ử:"u",ữ:"u",ự:"u",ý:"y",ÿ:"y",Ā:"A",ā:"a",Ă:"A",ă:"a",Ą:"A",ą:"a",Ć:"C",ć:"c",Ĉ:"C",ĉ:"c",Ċ:"C",ċ:"c",Č:"C",č:"c",C̆:"C",c̆:"c",Ď:"D",ď:"d",Đ:"D",đ:"d",Ē:"E",ē:"e",Ĕ:"E",ĕ:"e",Ė:"E",ė:"e",Ę:"E",ę:"e",Ě:"E",ě:"e",Ĝ:"G",Ǵ:"G",ĝ:"g",ǵ:"g",Ğ:"G",ğ:"g",Ġ:"G",ġ:"g",Ģ:"G",ģ:"g",Ĥ:"H",ĥ:"h",Ħ:"H",ħ:"h",Ḫ:"H",ḫ:"h",Ĩ:"I",ĩ:"i",Ī:"I",ī:"i",Ĭ:"I",ĭ:"i",Į:"I",į:"i",İ:"I",ı:"i",Ĳ:"IJ",ĳ:"ij",Ĵ:"J",ĵ:"j",Ķ:"K",ķ:"k",Ḱ:"K",ḱ:"k",K̆:"K",k̆:"k",Ĺ:"L",ĺ:"l",Ļ:"L",ļ:"l",Ľ:"L",ľ:"l",Ŀ:"L",ŀ:"l",Ł:"l",ł:"l",Ḿ:"M",ḿ:"m",M̆:"M",m̆:"m",Ń:"N",ń:"n",Ņ:"N",ņ:"n",Ň:"N",ň:"n",ŉ:"n",N̆:"N",n̆:"n",Ō:"O",ō:"o",Ŏ:"O",ŏ:"o",Ő:"O",ő:"o",Œ:"OE",œ:"oe",P̆:"P",p̆:"p",Ŕ:"R",ŕ:"r",Ŗ:"R",ŗ:"r",Ř:"R",ř:"r",R̆:"R",r̆:"r",Ȓ:"R",ȓ:"r",Ś:"S",ś:"s",Ŝ:"S",ŝ:"s",Ş:"S",Ș:"S",ș:"s",ş:"s",Š:"S",š:"s",Ţ:"T",ţ:"t",ț:"t",Ț:"T",Ť:"T",ť:"t",Ŧ:"T",ŧ:"t",T̆:"T",t̆:"t",Ũ:"U",ũ:"u",Ū:"U",ū:"u",Ŭ:"U",ŭ:"u",Ů:"U",ů:"u",Ű:"U",ű:"u",Ų:"U",ų:"u",Ȗ:"U",ȗ:"u",V̆:"V",v̆:"v",Ŵ:"W",ŵ:"w",Ẃ:"W",ẃ:"w",X̆:"X",x̆:"x",Ŷ:"Y",ŷ:"y",Ÿ:"Y",Y̆:"Y",y̆:"y",Ź:"Z",ź:"z",Ż:"Z",ż:"z",Ž:"Z",ž:"z",ſ:"s",ƒ:"f",Ơ:"O",ơ:"o",Ư:"U",ư:"u",Ǎ:"A",ǎ:"a",Ǐ:"I",ǐ:"i",Ǒ:"O",ǒ:"o",Ǔ:"U",ǔ:"u",Ǖ:"U",ǖ:"u",Ǘ:"U",ǘ:"u",Ǚ:"U",ǚ:"u",Ǜ:"U",ǜ:"u",Ứ:"U",ứ:"u",Ṹ:"U",ṹ:"u",Ǻ:"A",ǻ:"a",Ǽ:"AE",ǽ:"ae",Ǿ:"O",ǿ:"o",Þ:"TH",þ:"th",Ṕ:"P",ṕ:"p",Ṥ:"S",ṥ:"s",X́:"X",x́:"x",Ѓ:"Г",ѓ:"г",Ќ:"К",ќ:"к",A̋:"A",a̋:"a",E̋:"E",e̋:"e",I̋:"I",i̋:"i",Ǹ:"N",ǹ:"n",Ồ:"O",ồ:"o",Ṑ:"O",ṑ:"o",Ừ:"U",ừ:"u",Ẁ:"W",ẁ:"w",Ỳ:"Y",ỳ:"y",Ȁ:"A",ȁ:"a",Ȅ:"E",ȅ:"e",Ȉ:"I",ȉ:"i",Ȍ:"O",ȍ:"o",Ȑ:"R",ȑ:"r",Ȕ:"U",ȕ:"u",B̌:"B",b̌:"b",Č̣:"C",č̣:"c",Ê̌:"E",ê̌:"e",F̌:"F",f̌:"f",Ǧ:"G",ǧ:"g",Ȟ:"H",ȟ:"h",J̌:"J",ǰ:"j",Ǩ:"K",ǩ:"k",M̌:"M",m̌:"m",P̌:"P",p̌:"p",Q̌:"Q",q̌:"q",Ř̩:"R",ř̩:"r",Ṧ:"S",ṧ:"s",V̌:"V",v̌:"v",W̌:"W",w̌:"w",X̌:"X",x̌:"x",Y̌:"Y",y̌:"y",A̧:"A",a̧:"a",B̧:"B",b̧:"b",Ḑ:"D",ḑ:"d",Ȩ:"E",ȩ:"e",Ɛ̧:"E",ɛ̧:"e",Ḩ:"H",ḩ:"h",I̧:"I",i̧:"i",Ɨ̧:"I",ɨ̧:"i",M̧:"M",m̧:"m",O̧:"O",o̧:"o",Q̧:"Q",q̧:"q",U̧:"U",u̧:"u",X̧:"X",x̧:"x",Z̧:"Z",z̧:"z",й:"и",Й:"И",ё:"е",Ё:"Е"},r=Object.keys(t).join("|"),n=RegExp(r,"g"),l=RegExp(r,"");function o(e){return t[e]}var i=function(e){return e.replace(n,o)};e.exports=i,e.exports.has=function(e){return!!e.match(l)},e.exports.remove=i},75972(e,t,r){"use strict";r.d(t,{k5:()=>u});var n=r(24002),l=r.n(n),o={color:void 0,size:void 0,className:void 0,style:void 0,attr:void 0},i=l().createContext&&l().createContext(o),a=function(){return(a=Object.assign||function(e){for(var t,r=1,n=arguments.length;r<n;r++)for(var l in t=arguments[r])Object.prototype.hasOwnProperty.call(t,l)&&(e[l]=t[l]);return e}).apply(this,arguments)},c=function(e,t){var r={};for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&0>t.indexOf(n)&&(r[n]=e[n]);if(null!=e&&"function"==typeof Object.getOwnPropertySymbols)for(var l=0,n=Object.getOwnPropertySymbols(e);l<n.length;l++)0>t.indexOf(n[l])&&Object.prototype.propertyIsEnumerable.call(e,n[l])&&(r[n[l]]=e[n[l]]);return r};function u(e){return function(t){return l().createElement(s,a({attr:a({},e.attr)},t),function e(t){return t&&t.map(function(t,r){return l().createElement(t.tag,a({key:r},t.attr),e(t.child))})}(e.child))}}function s(e){var t=function(t){var r,n=e.attr,o=e.size,i=e.title,u=c(e,["attr","size","title"]),s=o||t.size||"1em";return t.className&&(r=t.className),e.className&&(r=(r?r+" ":"")+e.className),l().createElement("svg",a({stroke:"currentColor",fill:"currentColor",strokeWidth:"0"},t.attr,n,u,{className:r,style:a(a({color:e.color||t.color},t.style),e.style),height:s,width:s,xmlns:"http://www.w3.org/2000/svg"}),i&&l().createElement("title",null,i),e.children)};return void 0!==i?l().createElement(i.Consumer,null,function(e){return t(e)}):t(o)}},77796(e,t,r){var n=r(75972).k5;e.exports.G=function(e){return n({tag:"svg",attr:{viewBox:"0 0 320 512"},child:[{tag:"path",attr:{d:"M41 288h238c21.4 0 32.1 25.9 17 41L177 448c-9.4 9.4-24.6 9.4-33.9 0L24 329c-15.1-15.1-4.4-41 17-41z"}}]})(e)}},87962(e,t,r){"use strict";r.d(t,{v:()=>n});let n=r(24002).memo},99562(e,t,r){"use strict";r.d(t,{j:()=>n});let n=()=>{var e;return null==(e=window.getSelection())?void 0:e.toString()}}}]);