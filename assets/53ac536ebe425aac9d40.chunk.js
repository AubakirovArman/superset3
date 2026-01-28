"use strict";(globalThis.webpackChunksuperset=globalThis.webpackChunksuperset||[]).push([[266],{20266(e,t,a){a.d(t,{tu:()=>ec,b5:()=>em,Ay:()=>eb});var l,n=a(2445),i=a(24002),r=a(13291),o=a(53618),s=a(78340),d=a(99247),c=a(95265),u=a(21346),h=a(17437),p=a(58561),m=a.n(p),v=a(54381),b=a(11960),f=a(6667),g=a(22022),_=a(93666),T=a(50888),E=a(23998),y=a(94448),N=a(23941),S=a(83734),C=a(75062),x=a(43238),O=a(78113),R=a(87040),A=a(58882),I=a(61225),D=a(19119),F=a(18085),Y=a(67675),k=a(53591);function L(){return(L=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var a=arguments[t];for(var l in a)Object.prototype.hasOwnProperty.call(a,l)&&(e[l]=a[l])}return e}).apply(this,arguments)}function w(e){var{timeUnit:t,min:a,name:l,value:r,placeholder:o,onChange:s}=e,d=function(e,t){if(null==e)return{};var a,l,n={},i=Object.keys(e);for(l=0;l<i.length;l++)t.indexOf(a=i[l])>=0||(n[a]=e[a]);return n}(e,["timeUnit","min","name","value","placeholder","onChange"]);let[c,u]=(0,i.useState)(!1);return(0,n.Y)(g.Input,L({type:"text",min:a,name:l,value:r?`${r}${!c?` ${t}`:""}`:"",placeholder:o,onFocus:()=>u(!0),onBlur:()=>u(!1),onChange:s},d))}var z=a(28506),M=((l=M||{}).Picker="picker",l.Input="input",l);let $=[{label:(0,r.t)("Recurring (every)"),value:"picker"},{label:(0,r.t)("CRON Schedule"),value:"input"}],V=({value:e,onChange:t})=>{let a=(0,u.DP)(),[l,o]=(0,i.useState)("picker"),s=(0,i.useCallback)(e=>{t(e)},[t]),d=(0,i.useCallback)(e=>{t(e.target.value)},[t]),c=(0,i.useCallback)(()=>{t(e||"")},[t,e]),[h,p]=(0,i.useState)();return(0,n.FD)(n.FK,{children:[(0,n.FD)(ec,{children:[(0,n.FD)("div",{className:"control-label",children:[(0,r.t)("Schedule type"),(0,n.Y)("span",{className:"required",children:"*"})]}),(0,n.Y)("div",{className:"input-container",children:(0,n.Y)(_.A,{ariaLabel:(0,r.t)("Schedule type"),placeholder:(0,r.t)("Schedule type"),onChange:e=>{o(e)},value:l,options:$})})]}),(0,n.FD)(ec,{"data-test":"input-content",className:"styled-input",children:[(0,n.FD)("div",{className:"control-label",children:[(0,r.t)("Schedule"),(0,n.Y)("span",{className:"required",children:"*"})]}),"input"===l&&(0,n.Y)(g.Input,{type:"text",name:"crontab",style:h?{borderColor:a.colorError}:{},placeholder:(0,r.t)("CRON expression"),value:e,onBlur:d,onChange:e=>s(e.target.value),onPressEnter:c}),"picker"===l&&(0,n.Y)(z.l,{clearButton:!1,value:e,setValue:s,displayError:"picker"===l,onError:p})]})]})};var j=a(65061);function U(e,t,a,l,n,i,r){try{var o=e[i](r),s=o.value}catch(e){a(e);return}o.done?t(s):Promise.resolve(s).then(l,n)}function P(e){return function(){var t=this,a=arguments;return new Promise(function(l,n){var i=e.apply(t,a);function r(e){U(i,l,n,r,o,"next",e)}function o(e){U(i,l,n,r,o,"throw",e)}r(void 0)})}}function q(){return(q=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var a=arguments[t];for(var l in a)Object.prototype.hasOwnProperty.call(a,l)&&(e[l]=a[l])}return e}).apply(this,arguments)}let G=u.I4.div`
  ${({theme:e})=>`
    margin-bottom: ${3*e.sizeUnit}px;

    .input-container {
      textarea {
        height: auto;
      }

      &.error {
        input {
          border-color: ${e.colorError};
        }
      }

      .helper {
        margin-top: ${2*e.sizeUnit}px;
        font-size: ${e.fontSizeSM}px;
        color: ${e.colorTextSecondary};
      }
    }

    .inline-container {
      margin-bottom: ${2*e.sizeUnit}px;

      > div {
        margin: 0px;
      }

      .delete-button {
        margin-left: ${2*e.sizeUnit}px;
        padding-top: ${e.sizeUnit}px;
      }
      .anticon {
        margin-left: ${e.sizeUnit}px;
      }
    }

    .ghost-button {
      color: ${e.colorPrimaryText};
      display: inline-flex;
      align-items: center;
      font-size: ${e.fontSizeSM}px;
      cursor: pointer;

      .icon {
        width: ${3*e.sizeUnit}px;
        height: ${3*e.sizeUnit}px;
        font-size: ${e.fontSizeSM}px;
        margin-right: ${e.sizeUnit}px;
      }
    }

    .ghost-button + .ghost-button {
      margin-left: ${4*e.sizeUnit}px;
    }

    .ghost-button:first-child[style*='none'] + .ghost-button {
      margin-left: 0px; /* Remove margin when the first button is hidden */
    }
  `}
`,X={EMAIL_CC_NAME:(0,r.t)("CC recipients"),EMAIL_BCC_NAME:(0,r.t)("BCC recipients"),EMAIL_SUBJECT_NAME:(0,r.t)("Email subject name (optional)"),EMAIL_SUBJECT_ERROR_TEXT:(0,r.t)("Please enter valid text. Spaces alone are not permitted.")},B=({setting:e=null,index:t,onUpdate:a,onRemove:l,onInputChange:o,email_subject:s,defaultSubject:h,setErrorSubject:p})=>{let{method:v,recipients:b,cc:f,bcc:T,options:E}=e||{},[y,N]=(0,i.useState)(b||""),[S,C]=(0,i.useState)([]),[x,O]=(0,i.useState)(!1),[A,I]=(0,i.useState)(!!f),[D,F]=(0,i.useState)(!!T),[k,L]=(0,i.useState)(f||""),[w,z]=(0,i.useState)(T||""),M=(0,u.DP)(),[$,V]=(0,i.useState)(!0),[U,B]=(0,i.useState)([{label:"",options:[]}]),[W,Z]=(0,i.useState)(!1),[K,H]=(0,i.useState)(!0),J=({force:e}={})=>P(function*(){H(!0),(({searchString:e="",types:t=[],exactMatch:a=!1,force:l=!1}={})=>P(function*(){let n=m().encode({searchString:e,types:t,exactMatch:a,force:l}),i=`/api/v1/report/slack_channels/?q=${n}`;return c.A.get({endpoint:i})})())({types:["public_channel","private_channel"],force:e}).then(({json:e})=>{let t,a,{result:l}=e,n=(t=[],a=[],l.forEach(e=>{e.is_private?a.push(e):t.push(e)}),[{label:"Public Channels",options:t.map(e=>({label:`${e.name} ${e.is_member?"":(0,r.t)("(Bot not in channel)")}`,value:e.id,key:e.id})),key:"public"},{label:(0,r.t)("Private Channels (Bot in channel)"),options:a.map(e=>({label:e.name,value:e.id,key:e.id})),key:"private"}]);if(B(n),(0,d.G7)(d.TO.AlertReportSlackV2)){let[e,t]=n;v&&[R.yV.SlackV2,R.yV.Slack].includes(v)&&C((({method:e,recipientValue:t,slackOptions:a})=>{let l=e===R.yV.SlackV2?"value":"label";return t.split(",").map(e=>a.find(t=>t[l].trim().toLowerCase()===e.trim().toLowerCase())).filter(e=>!!e)})({method:v,recipientValue:y,slackOptions:[...e.options,...t.options]}))}}).catch(e=>{Z(!0)}).finally(()=>{V(!1),H(!1)})})();(0,i.useEffect)(()=>{var e;(null==E?void 0:E.some(e=>e===R.yV.Slack||e===R.yV.SlackV2))&&!(null==(e=U[0])?void 0:e.options.length)&&J()},[]);let Q=(0,i.useMemo)(()=>(E||[]).filter(e=>(0,d.G7)(d.TO.AlertReportSlackV2)&&!W&&e===R.yV.SlackV2||(!(0,d.G7)(d.TO.AlertReportSlackV2)||W)&&e===R.yV.Slack||(0,d.G7)(d.TO.AlertReportWebhook)&&e===R.yV.Webhook||e===R.yV.Email).map(e=>({label:e===R.yV.SlackV2?R.yV.Slack:e,value:e})),[E,W]);if(!e)return null;let ee=l=>{let{target:n}=l;N(n.value),a&&a(t,q({},e,{recipients:n.value}))};return b&&y!==b&&N(b),f&&k!==f&&L(f),T&&w!==T&&z(T),(0,n.FD)(G,{children:[(0,n.Y)("div",{className:"inline-container",children:(0,n.FD)(ec,{children:[(0,n.Y)("div",{className:"control-label",children:(0,r.t)("Notification Method")}),(0,n.FD)("div",{className:"input-container",children:[(0,n.Y)(_.A,{ariaLabel:(0,r.t)("Delivery method"),"data-test":"select-delivery-method",labelInValue:!0,onChange:l=>{N(""),L(""),z(""),a&&e&&a(t,q({},e,{method:l.value,recipients:"",cc:"",bcc:""}))},placeholder:(0,r.t)("Select Delivery Method"),options:Q,showSearch:!0,value:Q.find(e=>e.value===v),loading:$}),0!==t&&l?(0,n.Y)("span",{role:"button",tabIndex:0,className:"delete-button",onClick:()=>l(t),children:(0,n.Y)(Y.F.DeleteOutlined,{iconSize:"l"})}):null]})]})}),void 0!==v?(0,n.FD)(n.FK,{children:[v===R.yV.Email?(0,n.Y)("div",{className:"inline-container",children:(0,n.Y)(ec,{children:(0,n.FD)(n.FK,{children:[(0,n.Y)("div",{className:"control-label",children:X.EMAIL_SUBJECT_NAME}),(0,n.Y)("div",{className:`input-container ${x?"error":""}`,children:(0,n.Y)(g.Input,{type:"text",name:"email_subject",value:s,placeholder:h,onChange:e=>{let{value:t}=e.target;o&&o(e);let a=t.length>0&&0===t.trim().length;O(a),p&&p(a)}})}),x&&(0,n.Y)("div",{style:{color:M.colorError,fontSize:3*M.sizeUnit},children:X.EMAIL_SUBJECT_ERROR_TEXT})]})})}):null,v!==R.yV.Webhook?(0,n.Y)("div",{className:"inline-container",children:(0,n.FD)(ec,{children:[(0,n.FD)("div",{className:"control-label",children:[(0,r.t)("%s recipients",v===R.yV.SlackV2?R.yV.Slack:v),(0,n.Y)("span",{className:"required",children:"*"})]}),(0,n.Y)("div",{children:[R.yV.Email,R.yV.Slack].includes(v)?(0,n.FD)(n.FK,{children:[(0,n.Y)("div",{className:"input-container",children:(0,n.Y)(g.Input.TextArea,{name:"To","data-test":"recipients",value:y,onChange:ee})}),(0,n.Y)("div",{className:"input-container",children:(0,n.Y)("div",{className:"helper",children:(0,r.t)('Recipients are separated by "," or ";"')})})]}):(0,n.FD)("div",{className:"input-container",children:[(0,n.Y)(_.A,{ariaLabel:(0,r.t)("Select channels"),mode:"multiple",name:"recipients",value:S,options:U,onChange:l=>{C(l),a&&a(t,q({},e,{recipients:null==l?void 0:l.map(e=>e.value).join(",")}))},allowClear:!0,"data-test":"recipients",loading:K,allowSelectAll:!1,labelInValue:!0}),(0,n.Y)(j.A,{onClick:()=>J({force:!0}),tooltipContent:(0,r.t)("Force refresh Slack channels list"),disabled:K})]})})]})}):(0,n.Y)("div",{className:"inline-container",children:(0,n.FD)(ec,{children:[(0,n.FD)("div",{className:"control-label",children:[(0,r.t)("%s URL",v),(0,n.Y)("span",{className:"required",children:"*"})]}),(0,n.Y)("div",{children:(0,n.Y)("div",{className:"input-container",children:(0,n.Y)(g.Input,{name:"To","data-test":"recipients",value:y,onChange:ee})})})]})}),v===R.yV.Email&&(0,n.FD)(ec,{children:[A&&(0,n.FD)(n.FK,{children:[(0,n.Y)("div",{className:"control-label",children:X.EMAIL_CC_NAME}),(0,n.Y)("div",{className:"input-container",children:(0,n.Y)(g.Input.TextArea,{name:"CC","data-test":"cc",value:k,onChange:l=>{let{target:n}=l;L(n.value),a&&a(t,q({},e,{cc:n.value}))}})}),(0,n.Y)("div",{className:"input-container",children:(0,n.Y)("div",{className:"helper",children:(0,r.t)('Recipients are separated by "," or ";"')})})]}),D&&(0,n.FD)(n.FK,{children:[(0,n.Y)("div",{className:"control-label",children:X.EMAIL_BCC_NAME}),(0,n.Y)("div",{className:"input-container",children:(0,n.Y)(g.Input.TextArea,{name:"BCC","data-test":"bcc",value:w,onChange:l=>{let{target:n}=l;z(n.value),a&&a(t,q({},e,{bcc:n.value}))}})}),(0,n.Y)("div",{className:"input-container",children:(0,n.Y)("div",{className:"helper",children:(0,r.t)('Recipients are separated by "," or ";"')})})]}),(0,n.FD)("div",{className:"ghost-button",children:[(0,n.FD)("span",{className:"ghost-button",role:"button",tabIndex:0,onClick:()=>I(!0),style:{display:A?"none":"inline-flex"},children:[(0,n.Y)(Y.F.MailOutlined,{iconSize:"xs",className:"icon"}),(0,r.t)("Add CC Recipients")]}),(0,n.FD)("span",{className:"ghost-button",role:"button",tabIndex:0,onClick:()=>F(!0),style:{display:D?"none":"inline-flex"},children:[(0,n.Y)(Y.F.MailOutlined,{iconSize:"xs",className:"icon"}),(0,r.t)("Add BCC Recipients")]})]})]})]}):null]})};var W=a(78344);function Z(e,t,a,l,n,i,r){try{var o=e[i](r),s=o.value}catch(e){a(e);return}o.done?t(s):Promise.resolve(s).then(l,n)}function K(){return(K=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var a=arguments[t];for(var l in a)Object.prototype.hasOwnProperty.call(a,l)&&(e[l]=a[l])}return e}).apply(this,arguments)}let H=[o.Y.PivotTable,"table",o.Y.PairedTTest],J=u.I4.span`
  margin: 0 ${({theme:e})=>3*e.sizeUnit}px;
  color: ${({theme:e})=>e.colorSplit};
  font-weight: ${({theme:e})=>e.fontWeightStrong};
  font-size: ${({theme:e})=>e.fontSize}px;
  align-content: center;
`,Q=/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,ee=[R.yV.Email,R.yV.Webhook],et={dashboard:{anchor:""}},ea=[{label:(0,r.t)("< (Smaller than)"),value:"<"},{label:(0,r.t)("> (Larger than)"),value:">"},{label:(0,r.t)("<= (Smaller or equal)"),value:"<="},{label:(0,r.t)(">= (Larger or equal)"),value:">="},{label:(0,r.t)("== (Is equal)"),value:"=="},{label:(0,r.t)("!= (Is not equal)"),value:"!="},{label:(0,r.t)("Not null"),value:"not null"}],el=[{label:(0,r.t)("None"),value:0},{label:(0,r.t)("30 days"),value:30},{label:(0,r.t)("60 days"),value:60},{label:(0,r.t)("90 days"),value:90}],en=[{label:(0,r.t)("Dashboard"),value:"dashboard"},{label:(0,r.t)("Chart"),value:"chart"}],ei={pdf:{label:(0,r.t)("Send as PDF"),value:"PDF"},png:{label:(0,r.t)("Send as PNG"),value:"PNG"},csv:{label:(0,r.t)("Send as CSV"),value:"CSV"},txt:{label:(0,r.t)("Send as text"),value:"TEXT"}},er=(0,h.AH)`
  margin-bottom: 0;
`,eo=(0,h.AH)`
  .inline-container {
    display: flex;
    flex-direction: row;
    align-items: center;

    &.wrap {
      flex-wrap: wrap;
    }

    > div {
      flex: 1 1 auto;
    }
  }
`,es=(0,u.I4)(g.TreeSelect)`
  width: 100%;
`,ed=u.I4.div`
  display: flex;
  align-items: center;
  margin-top: 10px;

  .switch-label {
    margin-left: 10px;
  }
`,ec=u.I4.div`
  ${({theme:e})=>(0,h.AH)`
    flex: 1;
    margin-top: 0px;
    margin-bottom: ${4*e.sizeUnit}px;

    .helper {
      display: block;
      color: ${e.colorTextTertiary};
      font-size: ${e.fontSizeSM}px;
      padding: ${e.sizeUnit}px 0;
      text-align: left;
    }

    .required {
      margin-left: ${e.sizeUnit/2}px;
      color: ${e.colorError};
    }

    .control-label {
      margin-bottom: ${2*e.sizeUnit}px;
      color: ${e.colorText};
      font-size: ${e.fontSize}px;
    }

    .input-container {
      display: flex;
      align-items: center;

      > div {
        width: 100%;
      }
    }

    input,
    textarea {
      flex: 1 1 auto;
    }

    input[disabled] {
      color: ${e.colorTextDisabled};
    }

    textarea {
      height: 300px;
      resize: none;
    }

    input::placeholder,
    textarea::placeholder {
      color: ${e.colorTextPlaceholder};
    }

    textarea,
    input[type='text'],
    input[type='number'] {
      padding: ${e.sizeUnit}px ${2*e.sizeUnit}px;
      border-style: none;
      border: 1px solid ${e.colorBorder};
      border-radius: ${e.borderRadius}px;

      &[name='description'] {
        flex: 1 1 auto;
      }
    }

    .input-label {
      margin-left: 10px;
    }

    .filters {
      margin: ${3*e.sizeUnit}px 0;

      .filters-container {
        display: flex;
        align-items: flex-start;
        margin: ${2*e.sizeUnit}px 0;
      }

      .filters-dash-container {
        display: flex;
        flex-direction: column;
        max-width: 174px;
        flex: 1;
        margin-right: ${4*e.sizeUnit}px;

        .control-label {
          flex: 1;
          margin-bottom: ${2*e.sizeUnit}px;

          .label-with-tooltip {
            margin-right: ${2*e.sizeUnit}px;
          }
        }
      }

      .filters-dash-select {
        flex: 1;
      }

      .filters-dashvalue-container {
        display: flex;
        flex-direction: column;
        flex: 1;
        min-width: 200px;
      }

      .filters-delete {
        display: flex;
        margin-top: ${10*e.sizeUnit}px;
        margin-left: ${4*e.sizeUnit}px;
      }

      .filters-trashcan {
        display: 'flex';
        color: ${e.colorIcon};
      }
      .filters-add-container {
        flex: '.25';
        padding: '${3*e.sizeUnit} 0';

        .filters-add-btn {
          padding: ${2*e.sizeUnit}px;
          color: ${e.colorWhite};
        }
      }
    }
  `}
`,eu=u.I4.div`
  ${({theme:e})=>(0,h.AH)`
    color: ${e.colorPrimaryText};
    cursor: pointer;

    i {
      margin-right: ${2*e.sizeUnit}px;
    }

    &.disabled {
      color: ${e.colorTextDisabled};
      cursor: default;
    }
  `}
`,eh=u.I4.div`
  .inline-container .input-container {
    margin-left: 0;
  }
`,ep=e=>(0,h.AH)`
  margin-right: ${3*e.sizeUnit}px;
`,em={GENERAL_TITLE:(0,r.t)("General information"),ALERT_CONDITION_TITLE:(0,r.t)("Alert condition"),ALERT_CONTENTS_TITLE:(0,r.t)("Alert contents"),REPORT_CONTENTS_TITLE:(0,r.t)("Report contents"),SCHEDULE_TITLE:(0,r.t)("Schedule"),NOTIFICATION_TITLE:(0,r.t)("Notification method"),NAME_ERROR_TEXT:(0,r.t)("name"),OWNERS_ERROR_TEXT:(0,r.t)("owners"),CONTENT_ERROR_TEXT:(0,r.t)("content type"),DATABASE_ERROR_TEXT:(0,r.t)("database"),SQL_ERROR_TEXT:(0,r.t)("sql"),ALERT_CONDITION_ERROR_TEXT:(0,r.t)("alert condition"),CRONTAB_ERROR_TEXT:(0,r.t)("crontab"),WORKING_TIMEOUT_ERROR_TEXT:(0,r.t)("working timeout"),RECIPIENTS_ERROR_TEXT:(0,r.t)("recipients"),EMAIL_SUBJECT_ERROR_TEXT:(0,r.t)("email subject"),EMAIL_VALIDATION_ERROR_TEXT:(0,r.t)("invalid email"),ERROR_TOOLTIP_MESSAGE:(0,r.t)("Not all required fields are complete. Please provide the following:"),NATIVE_FILTER_COLUMN_ERROR_TEXT:(0,r.t)("Native filter column is required"),NATIVE_FILTER_NO_VALUES_ERROR_TEXT:(0,r.t)("Native filter values has no values")},ev=({status:e="active",onClick:t})=>"hidden"===e?null:(0,n.FD)(eu,{className:e,onClick:()=>{"disabled"!==e&&t()},children:[(0,n.Y)(Y.F.PlusOutlined,{iconSize:"m"}),"active"===e?(0,r.t)("Add another notification method"):(0,r.t)("Add delivery method")]}),eb=(0,b.Ay)(({addDangerToast:e,onAdd:t,onHide:a,show:l,alert:o=null,isReport:p=!1,addSuccessToast:b})=>{var L,z,M,$,j,U,P,q,G,X;let eu=(0,u.DP)(),eb=(0,s.a)().get("filter.dateFilterControl"),ef=null!=eb?eb:F.Ay,eg=(0,I.d4)(e=>e.user),e_=(0,O.B)(),eT=(null==e_?void 0:e_.ALERT_REPORTS_NOTIFICATION_METHODS)||ee,[eE,ey]=(0,i.useState)(!0),[eN,eS]=(0,i.useState)(),[eC,ex]=(0,i.useState)(!0),[eO,eR]=(0,i.useState)("dashboard"),[eA,eI]=(0,i.useState)("PNG"),[eD,eF]=(0,i.useState)(!1),[eY,ek]=(0,i.useState)(!1);(0,i.useEffect)(()=>{ek("PNG"===eA)},[eA]);let[eL,ew]=(0,i.useState)(!1),[ez,eM]=(0,i.useState)([]),[e$,eV]=(0,i.useState)([]),[ej,eU]=(0,i.useState)([]),[eP,eq]=(0,i.useState)([]),[eG,eX]=(0,i.useState)([]),[eB,eW]=(0,i.useState)({}),[eZ,eK]=(0,i.useState)([{nativeFilterId:null,filterName:"",filterType:"",columnLabel:"",columnName:"",filterValues:[]}]),[eH,eJ]=(0,i.useState)({[R.Z_.General]:{hasErrors:!1,name:em.GENERAL_TITLE,errors:[]},[R.Z_.Content]:{hasErrors:!1,name:p?em.REPORT_CONTENTS_TITLE:em.ALERT_CONTENTS_TITLE,errors:[]},[R.Z_.Alert]:{hasErrors:!1,name:em.ALERT_CONDITION_TITLE,errors:[]},[R.Z_.Schedule]:{hasErrors:!1,name:em.SCHEDULE_TITLE,errors:[]},[R.Z_.Notification]:{hasErrors:!1,name:em.NOTIFICATION_TITLE,errors:[]}}),[eQ,e0]=(0,i.useState)(""),e1=(e,t)=>{eJ(a=>K({},a,{[e]:{hasErrors:t.length>0,name:a[e].name,errors:t}}))},[e2,e4]=(0,i.useState)(""),e3=p?"report":"alert",e5=null!==o,e6=(0,d.G7)(d.TO.AlertsAttachReports)||p,e8=(0,d.G7)(d.TO.AlertReportTabs),e9=(0,d.G7)(d.TO.AlertReportsFilter),[e7,te]=(0,i.useState)("active"),[tt,ta]=(0,i.useState)([]),[tl,tn]=(0,i.useState)(""),[ti,tr]=(0,i.useState)(!1),{ALERT_REPORTS_DEFAULT_WORKING_TIMEOUT:to,ALERT_REPORTS_DEFAULT_CRON_VALUE:ts,ALERT_REPORTS_DEFAULT_RETENTION:td}=(0,I.d4)(e=>{var t,a,l,n;let i=null==(t=e.common)?void 0:t.conf;return{ALERT_REPORTS_DEFAULT_WORKING_TIMEOUT:null!=(a=null==i?void 0:i.ALERT_REPORTS_DEFAULT_WORKING_TIMEOUT)?a:3600,ALERT_REPORTS_DEFAULT_CRON_VALUE:null!=(l=null==i?void 0:i.ALERT_REPORTS_DEFAULT_CRON_VALUE)?l:"0 0 * * *",ALERT_REPORTS_DEFAULT_RETENTION:null!=(n=null==i?void 0:i.ALERT_REPORTS_DEFAULT_RETENTION)?n:90}}),tc={active:!0,creation_method:"alerts_reports",crontab:ts,extra:et,log_retention:td,working_timeout:to,name:"",owners:[],recipients:[],sql:"",email_subject:"",validator_config_json:{},validator_type:"",force_screenshot:!1,grace_period:void 0},tu=(e,t,a,l="filter_select",n=[])=>{var i;return(i=function*(){if("filter_time"===l)return;let i={formData:{datasource:`${a}__table`,groupby:[t],metrics:["count"],row_limit:1e3,showSearch:!0,viz_type:l,type:"NATIVE_FILTER",dashboardId:e,adhoc_filters:n},force:!1,ownState:{}};return yield(0,D.getChartDataRequest)(i).then(e=>{let a=e.json.result[0].data,n=a;return"filter_timecolumn"===l&&(n=a.filter(e=>2===e.dtype)),n.map(e=>"filter_timegrain"===l?{value:e.duration,label:e.name}:"filter_timecolumn"===l?{value:e.column_name,label:e.verbose_name||e.column_name}:{value:e[t],label:e[t]})})},function(){var e=this,t=arguments;return new Promise(function(a,l){var n=i.apply(e,t);function r(e){Z(n,a,l,r,o,"next",e)}function o(e){Z(n,a,l,r,o,"throw",e)}r(void 0)})})()},th=e=>eG.filter(t=>!eZ.some((a,l)=>a.nativeFilterId===t.value&&l!==e)),tp=(e,t)=>{let a=[...tt];a[e]=t,tt[e].method!==t.method?(tt[e]=t,ta(tt.filter((t,a)=>a<=e)),tt.length-1>e&&te("active"),void 0!==t.method&&"hidden"!==e7&&te("active")):ta(a)},tm=e=>{let t=tt.slice();t.splice(e,1),ta(t),te("active")},tv=e=>{eS(t=>{var a;let l=null==t||null==(a=t.extra)?void 0:a.dashboard,n={dashboard:K({},l,{anchor:e})};return K({},t,{extra:n})})},{state:{loading:tb,resource:tf,error:tg},fetchResource:t_,createResource:tT,updateResource:tE,clearError:ty}=(0,v.fn)("report",(0,r.t)("report"),e),tN=()=>{ty(),ex(!0),a(),ta([]),eS(K({},tc)),te("active")},tS=(0,i.useMemo)(()=>(e="",t,a)=>{let l=m().encode({filter:e,page:t,page_size:a});return c.A.get({endpoint:`/api/v1/report/related/created_by?q=${l}`}).then(e=>({data:e.json.result.map(e=>({value:e.value,label:e.text})),totalCount:e.json.count}))},[]),tC=(0,i.useCallback)(e=>{let t,a=e||(null==eN?void 0:eN.database);return!a||a.label?null:(ez.forEach(e=>{(e.value===a.value||e.value===a.id)&&(t=e)}),t)},[null==eN?void 0:eN.database,ez]),tx=(e,t)=>{eS(a=>K({},a,{[e]:t}))},tO=(0,i.useMemo)(()=>(e="",t,a)=>{let l=m().encode({filter:e,page:t,page_size:a});return c.A.get({endpoint:`/api/v1/report/related/database?q=${l}`}).then(e=>{let t=e.json.result.map(e=>({value:e.value,label:e.text}));return eM(t),{data:t,totalCount:e.json.count}})},[]),tR=null==eN?void 0:eN.dashboard;(0,i.useEffect)(()=>{e8&&(null==tR?void 0:tR.value)&&c.A.get({endpoint:`/api/v1/dashboard/${tR.value}/tabs`}).then(e=>{var t,a,l;let{tab_tree:n,all_tabs:i,native_filters:r}=e.json.result,o=n.map(e=>e.value);o.length>1&&n.push({title:"All Tabs",value:JSON.stringify(o)}),eq(n),eW(r),e5&&r.all&&(l=r.all,eZ.map(e=>{var t,a;if(!e.nativeFilterId)return;let n=l.filter(t=>t.id===e.nativeFilterId)[0],{datasetId:i}=n.targets[0],r=n.name,o=(null==(t=n.targets[0].column)?void 0:t.name)||r,s=null==eN||null==(a=eN.dashboard)?void 0:a.value,{filterType:d}=n;if("filter_time"!==d)return tu(s,o,i,d).then(t=>{eK(a=>a.map(a=>a.nativeFilterId===e.nativeFilterId?K({},a,{filterType:d,filterName:r,optionFilterValues:t}):a))})}),eX(r.all.map(e=>({value:e.id,label:e.name}))));let s=null==eN||null==(a=eN.extra)||null==(t=a.dashboard)?void 0:t.anchor;if(s)try{let e=JSON.parse(s);if(Array.isArray(e)||eX(r[s].map(e=>({value:e.id,label:e.name}))),Array.isArray(e))e.every(e=>e in i)||tv(void 0);else throw Error("Parsed value is not an array")}catch(e){s in i||tv(void 0)}else r.all&&eX(r.all.map(e=>({value:e.id,label:e.name})))}).catch(t=>{e((0,r.t)("There was an error retrieving dashboard tabs."))})},[tR,e8,null==eN?void 0:eN.extra,e]);let tA=(null==eN?void 0:eN.database)&&!eN.database.label;(0,i.useEffect)(()=>{tA&&tx("database",tC())},[tA,tC]);let tI=(0,i.useMemo)(()=>(e="",t,a)=>{let l=m().encode_uri({filter:e,page:t,page_size:a});return c.A.get({endpoint:`/api/v1/report/related/dashboard?q=${l}`}).then(e=>{let t=e.json.result.map(e=>({value:e.value,label:e.text}));return eV(t),{data:t,totalCount:e.json.count}})},[]),tD=(0,i.useCallback)(e=>{let t,a=e||(null==eN?void 0:eN.chart);return!a||a.label?null:(ej.forEach(e=>{(e.value===a.value||e.value===a.id)&&(t=e)}),t)},[ej,null==eN?void 0:eN.chart]),tF=(null==eN?void 0:eN.chart)&&!(null==eN?void 0:eN.chart.label);(0,i.useEffect)(()=>{tF&&tx("chart",tD())},[tD,tF]);let tY=(0,i.useMemo)(()=>(e="",t,a)=>{let l=m().encode_uri({filter:e,page:t,page_size:a});return c.A.get({endpoint:`/api/v1/report/related/chart?q=${l}`}).then(e=>{let t=e.json.result.map(e=>({value:e.value,label:e.text}));return eU(t),{data:t,totalCount:e.json.count}})},[]),tk=()=>{var e,t;let a=null==eN||null==(e=eN.chart)?void 0:e.label,l=null==eN||null==(t=eN.dashboard)?void 0:t.label;if(!(null==eN?void 0:eN.name))return void tn("");switch(eO){case R.cM.Chart:tn(`${null==eN?void 0:eN.name}: ${a||""}`);break;case R.cM.Dashboard:tn(`${null==eN?void 0:eN.name}: ${l||""}`);break;default:tn("")}},tL=e=>{let{target:{type:t,value:a,name:l}}=e;tx(l,"number"===t?parseInt(a,10)||null:a),"name"===l&&tk()},tw=()=>{eK([...eZ,{nativeFilterId:null,columnLabel:"",columnName:"",filterValues:[]}])},tz=e=>{let{target:t}=e,a=+t.value;0===a?tx(t.name,void 0):tx(t.name,a?Math.max(a,1):a)},tM=(e,t)=>{let a;a="string"==typeof t?[t]:t,eK(eZ.map((t,l)=>l===e?K({},t,{filterValues:a}):t))};(0,i.useEffect)(()=>{e5&&(!(null==eN?void 0:eN.id)||(null==o?void 0:o.id)!==eN.id||eC&&l)?(null==o?void 0:o.id)===null||tb||tg||t_(o.id||0):!e5&&(!eN||eN.id||eC&&l)&&(eS(K({},tc,{owners:eg?[{value:eg.userId,label:`${eg.firstName} ${eg.lastName}`}]:[]})),ta([{recipients:"",cc:"",bcc:"",options:eT,method:R.yV.Email}]),te("active"))},[o]),(0,i.useEffect)(()=>{if(tf){var e,t;let a,l;(null==(t=tf.extra)||null==(e=t.dashboard)?void 0:e.nativeFilters)&&eK(tf.extra.dashboard.nativeFilters);let n=(tf.recipients||[]).map(e=>{let t="string"==typeof e.recipient_config_json?JSON.parse(e.recipient_config_json):{};return{method:e.type,recipients:t.target||e.recipient_config_json,options:eT,cc:t.ccTarget||"",bcc:t.bccTarget||""}});ta(n),te(n.length===eT.length?"hidden":"active"),eR(tf.chart?R.cM.Chart:R.cM.Dashboard),eI(tf.report_format||"PNG");let i="string"==typeof tf.validator_config_json?JSON.parse(tf.validator_config_json):tf.validator_config_json;ew("not null"===tf.validator_type),tf.chart&&e4(tf.chart.viz_type),eF(tf.force_screenshot),eS(K({},tf,{chart:tf.chart?tD(tf.chart)||{value:tf.chart.id,label:tf.chart.slice_name}:void 0,dashboard:tf.dashboard?((l=tf.dashboard||(null==eN?void 0:eN.dashboard))&&!l.label?(e$.forEach(e=>{(e.value===l.value||e.value===l.id)&&(a=e)}),a):null)||{value:tf.dashboard.id,label:tf.dashboard.dashboard_title}:void 0,database:tf.database?tC(tf.database)||{value:tf.database.id,label:tf.database.database_name}:void 0,owners:((null==o?void 0:o.owners)||[]).map(e=>({value:e.value||e.id,label:e.label||`${e.first_name} ${e.last_name}`})),validator_config_json:"not null"===tf.validator_type?{op:"not null"}:i}))}},[tf]);let t$=eN||{};(0,i.useEffect)(()=>{var e,t,a,l,n,i;let r,o,s,d,c;r=[],(null==eN||null==(e=eN.name)?void 0:e.length)||r.push(em.NAME_ERROR_TEXT),(null==eN||null==(t=eN.owners)?void 0:t.length)||r.push(em.OWNERS_ERROR_TEXT),e1(R.Z_.General,r),o=[],eO===R.cM.Dashboard&&(null==eN?void 0:eN.dashboard)||eO===R.cM.Chart&&(null==eN?void 0:eN.chart)||o.push(em.CONTENT_ERROR_TEXT),eZ.forEach(e=>{let t=!e.columnName||""===e.columnName,a=!e.filterValues||0===e.filterValues.length;t&&a||(t&&o.push(em.NATIVE_FILTER_COLUMN_ERROR_TEXT),a&&o.push(em.NATIVE_FILTER_NO_VALUES_ERROR_TEXT))}),e1(R.Z_.Content,o),p||(s=[],(null==eN?void 0:eN.database)||s.push(em.DATABASE_ERROR_TEXT),(null==eN||null==(a=eN.sql)?void 0:a.length)||s.push(em.SQL_ERROR_TEXT),(eL||(null==eN||null==(l=eN.validator_config_json)?void 0:l.op))&&(eL||(null==eN||null==(n=eN.validator_config_json)?void 0:n.threshold)!==void 0)||s.push(em.ALERT_CONDITION_ERROR_TEXT),e1(R.Z_.Alert,s)),d=[],(null==eN||null==(i=eN.crontab)?void 0:i.length)||d.push(em.CRONTAB_ERROR_TEXT),(null==eN?void 0:eN.working_timeout)||d.push(em.WORKING_TIMEOUT_ERROR_TEXT),e1(R.Z_.Schedule,d),c=[],(()=>{if(!tt.length)return!1;let e=!1;return tt.forEach(t=>{var a;t.method&&(null==(a=t.recipients)?void 0:a.length)&&(e=!0)}),e})()?(()=>{if(!tt.length)return!0;let e=e=>!e||e.split(/[,;]/).every(e=>Q.test(e.trim()));return tt.every(t=>{if(t.method&&"Email"===t.method){var a;return(!(null==(a=t.recipients)?void 0:a.length)||e(t.recipients))&&(!t.cc||e(t.cc))&&(!t.bcc||e(t.bcc))}return!0})})()||c.push(em.EMAIL_VALIDATION_ERROR_TEXT):c.push(em.RECIPIENTS_ERROR_TEXT),ti&&c.push(em.EMAIL_SUBJECT_ERROR_TEXT),e1(R.Z_.Notification,c),tk()},[t$.name,t$.owners,t$.database,t$.sql,t$.validator_config_json,t$.crontab,t$.working_timeout,t$.dashboard,t$.chart,eO,eZ,tt,eL,ti]),(0,i.useEffect)(()=>{let e,t=[R.Z_.General,R.Z_.Content,p?void 0:R.Z_.Alert,R.Z_.Schedule,R.Z_.Notification].some(e=>e&&eH[e].hasErrors);e0(t?(e=[],Object.values(eH).forEach(t=>{if(t.hasErrors){let a=`${t.name}: `;e.push(a+t.errors.join(", "))}}),(0,n.FD)("div",{children:[em.ERROR_TOOLTIP_MESSAGE,(0,n.Y)(W.B,{dataSource:e,renderItem:e=>(0,n.FD)(W.B.Item,{css:e=>(0,h.AH)`
              &&& {
                color: ${e.colorWhite};
              }
            `,compact:!0,children:["• ",e]}),size:"small",split:!1})]})):""),ey(t)},[eH]);let tV=(0,i.useMemo)(()=>eT.reduce((e,t)=>e.some(e=>e.includes("slack"))&&t.toLowerCase().includes("slack")?e:[...e,t.toLowerCase()],[]).length,[eT]);eC&&l&&ex(!1);let tj=e=>{tr(e)};return(0,n.Y)(k.xQ,{show:l,onHide:tN,onSave:()=>{var e,a,l,n;let i=[];tt.forEach(e=>{e.method&&e.recipients.length&&i.push({recipient_config_json:{target:e.recipients,ccTarget:e.cc,bccTarget:e.bcc},type:e.method})});let o=eO===R.cM.Chart&&!p;if(null==eN||null==(e=eN.extra)?void 0:e.dashboard){let e=eZ.filter(e=>{let t=e.filterName&&""!==e.filterName.trim(),a=e.filterValues&&e.filterValues.length>0;return t||a});eN.extra.dashboard.nativeFilters=e.map(({columnName:e,columnLabel:t,nativeFilterId:a,filterValues:l,filterType:n,filterName:i})=>({filterName:i,filterType:n,columnName:e,columnLabel:t,nativeFilterId:a,filterValues:l}))}let s=K({},eN,{type:p?"Report":"Alert",force_screenshot:o||eD,validator_type:eL?"not null":"operator",validator_config_json:eL?{}:null==eN?void 0:eN.validator_config_json,chart:eO===R.cM.Chart?null==eN||null==(a=eN.chart)?void 0:a.value:null,dashboard:eO===R.cM.Dashboard?null==eN||null==(l=eN.dashboard)?void 0:l.value:null,custom_width:eY?null==eN?void 0:eN.custom_width:void 0,database:null==eN||null==(n=eN.database)?void 0:n.value,owners:((null==eN?void 0:eN.owners)||[]).map(e=>e.value||e.id),recipients:i,report_format:eA||"PNG",extra:eO===R.cM.Dashboard?null==eN?void 0:eN.extra:{}});if(s.recipients&&!s.recipients.length&&delete s.recipients,s.context_markdown="string",e5){if(null==eN?void 0:eN.id){let e=eN.id;delete s.id,delete s.created_by,delete s.last_eval_dttm,delete s.last_state,delete s.last_value,delete s.last_value_row_json,tE(e,s).then(e=>{e&&(b((0,r.t)("%s updated",s.type)),t&&t(),tN())})}}else eN&&tT(s).then(e=>{e&&(b((0,r.t)("%s updated",s.type)),t&&t(e),tN())})},saveDisabled:eE,saveText:e5?(0,r.t)("Save"):(0,r.t)("Add"),errorTooltip:eQ,title:(()=>{let e;switch(!0){case e5&&p:e=(0,r.t)("Edit report");break;case e5:e=(0,r.t)("Edit alert");break;case p:e=(0,r.t)("Add report");break;default:e=(0,r.t)("Add alert")}return e})(),isEditMode:e5,width:500,wrapProps:{"data-test":"alert-report-modal"},children:(0,n.Y)("div",{css:eo,children:(0,n.Y)(T.S,{expandIconPosition:"end",defaultActiveKey:"general",accordion:!0,modalMode:!0,items:[{key:"general",label:(0,n.Y)(E.s,{title:em.GENERAL_TITLE,subtitle:(0,r.t)("Set up basic details, such as name and description."),validateCheckStatus:!eH[R.Z_.General].hasErrors,testId:"general-information-panel"}),children:(0,n.FD)("div",{className:"header-section",children:[(0,n.Y)(k.Gk,{label:p?(0,r.t)("Report name"):(0,r.t)("Alert name"),required:!0,children:(0,n.Y)(g.Input,{name:"name",placeholder:p?(0,r.t)("Enter report name"):(0,r.t)("Enter alert name"),value:eN?eN.name:"",onChange:tL})}),(0,n.Y)(k.Gk,{label:(0,r.t)("Owners"),required:!0,children:(0,n.Y)(y.A,{ariaLabel:(0,r.t)("Owners"),allowClear:!0,name:"owners",mode:"multiple",placeholder:(0,r.t)("Select owners"),value:(null==eN?void 0:eN.owners)||[],options:tS,onChange:e=>{tx("owners",e||[])},"data-test":"owners-select"})}),(0,n.Y)(k.Gk,{label:(0,r.t)("Description"),children:(0,n.Y)(g.Input,{name:"description",value:eN&&eN.description||"",placeholder:(0,r.t)("Include description to be sent with %s",e3),onChange:tL})}),(0,n.FD)(ed,{children:[(0,n.Y)(g.Switch,{checked:!!eN&&eN.active,defaultChecked:!0,onChange:e=>{tx("active",e)}}),(0,n.Y)("div",{className:"switch-label",children:p?(0,r.t)("Report is active"):(0,r.t)("Alert is active")})]})]})},...p?[]:[{key:"condition",label:(0,n.Y)(E.s,{title:em.ALERT_CONDITION_TITLE,subtitle:(0,r.t)("Define the database, SQL query, and triggering conditions for alert."),validateCheckStatus:!eH[R.Z_.Alert].hasErrors,testId:"alert-condition-panel"}),children:(0,n.FD)("div",{children:[(0,n.FD)(ec,{children:[(0,n.FD)("div",{className:"control-label",children:[(0,r.t)("Database"),(0,n.Y)("span",{className:"required",children:"*"})]}),(0,n.Y)("div",{className:"input-container",children:(0,n.Y)(y.A,{ariaLabel:(0,r.t)("Database"),name:"source",placeholder:(0,r.t)("Select database"),value:(null==eN||null==(L=eN.database)?void 0:L.label)&&(null==eN||null==(z=eN.database)?void 0:z.value)?{value:eN.database.value,label:eN.database.label}:void 0,options:tO,onChange:e=>{tx("database",e||[])}})})]}),(0,n.FD)(ec,{children:[(0,n.FD)("div",{className:"control-label",children:[(0,r.t)("SQL Query"),(0,n.Y)(N.I,{tooltip:(0,r.t)('The result of this query must be a value capable of numeric interpretation e.g. 1, 1.0, or "1" (compatible with Python\'s float() function).')}),(0,n.Y)("span",{className:"required",children:"*"})]}),(0,n.Y)(x.A,{name:"sql",language:"sql",offerEditInModal:!1,minLines:15,maxLines:15,onChange:e=>{tx("sql",e||"")},readOnly:!1,initialValue:null==tf?void 0:tf.sql},null==eN?void 0:eN.id)]}),(0,n.FD)("div",{className:"inline-container wrap",css:(0,h.AH)`
                            gap: ${eu.sizeUnit}px;
                          `,children:[(0,n.FD)(ec,{css:er,children:[(0,n.FD)("div",{className:"control-label",css:ep,children:[(0,r.t)("Trigger Alert If..."),(0,n.Y)("span",{className:"required",children:"*"})]}),(0,n.Y)("div",{className:"input-container",children:(0,n.Y)(_.A,{ariaLabel:(0,r.t)("Condition"),onChange:e=>{var t;ew("not null"===e),tx("validator_config_json",{op:e,threshold:eN?null==(t=eN.validator_config_json)?void 0:t.threshold:void 0})},placeholder:(0,r.t)("Condition"),value:(null==eN||null==(M=eN.validator_config_json)?void 0:M.op)||void 0,options:ea})})]}),(0,n.FD)(ec,{css:er,children:[(0,n.FD)("div",{className:"control-label",children:[(0,r.t)("Value")," ",!eL&&(0,n.Y)("span",{className:"required",children:"*"})]}),(0,n.Y)("div",{className:"input-container",children:(0,n.Y)(g.InputNumber,{disabled:eL,type:"number",name:"threshold",value:(null==eN||null==($=eN.validator_config_json)?void 0:$.threshold)===void 0||eL?"":eN.validator_config_json.threshold,min:0,placeholder:(0,r.t)("Value"),onChange:e=>{var t;tx("validator_config_json",{op:eN?null==(t=eN.validator_config_json)?void 0:t.op:void 0,threshold:e})}})})]})]})]})}],{key:"contents",label:(0,n.Y)(E.s,{title:p?em.REPORT_CONTENTS_TITLE:em.ALERT_CONTENTS_TITLE,subtitle:(0,r.t)("Customize data source, filters, and layout."),validateCheckStatus:!eH[R.Z_.Content].hasErrors,testId:"contents-panel"}),children:(0,n.FD)(n.FK,{children:[(0,n.FD)(ec,{children:[(0,n.FD)("div",{className:"control-label",children:[(0,r.t)("Content type"),(0,n.Y)("span",{className:"required",children:"*"})]}),(0,n.Y)(_.A,{ariaLabel:(0,r.t)("Select content type"),onChange:e=>{eF(!1),eR(e)},value:eO,options:en,placeholder:(0,r.t)("Select content type")})]}),(0,n.Y)(ec,{children:eO===R.cM.Chart?(0,n.FD)(n.FK,{children:[(0,n.FD)("div",{className:"control-label",children:[(0,r.t)("Select chart"),(0,n.Y)("span",{className:"required",children:"*"})]}),(0,n.Y)(y.A,{ariaLabel:(0,r.t)("Chart"),name:"chart",value:(null==eN||null==(j=eN.chart)?void 0:j.label)&&(null==eN||null==(U=eN.chart)?void 0:U.value)?{value:eN.chart.value,label:eN.chart.label}:void 0,options:tY,onChange:e=>{c.A.get({endpoint:`/api/v1/chart/${e.value}`}).then(e=>e4(e.json.result.viz_type)),tx("chart",e||void 0),tx("dashboard",null)},placeholder:(0,r.t)("Select chart to use")})]}):(0,n.FD)(n.FK,{children:[(0,n.FD)("div",{className:"control-label",children:[(0,r.t)("Select dashboard"),(0,n.Y)("span",{className:"required",children:"*"})]}),(0,n.Y)(y.A,{ariaLabel:(0,r.t)("Dashboard"),name:"dashboard",value:(null==eN||null==(P=eN.dashboard)?void 0:P.label)&&(null==eN||null==(q=eN.dashboard)?void 0:q.value)?{value:eN.dashboard.value,label:eN.dashboard.label}:void 0,options:tI,onChange:e=>{tx("dashboard",e||void 0),tx("chart",null),e8&&(eq([]),eX([]),tv("")),e9&&eK([{filterName:"",filterType:"",nativeFilterId:null,columnLabel:"",columnName:"",filterValues:[]}])},placeholder:(0,r.t)("Select dashboard to use")})]})}),(0,n.Y)(ec,{css:["PDF","TEXT","CSV"].includes(eA)&&er,children:e6&&(0,n.FD)(n.FK,{children:[(0,n.FD)("div",{className:"control-label",children:[(0,r.t)("Content format"),(0,n.Y)("span",{className:"required",children:"*"})]}),(0,n.Y)(_.A,{ariaLabel:(0,r.t)("Select format"),onChange:e=>{eI(e)},value:eA,options:eO===R.cM.Dashboard?["pdf","png"].map(e=>ei[e]):H.includes(e2)?Object.values(ei):["pdf","png","csv"].map(e=>ei[e]),placeholder:(0,r.t)("Select format")})]})}),e8&&eO===R.cM.Dashboard&&(0,n.Y)(ec,{children:(0,n.FD)(n.FK,{children:[(0,n.Y)("div",{className:"control-label",children:(0,r.t)("Select tab")}),(0,n.Y)(es,{disabled:(null==eP?void 0:eP.length)===0,treeData:eP,value:null==eN||null==(X=eN.extra)||null==(G=X.dashboard)?void 0:G.anchor,onSelect:tv,placeholder:(0,r.t)("Select a tab")})]})}),e9&&eO===R.cM.Dashboard&&(0,n.Y)(ec,{children:(0,n.Y)(S.l,{className:"filters",name:"form",autoComplete:"off",children:(0,n.Y)(S.l.List,{name:"filters",initialValue:eZ,children:(t,{add:a,remove:l})=>(0,n.FD)("div",{children:[t.map(({key:t,name:a})=>{var i,o;return(0,n.FD)("div",{className:"filters-container",children:[(0,n.FD)("div",{className:"filters-dash-container",children:[(0,n.FD)("div",{className:"control-label",children:[(0,n.Y)("span",{className:"label-with-tooltip",children:(0,r.t)("Dashboard Filter")}),(0,n.Y)(N.I,{tooltip:(0,r.t)("Choose from existing dashboard filters and select a value to refine your report results.")})]}),(0,n.Y)(_.A,{disabled:(null==eG?void 0:eG.length)<1&&!(null==(i=eZ[a])?void 0:i.filterName),ariaLabel:(0,r.t)("Select Filter"),placeholder:(0,r.t)("Select Filter"),value:null==(o=eZ[a])?void 0:o.nativeFilterId,options:th(a),onChange:t=>((t,a)=>{var l;let n;if(!a||"undefined"===a||"null"===a)return;let i=Object.values(eB).flat().filter(e=>e.id===a)[0],{filterType:o,adhoc_filters:s}=i;if(eZ.some(e=>e.nativeFilterId===a))return void e((0,r.t)("This filter already exist on the report"));let d=i.name;n="filter_time"===o||"filter_timecolumn"===o||"filter_timegrain"===o?i.name:i.targets[0].column.name;let c=i.targets[0].datasetId||null,u=eG.filter(e=>e.value===a)[0].label,h=null==eN||null==(l=eN.dashboard)?void 0:l.value,p={formData:{datasource:`${c}__table`,groupby:[n],metrics:["count"],row_limit:1e3,showSearch:!0,viz_type:"filter_select",type:"NATIVE_FILTER",dashboardId:h,adhoc_filters:s},force:!1,ownState:{}};if("filter_time"===o||"filter_timecolumn"===o||"filter_timegrain"===o){tu(h,n,c,o,s).then(e=>{eK(eZ.map((l,i)=>i===t?K({},l,{filterName:d,filterType:o,nativeFilterId:a,columnLabel:u,columnName:n,optionFilterValues:e,filterValues:[]}):l))}),eK(eZ.map((e,l)=>l===t?K({},e,{filterName:d,filterType:o,nativeFilterId:a,columnLabel:u,columnName:n,optionFilterValues:[],filterValues:[]}):e));return}(0,D.getChartDataRequest)(p).then(e=>{let l=e.json.result[0].data.map(e=>({value:e[n],label:e[n]}));eK(eZ.map((e,i)=>i===t?K({},e,{filterName:d,filterType:o,nativeFilterId:a,columnLabel:u,columnName:n,optionFilterValues:l,filterValues:[]}):e))})})(a,String(t)),onClear:()=>{let e=[...eZ];e[a]={nativeFilterId:null,columnLabel:"",columnName:"",filterName:"",filterValues:[]},eK(e)},css:(0,h.AH)`
                                        flex: 1;
                                      `,oneLine:!0,allowClear:!0})]}),(0,n.FD)("div",{className:"filters-dashvalue-container",children:[(0,n.Y)("div",{className:"control-label",children:(0,r.t)("Value")}),((e,t)=>{if(!e)return null;let{filterType:a,filterValues:l}=e,i="multiple";if("filter_time"===a)return(0,n.Y)(ef,{name:"time_range",onChange:t=>{eK(eZ.map(a=>e.nativeFilterId===a.nativeFilterId?K({},a,{filterValues:[t]}):a))},value:null==l?void 0:l[0]});if("filter_range"===a){let t=null==l?void 0:l[0],a=null==l?void 0:l[1];return(0,n.FD)("div",{children:[(0,n.FD)("div",{className:"inline-container",children:[(0,n.Y)(g.InputNumber,{value:t,onChange:t=>{eK(eZ.map(a=>a.nativeFilterId===e.nativeFilterId?K({},a,{filterValues:[t,null==l?void 0:l[1]]}):a))}}),(0,n.Y)(J,{children:"-"}),(0,n.Y)(g.InputNumber,{value:a,onChange:t=>{eK(eZ.map(a=>a.nativeFilterId===e.nativeFilterId?K({},a,{filterValues:[null==l?void 0:l[0],t]}):a))}})]}),(0,n.Y)(A.Mo,{status:"help",children:(0,r.t)("Enter minimum and maximum values for the range filter")})]})}return("filter_timegrain"===a||"filter_timecolumn"===a)&&(i="single"),(0,n.Y)(_.A,{ariaLabel:(0,r.t)("Select Value"),placeholder:(0,r.t)("Select Value"),disabled:!(null==e?void 0:e.optionFilterValues),value:null==e?void 0:e.filterValues,options:(null==e?void 0:e.optionFilterValues)||[],onChange:e=>tM(t,e),mode:i,onClear:()=>{tM(t,[])},allowClear:!0})})(eZ[a],a)]}),(0!==a||e5)&&(0,n.Y)("div",{className:"filters-delete",children:(0,n.Y)(Y.F.DeleteOutlined,{iconSize:"xl",className:"filters-trashcan",onClick:()=>{let e;(e=eZ||[]).splice(a,1),eK(e),l(a)}})})]},t)}),(0,n.Y)("div",{className:"filters-add-container",children:th().length>0&&(0,n.FD)("a",{className:"filters-add-btn",role:"button",tabIndex:0,onClick:()=>{tw(),a()},onKeyDown:e=>{("Enter"===e.key||" "===e.key)&&(tw(),a())},children:["+ ",(0,r.t)("Apply another dashboard filter")]})})]})})})}),eY&&(0,n.FD)(ec,{css:!p&&eO===R.cM.Chart&&er,children:[(0,n.Y)("div",{className:"control-label",children:(0,r.t)("Screenshot width")}),(0,n.Y)("div",{className:"input-container",children:(0,n.Y)(g.InputNumber,{type:"number",name:"custom_width",value:(null==eN?void 0:eN.custom_width)||void 0,min:600,max:2400,placeholder:(0,r.t)("Input custom width in pixels"),onChange:e=>{tx("custom_width",null==e||"string"==typeof e&&Number.isNaN(Number(e))?null:Number(e))}})})]}),(p||eO===R.cM.Dashboard)&&(0,n.Y)("div",{className:"inline-container",children:(0,n.Y)(g.Checkbox,{"data-test":"bypass-cache",checked:eD,onChange:e=>{eF(e.target.checked)},children:(0,r.t)("Ignore cache when generating report")})})]})},{key:"schedule",label:(0,n.Y)(E.s,{title:em.SCHEDULE_TITLE,subtitle:(0,r.t)("Define delivery schedule, timezone, and frequency settings."),validateCheckStatus:!eH[R.Z_.Schedule].hasErrors,testId:"schedule-panel"}),children:(0,n.FD)(n.FK,{children:[(0,n.Y)(V,{value:(null==eN?void 0:eN.crontab)||"",onChange:e=>tx("crontab",e)}),(0,n.FD)(ec,{children:[(0,n.FD)("div",{className:"control-label",children:[(0,r.t)("Timezone")," ",(0,n.Y)("span",{className:"required",children:"*"})]}),(0,n.Y)(C.A,{onTimezoneChange:e=>{tx("timezone",e)},timezone:null==eN?void 0:eN.timezone,minWidth:"100%"})]}),(0,n.FD)(ec,{children:[(0,n.FD)("div",{className:"control-label",children:[(0,r.t)("Log retention"),(0,n.Y)("span",{className:"required",children:"*"})]}),(0,n.Y)("div",{className:"input-container",children:(0,n.Y)(_.A,{ariaLabel:(0,r.t)("Log retention"),placeholder:(0,r.t)("Log retention"),onChange:e=>{tx("log_retention",e)},value:null==eN?void 0:eN.log_retention,options:el,sortComparator:(0,f.qw)("value")})})]}),(0,n.Y)(ec,{css:er,children:p?(0,n.FD)(n.FK,{children:[(0,n.FD)("div",{className:"control-label",children:[(0,r.t)("Working timeout"),(0,n.Y)("span",{className:"required",children:"*"})]}),(0,n.Y)("div",{className:"input-container",children:(0,n.Y)(w,{min:1,name:"working_timeout",value:(null==eN?void 0:eN.working_timeout)||"",placeholder:(0,r.t)("Time in seconds"),onChange:tz,timeUnit:(0,r.t)("seconds")})})]}):(0,n.FD)(n.FK,{children:[(0,n.Y)("div",{className:"control-label",children:(0,r.t)("Grace period")}),(0,n.Y)("div",{className:"input-container",children:(0,n.Y)(w,{min:1,name:"grace_period",value:(null==eN?void 0:eN.grace_period)||"",placeholder:(0,r.t)("Time in seconds"),onChange:tz,timeUnit:(0,r.t)("seconds")})})]})})]})},{key:"notification",label:(0,n.Y)(E.s,{title:em.NOTIFICATION_TITLE,subtitle:(0,r.t)("Choose notification method and recipients."),validateCheckStatus:!eH[R.Z_.Notification].hasErrors,testId:"notification-method-panel"}),children:(0,n.FD)(n.FK,{children:[tt.map((e,t)=>(0,n.Y)(eh,{children:(0,n.Y)(B,{setting:e,index:t,onUpdate:tp,onRemove:tm,onInputChange:tL,email_subject:(null==eN?void 0:eN.email_subject)||"",defaultSubject:tl||"",setErrorSubject:tj},`NotificationMethod-${t}`)})),tV>tt.length&&(0,n.Y)(ev,{"data-test":"notification-add",status:e7,onClick:()=>{ta([...tt,{recipients:"",options:eT.filter(e=>!tt.reduce((t,a)=>t||e===a.method,!1))}]),te(tt.length===tV?"hidden":"disabled")}})]})}]})})})})},28506(e,t,a){a.d(t,{l:()=>d});var l=a(2445),n=a(13291),i=a(21346),r=a(91494);function o(){return(o=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var a=arguments[t];for(var l in a)Object.prototype.hasOwnProperty.call(a,l)&&(e[l]=a[l])}return e}).apply(this,arguments)}let s={everyText:(0,n.t)("every"),emptyMonths:(0,n.t)("every month"),emptyMonthDays:(0,n.t)("every day of the month"),emptyMonthDaysShort:(0,n.t)("day of the month"),emptyWeekDays:(0,n.t)("every day of the week"),emptyWeekDaysShort:(0,n.t)("day of the week"),emptyHours:(0,n.t)("every hour"),emptyMinutes:(0,n.t)("every minute"),emptyMinutesForHourPeriod:(0,n.t)("every"),yearOption:(0,n.t)("year"),monthOption:(0,n.t)("month"),weekOption:(0,n.t)("week"),dayOption:(0,n.t)("day"),hourOption:(0,n.t)("hour"),minuteOption:(0,n.t)("minute"),rebootOption:(0,n.t)("reboot"),prefixPeriod:(0,n.t)("Every"),prefixMonths:(0,n.t)("in"),prefixMonthDays:(0,n.t)("on"),prefixWeekDays:(0,n.t)("on"),prefixWeekDaysForMonthAndYearPeriod:(0,n.t)("or"),prefixHours:(0,n.t)("at"),prefixMinutes:(0,n.t)(":"),prefixMinutesForHourPeriod:(0,n.t)("at"),suffixMinutesForHourPeriod:(0,n.t)("minute(s)"),errorInvalidCron:(0,n.t)("Invalid cron expression"),clearButtonText:(0,n.t)("Clear"),weekDays:[(0,n.t)("Sunday"),(0,n.t)("Monday"),(0,n.t)("Tuesday"),(0,n.t)("Wednesday"),(0,n.t)("Thursday"),(0,n.t)("Friday"),(0,n.t)("Saturday")],months:[(0,n.t)("January"),(0,n.t)("February"),(0,n.t)("March"),(0,n.t)("April"),(0,n.t)("May"),(0,n.t)("June"),(0,n.t)("July"),(0,n.t)("August"),(0,n.t)("September"),(0,n.t)("October"),(0,n.t)("November"),(0,n.t)("December")],altWeekDays:[(0,n.t)("SUN"),(0,n.t)("MON"),(0,n.t)("TUE"),(0,n.t)("WED"),(0,n.t)("THU"),(0,n.t)("FRI"),(0,n.t)("SAT")],altMonths:[(0,n.t)("JAN"),(0,n.t)("FEB"),(0,n.t)("MAR"),(0,n.t)("APR"),(0,n.t)("MAY"),(0,n.t)("JUN"),(0,n.t)("JUL"),(0,n.t)("AUG"),(0,n.t)("SEP"),(0,n.t)("OCT"),(0,n.t)("NOV"),(0,n.t)("DEC")]},d=(0,i.I4)(e=>(0,l.Y)(r.Ay,o({locale:s},e)))`
  ${({theme:e})=>`

    /* Boilerplate styling for ReactCronPicker imported explicitly in GlobalStyles.tsx */

    /* When year period is selected */

    :has(.react-js-cron-months) {
      display: grid !important;
      grid-template-columns: repeat(2, 50%);
      column-gap: ${e.sizeUnit}px;
      row-gap: ${2*e.sizeUnit}px;
      div:has(.react-js-cron-hours) {
        grid-column: span 2;
        display: flex;
        justify-content: space-between;
        .react-js-cron-field {
          width: 50%;
        }
      }
    }

    /* When month period is selected */

    :not(:has(.react-js-cron-months)) {
      display: grid;
      grid-template-columns: repeat(2, 50%);
      column-gap: ${e.sizeUnit}px;
      row-gap: ${2*e.sizeUnit}px;
      .react-js-cron-period {
        grid-column: span 2;
      }
      div:has(.react-js-cron-hours) {
        grid-column: span 2;
        display: flex;
        justify-content: space-between;
        .react-js-cron-field {
          width: 50%;
        }
      }
    }

    /* When week period is selected */

    :not(:has(.react-js-cron-month-days)) {
      .react-js-cron-week-days {
        grid-column: span 2;
      }
    }

    /* For proper alignment of inputs and span elements */

    :not(div:has(.react-js-cron-hours)) {
      display: flex;
      flex-wrap: nowrap;
    }

    div:has(.react-js-cron-hours) {
      width: 100%;
    }

    .react-js-cron-minutes > span {
      padding-left: ${e.sizeUnit}px;
    }

    /* Sizing of select container */

    .react-js-cron-select.ant-select {
      width: 100%;
      .ant-select-selector {
        flex-wrap: nowrap;
      }
    }

    .react-js-cron-field {
      width: 100%;
      margin-bottom: 0px;
      > span {
        margin-left: 0px;
      }
    }

    .react-js-cron-custom-select .ant-select-selection-placeholder {
      flex: auto;
      border-radius: ${e.borderRadius}px;
    }

    .react-js-cron-custom-select .ant-select-selection-overflow-item {
      align-self: center;
    }

    .react-js-cron-select > div:first-of-type,
    .react-js-cron-custom-select {
      border-radius: ${e.borderRadius}px;
    }
  `}
`},43238(e,t,a){a.d(t,{A:()=>T});var l=a(2445),n=a(24002),i=a(5556),r=a.n(i),o=a(38221),s=a.n(o),d=a(22022),c=a(24582),u=a(30404),h=a(10129),p=a(34813),m=a(13291),v=a(98837);a(15850);var b=a(95678);function f(){return(f=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var a=arguments[t];for(var l in a)Object.prototype.hasOwnProperty.call(a,l)&&(e[l]=a[l])}return e}).apply(this,arguments)}let g={name:r().string,onChange:r().func,initialValue:r().string,height:r().number,minLines:r().number,maxLines:r().number,offerEditInModal:r().bool,language:r().oneOf([null,"json","html","sql","markdown","javascript","handlebars"]),aboveEditorSection:r().node,readOnly:r().bool,resize:r().oneOf([null,"block","both","horizontal","inline","none","vertical"]),textAreaStyles:r().object,tooltipOptions:r().object,hotkeys:r().array,debounceDelay:r().number};class _ extends n.Component{componentDidUpdate(e){this.props.onChange!==e.onChange&&this.props.debounceDelay&&this.props.onChange&&(this.debouncedOnChange&&this.debouncedOnChange.cancel(),this.debouncedOnChange=s()(this.props.onChange,this.props.debounceDelay))}handleChange(e){let t="object"==typeof e?e.target.value:e;this.debouncedOnChange?this.debouncedOnChange(t):null==this.props.onChange||this.props.onChange.call(this.props,t)}componentWillUnmount(){this.debouncedOnChange&&this.debouncedOnChange.cancel()}renderEditor(e=!1){let t=e?40:this.props.minLines||12;if(this.props.language){var a,n;let i=f({border:(null==(a=this.props.theme)?void 0:a.colorBorder)?`1px solid ${this.props.theme.colorBorder}`:void 0,minHeight:`${t}em`,width:"auto"},this.props.textAreaStyles);this.props.resize&&(i.resize=this.props.resize),this.props.readOnly&&(i.backgroundColor=null==(n=this.props.theme)?void 0:n.colorBgMask);let r=e=>{var t;null==(t=this.props.hotkeys)||t.forEach(t=>{e.commands.addCommand({name:t.name,bindKey:{win:t.key,mac:t.key},exec:t.func})})},o=(0,l.Y)("div",{children:(0,l.Y)(c.S9,f({mode:this.props.language,style:i,minLines:t,maxLines:e?1e3:this.props.maxLines,editorProps:{$blockScrolling:!0},onLoad:r,defaultValue:this.props.initialValue,readOnly:this.props.readOnly},this.props,{onChange:this.handleChange.bind(this)}),this.props.name)});return this.props.tooltipOptions?(0,l.Y)(p.m,f({},this.props.tooltipOptions,{children:o})):o}let i=(0,l.Y)("div",{children:(0,l.Y)(d.Input.TextArea,{placeholder:(0,m.t)("textarea"),onChange:this.handleChange.bind(this),defaultValue:this.props.initialValue,disabled:this.props.readOnly,style:{height:this.props.height},"aria-required":this.props["aria-required"]})});return this.props.tooltipOptions?(0,l.Y)(p.m,f({},this.props.tooltipOptions,{children:i})):i}renderModalBody(){return(0,l.FD)(l.FK,{children:[(0,l.Y)("div",{children:this.props.aboveEditorSection}),this.renderEditor(!0)]})}render(){var e,t;let a=(0,l.Y)(b.A,f({},this.props));return(0,l.FD)("div",{children:[a,this.renderEditor(),this.props.offerEditInModal&&(0,l.Y)(h.g,{modalTitle:a,triggerNode:(0,l.Y)(u.$,{buttonSize:"small",style:{marginTop:null!=(t=null==(e=this.props.theme)?void 0:e.sizeUnit)?t:4},children:(0,m.t)("Edit %s in modal",this.props.language)}),modalBody:this.renderModalBody(),responsive:!0})]})}constructor(e){super(e),e.debounceDelay&&e.onChange&&(this.debouncedOnChange=s()(e.onChange,e.debounceDelay))}}_.propTypes=g,_.defaultProps={onChange:()=>{},initialValue:"",height:250,minLines:3,maxLines:10,offerEditInModal:!0,readOnly:!1,resize:null,textAreaStyles:{},tooltipOptions:{},hotkeys:[],debounceDelay:null};let T=(0,v.b)(_)},75062(e,t,a){a.d(t,{A:()=>u});var l=a(2445),n=a(24002),i=a(13291),r=a(93666),o=a(10405);function s(){return(s=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var a=arguments[t];for(var l in a)Object.prototype.hasOwnProperty.call(a,l)&&(e[l]=a[l])}return e}).apply(this,arguments)}let d="GMT Standard Time",c={"-300-240":["Eastern Standard Time","Eastern Daylight Time"],"-360-300":["Central Standard Time","Central Daylight Time"],"-420-360":["Mountain Standard Time","Mountain Daylight Time"],"-420-420":["Mountain Standard Time - Phoenix","Mountain Standard Time - Phoenix"],"-480-420":["Pacific Standard Time","Pacific Daylight Time"],"-540-480":["Alaska Standard Time","Alaska Daylight Time"],"-600-600":["Hawaii Standard Time","Hawaii Daylight Time"],60120:["Central European Time","Central European Daylight Time"],"00":[d,d],"060":["GMT Standard Time - London","British Summer Time"]};function u(e){var{onTimezoneChange:t,timezone:a,minWidth:d="400px"}=e,u=function(e,t){if(null==e)return{};var a,l,n={},i=Object.keys(e);for(l=0;l<i.length;l++)t.indexOf(a=i[l])>=0||(n[a]=e[a]);return n}(e,["onTimezoneChange","timezone","minWidth"]);let{TIMEZONE_OPTIONS:h,TIMEZONE_OPTIONS_SORT_COMPARATOR:p,validTimezone:m}=(0,n.useMemo)(()=>{let e=(0,o.XV)(),t=o.XV.tz("2021-01-01"),l=o.XV.tz("2021-07-01"),n=e=>t.tz(e).utcOffset().toString()+l.tz(e).utcOffset().toString(),i=Intl.supportedValuesOf("timeZone"),r=new Set,s=i.map(t=>{var a,l;let i,s=`GMT ${o.XV.tz(e,t).format("Z")} (${(i=n(t),((0,o._q)(e.tz(t),t)?null==(a=c[i])?void 0:a[1]:null==(l=c[i])?void 0:l[0])||t)})`;return r.has(s)?null:(r.add(s),{label:s,value:t,offsets:n(t),timezoneName:t})}).filter(Boolean),d=(t,a)=>o.XV.tz(e,t.timezoneName).utcOffset()-o.XV.tz(e,a.timezoneName).utcOffset();s.sort(d);let u=(e=>{let t,a=n(e);for(let l of s){if(l.offsets===a&&l.timezoneName===e)return l.value;t||l.offsets!==a||(t=l.value)}return t||"Africa/Abidjan"})(a||o.XV.tz.guess());return{TIMEZONE_OPTIONS:s,TIMEZONE_OPTIONS_SORT_COMPARATOR:d,validTimezone:u}},[a]);return(0,n.useEffect)(()=>{m&&a!==m&&t(m)},[m,t,a]),(0,l.Y)(r.A,s({ariaLabel:(0,i.t)("Timezone selector"),onChange:e=>t(e),value:m,options:h,sortComparator:p},u))}},87040(e,t,a){a.d(t,{Or:()=>s,Z_:()=>d,cM:()=>c,yV:()=>o});var l,n,i,r,o=((l={}).Email="Email",l.Slack="Slack",l.SlackV2="SlackV2",l.Webhook="Webhook",l),s=((n={}).Success="Success",n.Working="Working",n.Error="Error",n.Noop="Not triggered",n.Grace="On Grace",n),d=((i={}).General="generalSection",i.Content="contentSection",i.Alert="alertConditionSection",i.Schedule="scheduleSection",i.Notification="notificationSection",i),c=((r={}).Dashboard="dashboard",r.Chart="chart",r)}}]);