"use strict";(globalThis.webpackChunksuperset=globalThis.webpackChunksuperset||[]).push([[6285],{22023(e,t,r){r.d(t,{e:()=>o});var n=r(22022),a=r(21346);let o=(0,a.I4)(n.Form.Item)`
  ${({theme:e})=>`
    &.ant-form-item > .ant-row > .ant-form-item-label {
      padding-bottom: ${e.paddingXXS}px;
    }
    .ant-form-item-label {
      & > label {
        font-size: ${e.fontSizeSM}px;
        &.ant-form-item-required:not(.ant-form-item-required-mark-optional) {
          &::before {
            display: none;
          }
          &::after {
            display: inline-block;
            visibility: visible;
            color: ${e.colorError};
            font-size: ${e.fontSizeSM}px;
            content: '*';
          }
        }
      }
    }
    .ant-form-item-extra {
      margin-top: ${e.sizeUnit}px;
      font-size: ${e.fontSizeSM}px;
    }
  `}
`},51056(e,t,r){r.d(t,{Mo:()=>i,j3:()=>o});var n=r(21346),a=r(22023);let o=n.I4.div`
  min-height: ${({height:e})=>e}px;
  width: ${({width:e})=>0===e?"100%":`${e}px`};
`;(0,n.I4)(a.e)`
  &.ant-row.ant-form-item {
    margin: 0;
  }
`;let i=n.I4.div`
  color: ${({theme:e,status:t="error"})=>{if("help"===t)return e.colorTextSecondary;switch(t){case"error":default:return e.colorError;case"warning":return e.colorWarning;case"info":return e.colorInfo}}};
  text-align: ${({centerText:e})=>e?"center":"left"};
  width: 100%;
`},66285(e,t,r){r.r(t),r.d(t,{default:()=>f});var n=r(2445),a=r(13291),o=r(79843),i=r(24002),l=r(93666),s=r(22023),u=r(6667),d=r(51056);function c(){return(c=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var n in r)Object.prototype.hasOwnProperty.call(r,n)&&(e[n]=r[n])}return e}).apply(this,arguments)}function f(e){let{data:t,formData:r,height:f,width:p,setDataMask:g,setHoveredFilter:h,unsetHoveredFilter:m,setFocusedFilter:v,unsetFocusedFilter:b,setFilterActive:S,filterState:w,inputRef:$}=e,{defaultValue:x}=r,[y,M]=(0,i.useState)(null!=x?x:[]),k=(0,i.useMemo)(()=>t.reduce((e,{duration:t,name:r})=>c({},e,{[t]:r}),{}),[JSON.stringify(t)]),z=e=>{let t=(0,o.A)(e),[r]=t,n=r?k[r]:void 0,a={};r&&(a.time_grain_sqla=r),M(t),g({extraFormData:a,filterState:{label:n,value:t.length?t:null}})};(0,i.useEffect)(()=>{z(null!=x?x:[])},[JSON.stringify(x)]),(0,i.useEffect)(()=>{var e;z(null!=(e=w.value)?e:[])},[JSON.stringify(w.value)]);let C=0===(t||[]).length?(0,a.t)("No data"):(0,a.tn)("%s option","%s options",t.length,t.length),I={};w.validateMessage&&(I.extra=(0,n.Y)(d.Mo,{status:w.validateStatus,children:w.validateMessage}));let O=(t||[]).map(e=>{let{name:t,duration:r}=e;return{label:t,value:r}}),A=(0,i.useCallback)((e,t)=>{if(void 0===r.sortAscending)return 0;let n=(0,u.qw)("label");return r.sortAscending?n(e,t):n(t,e)},[r.sortAscending]);return(0,n.Y)(d.j3,{height:f,width:p,children:(0,n.Y)(s.e,c({validateStatus:w.validateStatus},I,{children:(0,n.Y)("div",{onMouseEnter:h,onMouseLeave:m,children:(0,n.Y)(l.A,{name:r.nativeFilterId,allowClear:!0,value:y,placeholder:C,onChange:z,onBlur:b,onFocus:v,ref:$,options:O,onOpenChange:S,sortComparator:A})})}))})}}}]);