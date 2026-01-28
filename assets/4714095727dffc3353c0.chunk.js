(globalThis.webpackChunksuperset=globalThis.webpackChunksuperset||[]).push([[3368],{5904(e,t,l){"use strict";l.d(t,{SO:()=>u,Sg:()=>o,pA:()=>a});var r=l(12491),n=l(76570),i=l(99036);let a=(e,t,l=!1,r=!1)=>{let n={};return l?n.adhoc_filters=[{expressionType:i.A.Sql,clause:i.v.Where,sqlExpression:"1 = 0"}]:null!=t&&0!==t.length&&(n.filters=[{col:e,op:r?"NOT IN":"IN",val:t}]),n},u=(e,t,l)=>{let r=[];return null!=t&&t!==l&&r.push({col:e,op:">=",val:t}),null!=l&&l!==t&&r.push({col:e,op:"<=",val:l}),null!=l&&null!=t&&l===t&&r.push({col:e,op:"==",val:l}),r.length?{filters:r}:{}};function o({timeFormatter:e,numberFormatter:t}={}){return(l,i)=>{if(null==l)return n.mu;if("boolean"==typeof l)return l?n.PU:n.qC;if(i===r.GenericDataType.Boolean)try{return JSON.parse(String(l).toLowerCase())?n.PU:n.qC}catch(e){return n.qC}return"string"==typeof l?l:"bigint"==typeof l?String(l):e&&i===r.GenericDataType.Temporal?e(l):t&&"number"==typeof l&&i===r.GenericDataType.Numeric?t(l):String(l)}}},15429(e,t,l){"use strict";l.d(t,{l:()=>n});var r,n=((r={}).Slider="slider",r.Input="input",r.SliderAndInput="slider-and-input",r)},15623(e,t,l){"use strict";l.d(t,{A:()=>a});var r=l(2445),n=l(22022);function i(){return(i=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var l=arguments[t];for(var r in l)Object.prototype.hasOwnProperty.call(l,r)&&(e[r]=l[r])}return e}).apply(this,arguments)}function a(e){return(0,r.Y)(n.Slider,i({},e))}},22023(e,t,l){"use strict";l.d(t,{e:()=>i});var r=l(22022),n=l(21346);let i=(0,n.I4)(r.Form.Item)`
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
`},53368(e,t,l){"use strict";l.r(t),l.d(t,{default:()=>k});var r=l(2445),n=l(13291),i=l(58097),a=l(79843),u=l(6603),o=l(34319),s=l(57513),d=l(21346),c=l(17437),p=l(24002),m=l(43871),v=l(98023),f=l.n(v),h=l(22022),x=l(15623),g=l(67675),y=l(22023),b=l(34813),S=l(15429),M=l(58882),$=l(5904),I=l(88925);let w=d.I4.span`
  margin: 0 ${({theme:e})=>3*e.sizeUnit}px;
  color: ${({theme:e})=>e.colorSplit};
  font-weight: ${({theme:e})=>e.fontWeightStrong};
  font-size: ${({theme:e})=>e.fontSize}px;
  align-content: center;
`,A=d.I4.div`
  display: flex;
  justify-content: space-between;
  width: 100%;

  .ant-input-number {
    min-width: 80px;
    position: relative;
  }
`,N=d.I4.div`
  ${({theme:e})=>`
    margin: ${4*e.sizeUnit}px 0;
    padding: 0 ${e.sizeUnit}px;
  `}
`,Y=d.I4.div`
  ${({theme:e})=>`
    position: absolute;
    top: -${6*e.sizeUnit}px;
    right: 0px;
    z-index: 100;
    display: flex;
    align-items: center;

    .tooltip-icon {
      margin-left: ${2*e.sizeUnit}px;
    }
  `}
`,C=d.I4.div`
  ${({theme:e})=>`
    display: flex;
    gap: ${4*e.sizeUnit}px;
    width: 100%;
    align-items: center;

    .slider-wrapper {
      display: flex;
      align-items: center;
      flex: 2;
    }

    .slider-container {
      flex: 1;
      min-width: 180px;
    }

    .inputs-container {
      min-width: 160px;
      max-width: 200px;
    }
  `}
`,z=d.I4.div`
  ${({theme:e})=>`
  border-radius: ${e.borderRadius}px;
  transition: box-shadow ${e.motionDurationMid} ease-in-out;
  &:focus {
    box-shadow: 0 0 0 2px ${e.colorPrimary};
  }
  &:focus-visible {
    outline: none;
  }`}
`,E=(0,u.gV)(i.A.SMART_NUMBER),D=(e,t,l,r,i)=>{let[a,u]=e,o=(0,n.t)("Please provide a valid min or max value"),s=(0,n.t)("Min value cannot be greater than max value"),d=(0,n.t)("Numbers must be within %(min)s and %(max)s",{min:t,max:l});if(void 0!==i){let e=i===I.y.Minimum||i===I.y.Exact?a:u;return f()(e)?f()(e)&&(e<t||e>l)?{isValid:!1,errorMessage:d}:{isValid:!0,errorMessage:null}:{isValid:!1,errorMessage:o}}return r||null!==a||null!==u?r&&null===a&&null===u?{isValid:!1,errorMessage:o}:null!==a&&null!==u&&a>u?{isValid:!1,errorMessage:s}:null!==a&&a<t||null!==u&&u>l?{isValid:!1,errorMessage:d}:{isValid:!0,errorMessage:null}:{isValid:!0,errorMessage:null}};function k(e){let t=(0,d.DP)(),{data:l,formData:i,height:u,width:v,setDataMask:f,setFocusedFilter:k,unsetFocusedFilter:F,setHoveredFilter:V,unsetHoveredFilter:q,setFilterActive:U,filterState:T,inputRef:O,filterBarOrientation:P=m.QI.Vertical,isOverflowingFilterBar:j}=e,[H]=l,{min:R,max:W}=H,{groupby:G,enableSingleValue:L,enableEmptyFilter:Q,defaultValue:B}=i,K=(null==i?void 0:i.rangeDisplayMode)||S.l.SliderAndInput,J=L===I.y.Exact,[X=""]=(0,a.A)(G).map(s.A),[_,Z]=(0,p.useState)(T.value||B||[null,null]),[ee,et]=(0,p.useState)(null),el=(0,p.useMemo)(()=>{let[e,t]=_;return L===I.y.Minimum||L===I.y.Exact?null!==e?e:R:L===I.y.Maximum?null!==t?t:W:[null!==e?e:R,null!==t?t:W]},[_,R,W,L]),er=(0,p.useCallback)(e=>{f({extraFormData:{},filterState:{value:null,label:"",validateStatus:"error",validateMessage:e||""}})},[f]),en=(0,p.useCallback)(e=>{let[t,l]=e;f({extraFormData:(0,$.SO)(X,t,l),filterState:{value:J?[t,t]:[t,l],label:((e,t,l=!1)=>l&&null!==e||null!==e&&e===t?`x = ${E(e)}`:null!==e&&null!==t?`${E(e)} ≤ x ≤ ${E(t)}`:null!==e?`x ≥ ${E(e)}`:null!==t?`x ≤ ${E(t)}`:"")(t,l,J),validateStatus:void 0,validateMessage:""}})},[f]);(0,p.useEffect)(()=>{if((null==H?void 0:H.min)!==void 0||(null==H?void 0:H.max)!==void 0){if("error"===T.validateStatus){if(et(T.validateMessage),ee!==T.validateMessage){let{isValid:e,errorMessage:t}=D(_,R,W,Q,L);e?(et(null),en(_)):(et(t),er(t))}return}if(void 0===T.value&&!T.validateStatus){Z([null,null]),en([null,null]);return}if((0,o.A)(B,_))return void en(B);T.value&&!T.validateStatus&&(Z(T.value),en(T.value))}},[JSON.stringify(T.value)]);let ei=(0,p.useMemo)(()=>{switch(L){case I.y.Minimum:return(0,n.t)("Filters for values greater than or equal.");case I.y.Maximum:return(0,n.t)("Filters for values less than or equal.");case I.y.Exact:return(0,n.t)("Filters for values equal to this exact value.");default:return null}},[L]),ea=(0,p.useRef)(!1),eu=e=>{ea.current=!!/^[0-9]$/.test(e.key)},eo=(0,p.useCallback)((e,t)=>{if((null==H?void 0:H.min)===void 0&&(null==H?void 0:H.max)===void 0)return;let l=e;null!==e&&null===_[t]&&(ea.current?(l=e,ea.current=!1):0===t&&1===e?l=R+1:0===t&&-1===e?l=R-1:1===t&&1===e?l=W+1:1===t&&-1===e&&(l=W-1));let r=0===t?[l,_[1]]:[_[0],l];Z(r);let{isValid:n,errorMessage:i}=D(r,R,W,Q,L);if(!n){et(i),er(i);return}et(null),en(r)},[R,W,Q,L,er,en,_]),es=(0,p.useCallback)(e=>{let t;if(void 0!==L){let l="number"==typeof e?e:Array.isArray(e)&&e.length>0?e[0]:(R+W)/2;t=L===I.y.Minimum?[l,null]:L===I.y.Maximum?[null,l]:[l,l]}else{let l=Array.isArray(e)?e:[R,W],[r,n]=l.length>=2?[l[0],l[1]]:[R,W];t=[r,n]}Z(t),et(null),en(t)},[R,W,L,en]),ed=(0,p.useCallback)(()=>{let e=(0,n.t)("Choose numbers between %(min)s and %(max)s",{min:R,max:W});return ee?{message:ee,status:"error"}:void 0!==L&&ei?{message:ei,status:"help"}:{message:e,status:"help"}},[ee,R,W,L,ei]),ec=(0,p.useCallback)(()=>{let{message:e,status:t}=ed();return P===m.QI.Vertical?(0,r.Y)(M.Mo,{status:t,children:e}):null},[ed,P]),ep=(0,p.useCallback)(()=>{let{message:e,status:l}=ed();return(0,r.Y)(b.m,{title:e,placement:"top",children:(0,r.Y)(g.F.InfoCircleOutlined,{iconSize:"m",iconColor:"error"===l?t.colorError:t.colorIcon,className:"tooltip-icon"})})},[ed]);(0,p.useEffect)(()=>{if(void 0!==L)switch(L){case I.y.Minimum:case I.y.Exact:null!==_[1]&&eo(null,1);break;case I.y.Maximum:null!==_[0]&&eo(null,0)}f({extraFormData:{},filterState:{value:null,label:""}})},[L]);let em=()=>void 0!==L?(0,r.Y)(N,{children:(0,r.Y)(x.A,{min:R,max:W,value:Array.isArray(el)?el[0]:el,onChange:es,tooltip:{formatter:e=>null!==e?E(e):""}})}):(0,r.Y)(N,{"data-test":"range-filter-slider",children:(0,r.Y)(x.A,{min:R,max:W,range:!0,value:Array.isArray(el)?el:[R,el],onChange:es,tooltip:{formatter:e=>null!==e?E(e):""}})}),ev=()=>(0,r.FD)(A,{tabIndex:-1,onFocus:k,onBlur:F,onMouseEnter:V,onMouseLeave:q,onMouseDown:()=>U(!0),onMouseUp:()=>U(!1),children:[(void 0===L||L===I.y.Minimum||L===I.y.Exact)&&(0,r.Y)(h.InputNumber,{value:_[0],onChange:e=>eo(e,0),onKeyDown:eu,placeholder:`${R}`,style:{width:"100%"},status:T.validateStatus,"data-test":"range-filter-from-input"}),void 0===L&&(0,r.Y)(w,{children:"-"}),(void 0===L||L===I.y.Maximum)&&(0,r.Y)(h.InputNumber,{value:_[1],onChange:e=>eo(e,1),onKeyDown:eu,placeholder:`${W}`,style:{width:"100%"},"data-test":"range-filter-to-input",status:T.validateStatus})]});return(0,r.Y)(M.j3,{height:u,width:v,children:Number.isNaN(Number(R))||Number.isNaN(Number(W))?(0,r.Y)("h4",{children:(0,n.t)("Chosen non-numeric column")}):(0,r.Y)(y.e,{"aria-labelledby":`filter-name-${i.nativeFilterId}`,children:P!==m.QI.Horizontal||j?(0,r.Y)(r.FK,{children:(0,r.FD)("div",{style:{position:"relative"},children:[j&&(0,r.Y)(Y,{children:(0,r.Y)(ep,{})}),(0,r.FD)(z,{ref:O,tabIndex:-1,css:(0,c.AH)`
                    padding-top: 1px;
                    margin-top: -1px;
                  `,children:[(K===S.l.Slider||K===S.l.SliderAndInput)&&em(),(K===S.l.Input||K===S.l.SliderAndInput)&&ev()]}),(0,r.Y)(ec,{})]})}):(0,r.Y)(z,{ref:O,tabIndex:-1,children:(0,r.FD)(C,{children:[(0,r.Y)(ep,{}),(K===S.l.Slider||K===S.l.SliderAndInput)&&(0,r.Y)("div",{className:"slider-wrapper",children:(0,r.Y)("div",{className:"slider-container",children:em()})}),(K===S.l.Input||K===S.l.SliderAndInput)&&(0,r.Y)("div",{className:"inputs-container",children:ev()})]})})})})}},58882(e,t,l){"use strict";l.d(t,{Mo:()=>u,YH:()=>i,j3:()=>a});var r=l(21346),n=l(22023);let i=0,a=r.I4.div`
  min-height: ${({height:e})=>e}px;
  width: ${({width:e})=>e===i?"100%":`${e}px`};
`;(0,r.I4)(n.e)`
  &.ant-row.ant-form-item {
    margin: 0;
  }
`;let u=r.I4.div`
  color: ${({theme:e,status:t="error"})=>{if("help"===t)return e.colorTextSecondary;switch(t){case"error":default:return e.colorError;case"warning":return e.colorWarning;case"info":return e.colorInfo}}};
  text-align: ${({centerText:e})=>e?"center":"left"};
  width: 100%;
`},98023(e,t,l){var r=l(72552),n=l(40346);e.exports=function(e){return"number"==typeof e||n(e)&&"[object Number]"==r(e)}},99036(e,t,l){"use strict";l.d(t,{A:()=>i,v:()=>a});var r,n,i=((r={}).Simple="SIMPLE",r.Sql="SQL",r),a=((n={}).Having="HAVING",n.Where="WHERE",n)}}]);