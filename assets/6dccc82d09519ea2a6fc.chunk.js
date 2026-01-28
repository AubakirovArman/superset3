"use strict";(globalThis.webpackChunksuperset=globalThis.webpackChunksuperset||[]).push([[7684],{5460(e,r,t){t.d(r,{l:()=>E,A:()=>x});var o,l=t(2445),c=t(13291),n=t(21346),s=t(89795);let a=t(22022).Progress;var i=t(30404),d=t(78076),u=t(67675);function p(){return(p=Object.assign||function(e){for(var r=1;r<arguments.length;r++){var t=arguments[r];for(var o in t)Object.prototype.hasOwnProperty.call(t,o)&&(e[o]=t[o])}return e}).apply(this,arguments)}let{Text:f}=s.o;var E=((o={}).STREAMING="streaming",o.COMPLETED="completed",o.ERROR="error",o.CANCELLED="cancelled",o);let h=n.I4.div`
  ${({theme:e})=>`
    padding: ${4*e.sizeUnit}px 0 ${2*e.sizeUnit}px;
  `}
`,R=n.I4.div`
  ${({theme:e})=>`
    margin: ${6*e.sizeUnit}px 0;
    position: relative;
  `}
`,b=n.I4.div`
  ${({theme:e})=>`
    display: flex;
    align-items: center;
    gap: ${3*e.sizeUnit}px;
  `}
`,S=(0,n.I4)(a)`
  flex: 1;
`,$=(0,n.I4)(u.F.CheckCircleFilled)`
  ${({theme:e})=>`
    color: ${e.colorSuccess};
    font-size: ${6*e.sizeUnit}px;
    flex-shrink: 0;
  `}
`,g=n.I4.div`
  ${({theme:e})=>`
    display: flex;
    align-items: center;
    justify-content: center;
    width: ${4*e.sizeUnit}px;
    height: ${4*e.sizeUnit}px;
    background-color: ${e.colorError};
    border-radius: 50%;
    flex-shrink: 0;
  `}
`,m=(0,n.I4)(u.F.CloseOutlined)`
  ${({theme:e})=>`
    color: ${e.colorWhite};
    font-size: ${2.5*e.sizeUnit}px;
  `}
`,T=n.I4.div`
  ${({theme:e})=>`
    display: flex;
    gap: ${2*e.sizeUnit}px;
    justify-content: flex-end;
  `}
`,C=(0,n.I4)(f)`
  ${({theme:e})=>`
    display: block;
    text-align: center;
    margin-top: ${4*e.sizeUnit}px;
  `}
`,v=(0,n.I4)(C)`
  ${({theme:e})=>`
    color: ${e.colorError};
  `}
`,A=(0,n.I4)(i.$)`
  ${({theme:e})=>`
    background-color: ${e.colorSuccessBg};
    color: ${e.colorSuccess};
    border-color: ${e.colorSuccessBg};

    &:hover {
      background-color: ${e.colorSuccessBg};
      color: ${e.colorSuccess};
      border-color: ${e.colorSuccess};
    }

    &:focus {
      background-color: ${e.colorSuccessBg};
      color: ${e.colorSuccess};
      border-color: ${e.colorSuccess};
    }
  `}
`,w=(0,n.I4)(i.$)`
  ${({theme:e})=>`
    background-color: ${e.colorSuccess};
    border-color: ${e.colorSuccess};
    color: ${e.colorWhite};

    &:hover:not(:disabled) {
      background-color: ${e.colorSuccessActive};
      border-color: ${e.colorSuccessActive};
      color: ${e.colorWhite};
    }

    &:focus:not(:disabled) {
      background-color: ${e.colorSuccess};
      border-color: ${e.colorSuccess};
      color: ${e.colorWhite};
    }

    &:disabled {
      background-color: ${e.colorBgContainerDisabled};
      border-color: ${e.colorBgContainerDisabled};
      color: ${e.colorTextDisabled};
    }
  `}
`,I=({status:e,progress:r,onCancel:t,onRetry:o,onDownload:s,getProgressPercentage:i})=>{let d=(0,n.DP)(),{downloadUrl:u,filename:f,error:E}=r,I="error"===e,x="cancelled"===e,k="completed"===e,N="streaming"===e,O=I||k,y=(I||x)&&o,U=(e=>{switch(e){case"completed":return"success";case"error":case"cancelled":return"exception";default:return"normal"}})(e),P=k?100:i(),L=((e,r,t)=>{switch(e){case"error":return t||(0,c.t)("Export failed");case"cancelled":return(0,c.t)("Export cancelled");case"completed":return(0,c.t)("Export successful: %s",r||"export");default:return r?(0,c.t)("Processing export for %s",r):(0,c.t)("Processing export...")}})(e,f,E),D=(e=>{switch(e){case"error":case"cancelled":case"completed":return(0,c.t)("Close");default:return(0,c.t)("Cancel")}})(e),M=p({percent:P,status:U,showInfo:N},N&&{strokeColor:d.colorSuccess,format:e=>`${Math.round(e||0)}%`});return(0,l.FD)(h,{children:[(0,l.FD)(R,{children:[O?(0,l.FD)(b,{children:[(0,l.Y)(S,p({},M)),I&&(0,l.Y)(g,{children:(0,l.Y)(m,{})}),k&&(0,l.Y)($,{})]}):(0,l.Y)(a,p({},M)),I?(0,l.Y)(v,{children:L}):(0,l.Y)(C,{children:L})]}),(0,l.FD)(T,{children:[(0,l.Y)(A,{onClick:t,children:D}),y?(0,l.Y)(w,{onClick:o,children:(0,c.t)("Retry")}):(0,l.Y)(w,{onClick:s,disabled:!k||!u,children:(0,c.t)("Download")})]})]})},x=({visible:e,onCancel:r,onRetry:t,onDownload:o,progress:n})=>{let{status:s,downloadUrl:a,filename:i}=n;return(0,l.Y)(d.aF,{title:(0,c.t)("CSV Export"),show:e,onHide:r,hideFooter:!0,width:600,maskClosable:!1,centered:!0,children:(0,l.Y)(I,{status:s,progress:n,onCancel:r,onRetry:t,onDownload:()=>{if(a&&i){let e;(e=document.createElement("a")).href=a,e.download=i,document.body.appendChild(e),e.click(),document.body.removeChild(e),null==o||o(),r()}},getProgressPercentage:()=>{var e,r;return e=n.totalRows,r=n.rowsProcessed,"completed"===s?100:e&&!(e<=0)&&r?Math.floor(r/e*100):0}})})}},6677(e,r,t){t.d(r,{K:()=>p});var o=t(24002),l=t(95265),c=t(5460),n=t(16407),s=t(31545);function a(e,r,t,o,l,c,n){try{var s=e[c](n),a=s.value}catch(e){t(e);return}s.done?r(a):Promise.resolve(a).then(o,l)}function i(e){return function(){var r=this,t=arguments;return new Promise(function(o,l){var c=e.apply(r,t);function n(e){a(c,o,l,n,s,"next",e)}function s(e){a(c,o,l,n,s,"throw",e)}n(void 0)})}}function d(){return(d=Object.assign||function(e){for(var r=1;r<arguments.length;r++){var t=arguments[r];for(var o in t)Object.prototype.hasOwnProperty.call(t,o)&&(e[o]=t[o])}return e}).apply(this,arguments)}let u=e=>e.filter(e=>10===e).length,p=(e={})=>{let[r,t]=(0,o.useState)({rowsProcessed:0,totalRows:void 0,totalSize:0,speed:0,mbPerSecond:0,elapsedTime:0,status:c.l.STREAMING}),[a,p]=(0,o.useState)(0),f=(0,o.useRef)(null),E=(0,o.useRef)(null),h=(0,o.useRef)(null),R=(0,o.useRef)(!1),b=(0,o.useCallback)(e=>{t(r=>d({},r,e))},[]),S=(0,o.useCallback)(r=>i(function*(){let{url:t,payload:o,filename:a,exportType:d,expectedRows:p}=r;if(!R.current){R.current=!0,f.current=new AbortController,b({rowsProcessed:0,totalRows:p,totalSize:0,speed:0,mbPerSecond:0,elapsedTime:0,status:c.l.STREAMING,filename:a});try{var E;let r,S,$=yield(r=f.current.signal,i(function*(){let e={"Content-Type":"application/x-www-form-urlencoded"},t=yield l.A.getCSRFToken();t&&(e["X-CSRFToken"]=t);let c={};return a&&(c.filename=a),void 0!==p&&(c.expected_rows=p.toString()),"client_id"in o?c.client_id=String(o.client_id):c.form_data=JSON.stringify(o),{method:"POST",headers:e,body:new URLSearchParams(c),signal:r,credentials:"same-origin"}})()),g=(S=(0,s.N8)(),t.startsWith("//")||t.match(/^https?:\/\//)?t:t.startsWith("/")?!S||t===S||t.startsWith(`${S}/`)||t.startsWith(`${S}?`)||t.startsWith(`${S}#`)?t:(0,n.G)(t):(0,n.G)(`/${t}`)),m=yield fetch(g,$);if(!m.ok)throw Error(`Export failed: ${m.status} ${m.statusText}`);if(!m.body)throw Error("Response body is not available for streaming");let T=m.headers.get("Content-Disposition"),C=`export.${d}`;if(T){let e=T.match(/filename="?([^"]+)"?/);e&&e[1]&&(C=e[1])}let v=m.body.getReader(),A=[],w=0,I=0,x=!1;for(;;){let{done:r,value:t}=yield v.read();if(r)break;if(null==(E=f.current)?void 0:E.signal.aborted)throw Error("Export cancelled by user");let o=new TextDecoder().decode(t);if(o.includes("__STREAM_ERROR__")){let r=o.match(/__STREAM_ERROR__:(.+)/),t=r?r[1].trim():"Export failed. Please try again.";b({status:c.l.ERROR,error:t,rowsProcessed:I,totalRows:p,totalSize:w}),R.current=!1,null==e.onError||e.onError.call(e,t),x=!0;break}A.push(t),w+=t.length,I+=u(t),b({status:c.l.STREAMING,rowsProcessed:I,totalRows:p,totalSize:w,filename:C})}if(x)return;let k=((e,r,t)=>{let o=new Uint8Array(r),l=0;for(let r of e)o.set(r,l),l+=r.length;return new Blob([o],{type:"csv"===t?"text/csv;charset=utf-8":"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"})})(A,w,d);h.current&&URL.revokeObjectURL(h.current);let N=URL.createObjectURL(k);h.current=N,b({status:c.l.COMPLETED,downloadUrl:N,filename:C}),R.current=!1,null==e.onComplete||e.onComplete.call(e,N,C)}catch(t){let r=t instanceof Error?t.message:"Unknown error occurred";r.includes("cancelled")||r.includes("aborted")?b({status:c.l.CANCELLED}):(b({status:c.l.ERROR,error:r}),null==e.onError||e.onError.call(e,r)),R.current=!1}finally{f.current=null}}})(),[b,e]),$=(0,o.useCallback)(e=>i(function*(){R.current||(p(0),E.current=e,b({rowsProcessed:0,totalRows:e.expectedRows,totalSize:0,speed:0,mbPerSecond:0,elapsedTime:0,status:c.l.STREAMING,filename:e.filename}),S(e))})(),[b,S]),g=(0,o.useCallback)(()=>{!E.current||R.current||(p(0),S(E.current))},[S]),m=(0,o.useCallback)(()=>{f.current&&(f.current.abort(),b({status:c.l.CANCELLED}))},[b]),T=(0,o.useCallback)(()=>{h.current&&(URL.revokeObjectURL(h.current),h.current=null),R.current=!1,f.current=null,t({rowsProcessed:0,totalRows:void 0,totalSize:0,speed:0,mbPerSecond:0,elapsedTime:0,status:c.l.STREAMING})},[]);return(0,o.useEffect)(()=>()=>{h.current&&URL.revokeObjectURL(h.current)},[]),{progress:r,isExporting:R.current,retryCount:a,startExport:$,cancelExport:m,resetExport:T,retryExport:g}}},11454(e,r,t){t.d(r,{T:()=>s,c:()=>a});var o=t(95265),l=t(69825);let c=(e,r)=>{let t="api/v1/explore/form_data";return e&&(t=t.concat(`/${e}`)),r&&(t=t.concat(`?tab_id=${r}`)),t},n=(e,r,t,o)=>{let c={datasource_id:e,datasource_type:r,form_data:JSON.stringify((0,l.k)(t))};return o&&(c.chart_id=o),c},s=(e,r,t,l,s)=>o.A.post({endpoint:c(void 0,s),jsonPayload:n(e,r,t,l)}).then(e=>e.json.key),a=(e,r,t,l,s,a)=>o.A.put({endpoint:c(t,a),jsonPayload:n(e,r,l,s)}).then(e=>e.json.message)},37722(e,r,t){t.d(r,{SM:()=>s,el:()=>c,wW:()=>n});var o=t(95265),l=t(45558);let c=new Map,n=(0,l.K)(o.A.get,c,({endpoint:e})=>e||"");function s(e){if(null==e||""===e)return;let r=String(e);c.forEach((e,t)=>{for(let e of[`/api/v1/dataset/${r}`,`/api/v1/dataset/${r}/`,`/api/v1/dataset/${r}?`])if(t.includes(e)){let r=t.substring(t.indexOf(e)+e.length);if(e.endsWith("/")||e.endsWith("?")||""===r||r.startsWith("/")||r.startsWith("?")){c.delete(t);break}}})}},41371(e,r,t){t.d(r,{K:()=>l.K,O:()=>o.A});var o=t(5460),l=t(6677)},46739(e,r,t){t.d(r,{A:()=>l});var o=t(28072);let l=["AND","AS","ASC","AVG","BY","CASE","COUNT","CREATE","CROSS","DATABASE","DEFAULT","DELETE","DESC","DISTINCT","DROP","ELSE","END","FOREIGN","FROM","GRANT","GROUP","HAVING","IF","INNER","INSERT","JOIN","KEY","LEFT","LIMIT","MAX","MIN","NATURAL","NOT","NULL","OFFSET","ON","OR","ORDER","OUTER","PRIMARY","REFERENCES","RIGHT","SELECT","SUM","TABLE","THEN","TYPE","UNION","UPDATE","WHEN","WHERE"].concat(["BIGINT","BINARY","BIT","CHAR","DATE","DECIMAL","DOUBLE","FLOAT","INT","INTEGER","MONEY","NUMBER","NUMERIC","REAL","SET","TEXT","TIMESTAMP","VARCHAR"]).map(e=>({meta:"sql",name:e,score:o.lI,value:e}))},69825(e,r,t){t.d(r,{k:()=>n});var o=t(90179),l=t.n(o);let c=["url_params"],n=e=>l()(e,c)}}]);