"use strict";(globalThis.webpackChunksuperset=globalThis.webpackChunksuperset||[]).push([[1809],{6601(e,t,a){a.r(t),a.d(t,{default:()=>eG});var n,i=a(2445),r=a(58561),o=a.n(r),l=a(24002),s=a(5556),d=a.n(s),c=a(61225),h=a(7973),u=a(78340),p=a(99247),m=a(95265),f=a(94149),b=a(79843),g=a(59927),y=a(21346),v=a(13291),C=a(17437),_=a(17808),x=a(98837),S=a(48446),Y=a(9100),w=a(51156),A=a(43645),D=a(17250),E=a(43238),T=a(87104),F=a(11960),z=a(22787),O=a(26637),k=a(93666),I=a(89795),$=a(80520),M=a(76106),L=a(85846),q=a(46502),U=a(94448),P=a(63278),R=a(67675),K=a(90300),j=a(22022),N=a(30404),Q=a(56927),H=a(2650);function B(e,t,a,n,i,r,o){try{var l=e[r](o),s=l.value}catch(e){a(e);return}l.done?t(s):Promise.resolve(s).then(n,i)}let W=(0,a(69152).A)({method:"POST",endpoint:"/api/v1/sqllab/execute"});function G(e){return{type:"SET_QUERY_IS_LOADING",payload:e}}var V=a(6411),X=a.n(V),J=a(37722),Z=a(16407),ee=a(96893),et=a(43561),ea=a(23941),en=a(69914),ei=a(83734);function er(e,t,a,n,i,r,o){try{var l=e[r](o),s=l.value}catch(e){a(e);return}l.done?t(s):Promise.resolve(s).then(n,i)}function eo(){return(eo=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var a=arguments[t];for(var n in a)Object.prototype.hasOwnProperty.call(a,n)&&(e[n]=a[n])}return e}).apply(this,arguments)}function el(e,t,a){return l.Children.map(e,e=>{let n=e;return e&&e.type&&e.type.name===t.name&&(n=(0,l.cloneElement)(e,a(e))),n&&n.props&&n.props.children&&(n=(0,l.cloneElement)(n,{children:el(n.props.children,t,a)})),n})}var es=a(34813),ed=a(22023);function ec({fieldKey:e,value:t,label:a,description:n=null,control:r,additionalControl:o,onChange:s=()=>{},compact:d=!1,inline:c,errorMessage:h}){let u=(0,l.useCallback)(t=>{s(e,t)},[s,e]),p=(0,y.DP)(),m=!d&&n?n:void 0,f=d&&n?(0,i.Y)(es.m,{css:(0,C.AH)`
          color: ${p.colorTextTertiary};
        `,id:"field-descr",placement:"right",title:n,children:(0,i.Y)(R.F.InfoCircleOutlined,{iconSize:"s",css:(0,C.AH)`
            margin-left: ${p.marginXXS}px;
          `,iconColor:p.colorTextTertiary})}):void 0,b=(0,l.cloneElement)(r,{value:t,onChange:u,label:(0,i.FD)(P.l,{children:[a||e,f]})});return(0,i.FD)("div",{css:o&&(0,C.AH)`
          position: relative;
        `,children:[o,(0,i.Y)(ed.e,{extra:m,css:!c&&(0,C.AH)`
            .ControlHeader {
              margin-bottom: ${p.marginXXS}px;
            }
          `,children:b}),h&&(0,i.Y)("div",{css:e=>({color:e.colorText,[c?"marginLeft":"marginTop"]:e.marginXXS}),children:h})]})}function eh(){return(eh=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var a=arguments[t];for(var n in a)Object.prototype.hasOwnProperty.call(a,n)&&(e[n]=a[n])}return e}).apply(this,arguments)}function eu({children:e,onChange:t,item:a,title:n=null,compact:r=!1}){let o=(0,l.useCallback)((e,n)=>{t(eh({},a,{[e]:n}))},[t,a]);return(0,i.FD)(ei.l,{className:"CRUD",layout:"vertical",children:[n&&(0,i.FD)(I.o.Title,{level:5,css:(0,C.AH)`
            margin-top: 0.5em;
          `,children:[n," ",(0,i.Y)(K.c,{})]}),el(e,ec,e=>({onChange:o,value:a[e.props.fieldKey],compact:r}))]})}function ep(){return(ep=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var a=arguments[t];for(var n in a)Object.prototype.hasOwnProperty.call(a,n)&&(e[n]=a[n])}return e}).apply(this,arguments)}let em=y.I4.div`
  text-align: right;
  ${({theme:e})=>`margin-bottom: ${2*e.sizeUnit}px`}
`,ef=y.I4.span`
  ${({theme:e})=>`
    margin-top: ${3*e.sizeUnit}px;
    margin-left: ${3*e.sizeUnit}px;
    button>span>:first-of-type {
      margin-right: 0;
    }
  `}
`;function eb(e){let t=e.map(e=>ep({},e,{id:e.id||(0,et.Ak)()})),a={};return t.forEach(e=>{a[e.id]=e}),{collection:a,collectionArray:t}}class eg extends l.PureComponent{componentDidUpdate(e){if(this.props.collection!==e.collection){let{collection:e,collectionArray:t}=eb(this.props.collection);this.setState(a=>({collection:e,collectionArray:t,expandedColumns:a.expandedColumns}))}}onCellChange(e,t,a){this.setState(n=>{let i=ep({},n.collection,{[e]:ep({},n.collection[e],{[t]:a})}),r=n.collectionArray.map(t=>t.id===e?i[e]:t);return this.props.onChange&&this.props.onChange(r),{collection:i,collectionArray:r}})}onAddItem(){if(this.props.itemGenerator){let e=this.props.itemGenerator(),t=!0===e.expanded;e.id||(e=ep({},e,{id:(0,et.Ak)()})),delete e.expanded,this.setState(a=>{let n=ep({},a.collection,{[e.id]:e}),i=t?ep({},a.expandedColumns,{[e.id]:!0}):a.expandedColumns;return{collection:n,collectionArray:[e,...a.collectionArray],expandedColumns:i}},()=>{this.props.onChange&&this.props.onChange(this.state.collectionArray)})}}onFieldsetChange(e){this.changeCollection(ep({},this.state.collection,{[e.id]:e}))}getLabel(e){let{columnLabels:t}=this.props,a=(null==t?void 0:t[e])?t[e]:e;return a.startsWith("__")&&(a=""),a}getTooltip(e){let{columnLabelTooltips:t}=this.props;return null==t?void 0:t[e]}changeCollection(e){let t=new Set(this.state.collectionArray.map(e=>e.id)),a=[];for(let t of this.state.collectionArray)e[t.id]&&a.push(e[t.id]);for(let n of Object.values(e))t.has(n.id)||a.push(n);this.setState({collection:e,collectionArray:a}),this.props.onChange&&this.props.onChange(a)}deleteItem(e){let t=ep({},this.state.collection);delete t[e],this.changeCollection(t)}toggleExpand(e){this.setState(t=>({expandedColumns:ep({},t.expandedColumns,{[e]:!t.expandedColumns[e]})}))}handleTableChange(e,t,a){let n=Array.isArray(a)?a[0]:a,i="",r=0;(null==n?void 0:n.columnKey)&&(null==n?void 0:n.order)&&(i=n.columnKey,r="ascend"===n.order?1:2);let{sortColumns:o}=this.props,l=i;if((null==o?void 0:o.includes(l))||0===r){let e=[...this.props.collection];if(0!==r)e.sort((e,t)=>((e,t)=>{if("string"==typeof e&&"string"==typeof t)return(e||"").localeCompare(t||"");if("number"==typeof e&&"number"==typeof t)return e-t;if("boolean"==typeof e&&"boolean"==typeof t)return e===t?0:e?1:-1;let a=String(null!=e?e:""),n=String(null!=t?t:"");return a.localeCompare(n)})(e[l],t[l])),2===r&&e.reverse();else{let{collectionArray:t}=eb(this.props.collection);e=t}this.setState({collectionArray:e,sortColumn:i,sort:r})}}renderExpandableSection(e){let t=()=>({item:e,onChange:this.onFieldsetChange});return el(this.props.expandFieldset,eu,t)}renderCell(e,t){var a;let n=null==(a=this.props.itemRenderers)?void 0:a[t],i=e[t],r=this.onCellChange.bind(this,e.id,t);return n?n(i,r,this.getLabel(t),e):i}buildTableColumns(){let{tableColumns:e,allowDeletes:t,sortColumns:a=[]}=this.props,n=e.map(e=>{let t=this.getLabel(e),n=this.getTooltip(e),r=a.includes(e),o=this.state.sortColumn===e?1===this.state.sort?"ascend":2===this.state.sort?"descend":null:null;return{key:e,dataIndex:e,minWidth:100,title:(0,i.FD)(i.FK,{children:[t,n&&(0,i.FD)(i.FK,{children:[" ",(0,i.Y)(ea.I,{label:(0,v.t)("description"),tooltip:n,placement:"top"})]})]}),render:(t,a)=>this.renderCell(a,e),onCell:a=>{var n;let i=null==(n=this.props.itemCellProps)?void 0:n[e],r=a[e];return i?i(r,t,a):{}},sorter:r,sortOrder:o}});return t&&n.push({key:"__actions",dataIndex:"__actions",sorter:!1,title:(0,i.Y)(i.FK,{}),onCell:()=>({}),sortOrder:null,minWidth:50,render:(e,t)=>(0,i.Y)("span",{"data-test":"crud-delete-option",className:"text-primary",css:e=>(0,C.AH)`
              display: flex;
              justify-content: center;
              color: ${e.colorTextTertiary};
            `,children:(0,i.Y)(R.F.DeleteOutlined,{"aria-label":"Delete item",className:"pointer","data-test":"crud-delete-icon",role:"button",tabIndex:0,onClick:()=>this.deleteItem(t.id),iconSize:"l",iconColor:"inherit"})})}),n}render(){let{stickyHeader:e,emptyMessage:t=(0,v.t)("No items"),expandFieldset:a}=this.props,n=this.buildTableColumns(),r=Object.keys(this.state.expandedColumns).filter(e=>this.state.expandedColumns[e]),o=a?{expandedRowRender:e=>this.renderExpandableSection(e),rowExpandable:()=>!0,expandedRowKeys:r,onExpand:(e,t)=>{this.toggleExpand(t.id)}}:void 0;return(0,i.FD)(i.FK,{children:[(0,i.Y)(em,{children:this.props.allowAddItem&&(0,i.Y)(ef,{children:(0,i.FD)(N.$,{buttonSize:"small",buttonStyle:"secondary",onClick:this.onAddItem,"data-test":"add-item-button",children:[(0,i.Y)(R.F.PlusOutlined,{iconSize:"m","data-test":"crud-add-table-item"}),(0,v.t)("Add item")]})})}),(0,i.Y)(en.Ay,{"data-test":"crud-table",columns:n,data:this.state.collectionArray,rowKey:e=>String(e.id),sticky:e,pagination:!1,onChange:this.handleTableChange,locale:{emptyText:t},css:e&&(0,C.AH)`
              height: 350px;
              overflow: auto;
            `,expandable:o,size:en.QS.Middle,tableLayout:"auto"})]})}constructor(e){super(e);const{collection:t,collectionArray:a}=eb(e.collection);this.state={expandedColumns:{},collection:t,collectionArray:a,sortColumn:"",sort:0},this.onAddItem=this.onAddItem.bind(this),this.renderExpandableSection=this.renderExpandableSection.bind(this),this.getLabel=this.getLabel.bind(this),this.onFieldsetChange=this.onFieldsetChange.bind(this),this.changeCollection=this.changeCollection.bind(this),this.handleTableChange=this.handleTableChange.bind(this),this.buildTableColumns=this.buildTableColumns.bind(this),this.toggleExpand=this.toggleExpand.bind(this)}}var ey=a(31547);function ev(e,t,a,n,i,r,o){try{var l=e[r](o),s=l.value}catch(e){a(e);return}l.done?t(s):Promise.resolve(s).then(n,i)}let eC=y.I4.div`
  align-items: center;
  display: flex;
  gap: ${({theme:e})=>e.sizeUnit}px;

  a {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    line-height: 1.2;
  }

  svg {
    margin-right: ${({theme:e})=>e.sizeUnit}px;
  }
`,e_=({datasourceId:e,charts:t,totalCount:a,onFetchCharts:n,addDangerToast:r})=>{let o=(0,l.useRef)(r),s=(0,l.useRef)(null),d=(0,l.useRef)(!1),c=(0,l.useRef)(!1);(0,l.useEffect)(()=>(c.current=!0,()=>{c.current=!1}),[]);let[h,u]=(0,l.useState)(!1),[p,m]=(0,l.useState)(1),[f,b]=(0,l.useState)("changed_on_delta_humanized"),[g,y]=(0,l.useState)("desc"),_=(0,l.useCallback)((t=1,a=f,i=g)=>{var r;return(r=function*(){if(e){u(!0);try{yield n(t,25,a,i),c.current&&(m(t),b(a),y(i))}catch(e){if("AbortError"===e.name)return;o.current&&o.current((0,v.t)("Error fetching charts"))}finally{c.current&&u(!1)}}},function(){var e=this,t=arguments;return new Promise(function(a,n){var i=r.apply(e,t);function o(e){ev(i,a,n,o,l,"next",e)}function l(e){ev(i,a,n,o,l,"throw",e)}o(void 0)})})()},[e,n,f,g]);(0,l.useEffect)(()=>{o.current=r},[r]),(0,l.useEffect)(()=>{let e;return d.current&&!h&&(e=requestAnimationFrame(()=>{var e;let t=null==(e=s.current)?void 0:e.querySelector(".ant-table-body");t&&t.scrollTo({top:0,behavior:"smooth"})})),d.current=h,()=>{void 0!==e&&cancelAnimationFrame(e)}},[h]);let x=(0,l.useCallback)(e=>{_(e)},[_]),S=(0,l.useCallback)(e=>{let t=e===f&&"desc"===g?"asc":"desc";_(1,e,t)},[_,f,g]),Y=(0,l.useCallback)(e=>{(null==e?void 0:e.current)&&e.current!==p&&x(e.current)},[p,x]),w=(0,l.useMemo)(()=>[{title:(0,v.t)("Chart"),dataIndex:"slice_name",key:"slice_name",render:(e,t)=>(0,i.FD)(eC,{children:[(0,i.FD)(H.Kt,{to:t.url,target:"_blank","data-test":`${t.slice_name}-usage-chart-title`,children:[t.certified_by&&(0,i.FD)(i.FK,{children:[(0,i.Y)($.T,{certifiedBy:t.certified_by,details:t.certification_details})," "]}),t.slice_name]}),t.description&&(0,i.Y)(ea.I,{tooltip:t.description})]}),sorter:!0,sortOrder:"slice_name"===f?"asc"===g?"ascend":"descend":void 0,onHeaderCell:()=>({onClick:()=>S("slice_name"),style:{cursor:"pointer"}}),width:300},{title:(0,v.t)("Chart owners"),dataIndex:"owners",key:"owners",render:(e,t)=>(0,i.Y)(H.WM,{users:t.owners,maxCount:3}),sorter:!1,width:150},{title:(0,v.t)("Last modified"),dataIndex:"changed_on_delta_humanized",key:"changed_on_delta_humanized",render:(e,t)=>(0,i.Y)(H.UW,{date:t.changed_on_delta_humanized,user:t.changed_by||void 0}),sorter:!0,sortOrder:"changed_on_delta_humanized"===f?"asc"===g?"ascend":"descend":void 0,onHeaderCell:()=>({onClick:()=>S("changed_on_delta_humanized"),style:{cursor:"pointer"}}),width:160},{title:(0,v.t)("Dashboard usage"),dataIndex:"dashboards",key:"dashboards",render:(e,t)=>(0,i.Y)(ey.o,{dashboards:t.dashboards.map(e=>({id:e.id,dashboard_title:e.dashboard_title})),external:!0}),sorter:!1,width:200}],[S,f,g]);return(0,i.Y)("div",{ref:s,children:(0,i.Y)(en.Ay,{sticky:!0,columns:w,data:t,pagination:{current:p,total:a,pageSize:25,onChange:x,showSizeChanger:!1,size:"default"},loading:h,size:en.QS.Middle,rowKey:e=>e.id?`chart-${e.id}`:`chart-${e.slice_name}`,tableLayout:"fixed",scroll:{y:293,x:"100%"},css:(0,C.AH)`
          .ant-table-pagination.ant-pagination {
            margin-bottom: 0;
          }
        `,locale:{emptyText:(0,v.t)("No items")},onChange:Y})})};function ex(e,t,a,n,i,r,o){try{var l=e[r](o),s=l.value}catch(e){a(e);return}l.done?t(s):Promise.resolve(s).then(n,i)}function eS(e){return function(){var t=this,a=arguments;return new Promise(function(n,i){var r=e.apply(t,a);function o(e){ex(r,n,i,o,l,"next",e)}function l(e){ex(r,n,i,o,l,"throw",e)}o(void 0)})}}function eY(){return(eY=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var a=arguments[t];for(var n in a)Object.prototype.hasOwnProperty.call(a,n)&&(e[n]=a[n])}return e}).apply(this,arguments)}let ew=(0,u.a)(),eA=y.I4.div`
  .change-warning {
    margin: 16px 10px 0;
    color: ${({theme:e})=>e.colorWarning};
  }

  .change-warning .bold {
    font-weight: ${({theme:e})=>e.fontWeightStrong};
  }

  .form-group.has-feedback > .help-block {
    margin-top: 8px;
  }

  .form-group.form-group-md {
    margin-bottom: 8px;
  }
`,eD=y.I4.div`
  align-items: center;
  display: flex;

  svg {
    margin-right: ${({theme:e})=>e.sizeUnit}px;
  }
`,eE=(0,y.I4)(S.Ay)`
  overflow: visible;
  .ant-tabs-content-holder {
    overflow: visible;
  }
`,eT=(0,y.I4)(O.E)`
  .ant-badge-count {
    line-height: ${({theme:e})=>4*e.sizeUnit}px;
    height: ${({theme:e})=>4*e.sizeUnit}px;
    margin-left: ${({theme:e})=>e.sizeUnit}px;
  }
`,eF=y.I4.div`
  font-size: ${({theme:e})=>e.fontSizeSM}px;
  display: flex;
  align-items: center;
  a {
    padding: 0 10px;
  }
`,ez=y.I4.div`
  text-align: right;
  ${({theme:e})=>`margin-bottom: ${2*e.sizeUnit}px`}
`,eO=y.I4.div`
  display: flex;
  align-items: center;
  span {
    margin-right: ${({theme:e})=>e.sizeUnit}px;
  }
`,ek=y.I4.div`
  .table > tbody > tr > td {
    vertical-align: middle;
  }

  .ant-tag {
    margin-top: ${({theme:e})=>e.sizeUnit}px;
  }
`,eI=y.I4.span`
  ${({theme:e})=>`
    margin-top: ${3*e.sizeUnit}px;
    margin-left: ${3*e.sizeUnit}px;
    button>span>:first-of-type {
      margin-right: 0;
    }
  `}
`,e$=(e,t)=>(0,i.Y)(A.A,{value:e,onChange:t}),eM=[{value:"STRING",label:(0,v.t)("STRING")},{value:"NUMERIC",label:(0,v.t)("NUMERIC")},{value:"DATETIME",label:(0,v.t)("DATETIME")},{value:"BOOLEAN",label:(0,v.t)("BOOLEAN")}],eL="SOURCE",eq=[{key:"physical",label:(0,v.t)("Physical (table or view)")},{key:"virtual",label:(0,v.t)("Virtual (SQL)")}],eU={};function eP({title:e,collection:t}){return(0,i.FD)("div",{css:{display:"flex",alignItems:"center"},"data-test":`collection-tab-${e}`,children:[e," ",(0,i.Y)(eT,{count:t?t.length:0,showZero:!0})]})}function eR({columns:e,datasource:t,onColumnsChange:a,onDatasourceChange:n,editableColumnName:r,showExpression:o,allowAddItem:l,allowEditDataType:s,itemGenerator:d,columnLabelTooltips:c}){return(0,i.Y)(eg,{tableColumns:(0,p.G7)(p.TO.EnableAdvancedDataTypes)?["column_name","advanced_data_type","type","is_dttm","main_dttm_col","filterable","groupby"]:["column_name","type","is_dttm","main_dttm_col","filterable","groupby"],sortColumns:(0,p.G7)(p.TO.EnableAdvancedDataTypes)?["column_name","advanced_data_type","type","is_dttm","main_dttm_col","filterable","groupby"]:["column_name","type","is_dttm","main_dttm_col","filterable","groupby"],allowDeletes:!0,allowAddItem:l,itemGenerator:d,collection:e,columnLabelTooltips:c,stickyHeader:!0,expandFieldset:(0,i.Y)(ej,{children:(0,i.FD)(eu,{compact:!0,children:[o&&(0,i.Y)(ec,{fieldKey:"expression",label:(0,v.t)("SQL expression"),control:(0,i.Y)(E.A,{language:"sql",offerEditInModal:!1,resize:"vertical"})}),(0,i.Y)(ec,{fieldKey:"verbose_name",label:(0,v.t)("Label"),control:(0,i.Y)(D.A,{controlId:"verbose_name",placeholder:(0,v.t)("Label")})}),(0,i.Y)(ec,{fieldKey:"description",label:(0,v.t)("Description"),control:(0,i.Y)(D.A,{controlId:"description",placeholder:(0,v.t)("Description")})}),s&&(0,i.Y)(ec,{fieldKey:"type",label:(0,v.t)("Data type"),control:(0,i.Y)(k.A,{ariaLabel:(0,v.t)("Data type"),options:eM,name:"type",allowNewOptions:!0,allowClear:!0})}),(0,p.G7)(p.TO.EnableAdvancedDataTypes)?(0,i.Y)(ec,{fieldKey:"advanced_data_type",label:(0,v.t)("Advanced data type"),control:(0,i.Y)(D.A,{controlId:"advanced_data_type",placeholder:(0,v.t)("Advanced Data type")})}):(0,i.Y)(i.FK,{}),(0,i.Y)(ec,{fieldKey:"python_date_format",label:(0,v.t)("Datetime format"),description:(0,i.FD)("div",{children:[(0,v.t)("The pattern of timestamp format. For strings use "),(0,i.Y)(I.o.Link,{href:"https://docs.python.org/2/library/datetime.html#strftime-strptime-behavior",children:(0,v.t)("Python datetime string pattern")}),(0,v.t)(" expression which needs to adhere to the "),(0,i.Y)(I.o.Link,{href:"https://en.wikipedia.org/wiki/ISO_8601",children:(0,v.t)("ISO 8601")}),(0,v.t)(` standard to ensure that the lexicographical ordering
                      coincides with the chronological ordering. If the
                      timestamp format does not adhere to the ISO 8601 standard
                      you will need to define an expression and type for
                      transforming the string into a date or timestamp. Note
                      currently time zones are not supported. If time is stored
                      in epoch format, put \`epoch_s\` or \`epoch_ms\`. If no pattern
                      is specified we fall back to using the optional defaults on a per
                      database/column name level via the extra parameter.`)]}),control:(0,i.Y)(D.A,{controlId:"python_date_format",placeholder:"%Y-%m-%d"})}),(0,i.Y)(ec,{fieldKey:"certified_by",label:(0,v.t)("Certified By"),description:(0,v.t)("Person or group that has certified this metric"),control:(0,i.Y)(D.A,{controlId:"certified",placeholder:(0,v.t)("Certified by")})}),(0,i.Y)(ec,{fieldKey:"certification_details",label:(0,v.t)("Certification details"),description:(0,v.t)("Details of the certification"),control:(0,i.Y)(D.A,{controlId:"certificationDetails",placeholder:(0,v.t)("Certification details")})})]})}),columnLabels:(0,p.G7)(p.TO.EnableAdvancedDataTypes)?{column_name:(0,v.t)("Column"),advanced_data_type:(0,v.t)("Advanced data type"),type:(0,v.t)("Data type"),groupby:(0,v.t)("Is dimension"),is_dttm:(0,v.t)("Is temporal"),main_dttm_col:(0,v.t)("Default datetime"),filterable:(0,v.t)("Is filterable")}:{column_name:(0,v.t)("Column"),type:(0,v.t)("Data type"),groupby:(0,v.t)("Is dimension"),is_dttm:(0,v.t)("Is temporal"),main_dttm_col:(0,v.t)("Default datetime"),filterable:(0,v.t)("Is filterable")},onChange:a,itemRenderers:(0,p.G7)(p.TO.EnableAdvancedDataTypes)?{column_name:(e,t,a,n)=>r?(0,i.FD)(eO,{children:[n.is_certified&&(0,i.Y)($.T,{certifiedBy:n.certified_by,details:n.certification_details}),(0,i.Y)(M.z,{canEdit:!0,title:e,onSaveTitle:t})]}):(0,i.FD)(eO,{children:[n.is_certified&&(0,i.Y)($.T,{certifiedBy:n.certified_by,details:n.certification_details}),e]}),main_dttm_col:(e,a,r,o)=>{let l=t.main_dttm_col===o.column_name,s=!(null==o?void 0:o.is_dttm);return(0,i.Y)(h.s,{"aria-label":(0,v.t)("Set %s as default datetime column",o.column_name),"data-test":`radio-default-dttm-${o.column_name}`,checked:l,disabled:s,onChange:()=>n(eY({},t,{main_dttm_col:o.column_name}))})},type:e=>e?(0,i.Y)(L.JU,{children:e}):null,advanced_data_type:e=>(0,i.Y)(L.JU,{onChange:a,children:e}),is_dttm:e$,filterable:e$,groupby:e$}:{column_name:(e,t,a,n)=>r?(0,i.FD)(eO,{children:[n.is_certified&&(0,i.Y)($.T,{certifiedBy:n.certified_by,details:n.certification_details}),(0,i.Y)(D.A,{value:e,onChange:t})]}):(0,i.FD)(eO,{children:[n.is_certified&&(0,i.Y)($.T,{certifiedBy:n.certified_by,details:n.certification_details}),e]}),main_dttm_col:(e,a,r,o)=>{let l=t.main_dttm_col===o.column_name,s=!(null==o?void 0:o.is_dttm);return(0,i.Y)(h.s,{"aria-label":(0,v.t)("Set %s as default datetime column",o.column_name),"data-test":`radio-default-dttm-${o.column_name}`,checked:l,disabled:s,onChange:()=>n(eY({},t,{main_dttm_col:o.column_name}))})},type:e=>e?(0,i.Y)(L.JU,{children:e}):null,is_dttm:e$,filterable:e$,groupby:e$}})}function eK({label:e,formElement:t}){return(0,i.FD)("div",{children:[(0,i.Y)("div",{children:(0,i.Y)("strong",{children:e})}),(0,i.Y)("div",{children:t})]})}function ej({children:e}){return(0,i.Y)(q.Z,{padded:!0,style:{backgroundColor:y.vP.theme.colorBgLayout},children:e})}eq.forEach(e=>{eU[e.key]=e}),eP.propTypes={title:d().string,collection:d().array},eR.propTypes={columns:d().array.isRequired,datasource:d().object.isRequired,onColumnsChange:d().func.isRequired,onDatasourceChange:d().func.isRequired,editableColumnName:d().bool,showExpression:d().bool,allowAddItem:d().bool,allowEditDataType:d().bool,itemGenerator:d().func},eR.defaultProps={editableColumnName:!1,showExpression:!1,allowAddItem:!1,allowEditDataType:!1,itemGenerator:()=>({column_name:(0,v.t)("<new column>"),filterable:!0,groupby:!0})},eK.propTypes={label:d().string,formElement:d().node},ej.propTypes={children:d().node};let eN={datasource:d().object.isRequired,onChange:d().func,addSuccessToast:d().func.isRequired,addDangerToast:d().func.isRequired,setIsEditing:d().func};function eQ({datasource:e,onChange:t}){let a=(0,l.useCallback)((e="",t,a)=>{let n=o().encode({filter:e,page:t,page_size:a});return m.A.get({endpoint:`/api/v1/dataset/related/owners?q=${n}`}).then(e=>({data:e.json.result.filter(e=>e.extra.active).map(e=>({value:e.value,label:e.text})),totalCount:e.json.count}))},[]);return(0,i.Y)(U.A,{ariaLabel:(0,v.t)("Select owners"),mode:"multiple",name:"owners",value:e.owners,options:a,onChange:t,header:(0,i.Y)(P.l,{children:(0,v.t)("Owners")}),allowClear:!0})}let eH=null!=(n=ew.get("sqleditor.extension.resultTable"))?n:H.TR;class eB extends l.PureComponent{onChange(){let{datasourceType:e,datasource:t}=this.state,a=e===eU.physical.key?"":t.sql,n=eY({},this.state.datasource,{sql:a,columns:[...this.state.databaseColumns,...this.state.calculatedColumns]});this.props.onChange(n,this.state.errors)}onChangeEditMode(){this.props.setIsEditing(!this.state.isEditMode),this.setState(e=>({isEditMode:!e.isEditMode}))}onDatasourceChange(e,t=this.validateAndChange){this.setState({datasource:e},t)}onDatasourcePropChange(e,t){if(void 0===t)return;let a=eY({},this.state.datasource,{[e]:t});this.setState(a=>({datasource:eY({},a.datasource,{[e]:t})}),"table_name"===e?this.onDatasourceChange(a,this.tableChangeAndSyncMetadata):this.onDatasourceChange(a,this.validateAndChange))}onDatasourceTypeChange(e){this.setState({datasourceType:e},this.onChange)}setColumns(e){this.setState(e,this.validateAndChange)}validateAndChange(){this.validate(this.onChange)}onQueryRun(){return eS(function*(){this.props.runQuery({client_id:this.props.clientId,database_id:this.state.datasource.database.id,runAsync:!1,catalog:this.state.datasource.catalog,schema:this.state.datasource.schema,sql:this.state.datasource.sql,tmp_table_name:"",select_as_cta:!1,ctas_method:"TABLE",queryLimit:25,expand_data:!0})}).call(this)}onQueryFormat(){return eS(function*(){let{datasource:e}=this.state;if(!e.sql||!this.state.isEditMode)return;this.abortControllers.formatQuery&&this.abortControllers.formatQuery.abort(),this.abortControllers.formatQuery=new AbortController;let{signal:t}=this.abortControllers.formatQuery;try{let a=yield this.props.formatQuery(e.sql,{signal:t});this.onDatasourcePropChange("sql",a.json.result),this.props.addSuccessToast((0,v.t)("SQL was formatted"))}catch(a){if("AbortError"===a.name)return;let{error:e,statusText:t}=yield(0,f.h4)(a);this.props.addDangerToast(e||t||(0,v.t)("An error occurred while formatting SQL"))}finally{this.abortControllers.formatQuery=null}}).call(this)}getSQLLabUrl(){let e=new URLSearchParams({dbid:this.state.datasource.database.id,sql:this.state.datasource.sql,name:this.state.datasource.datasource_name,schema:this.state.datasource.schema,autorun:!0,isDataset:!0});return(0,Z.G)(`/sqllab/?${e.toString()}`)}openOnSqlLab(){window.open(this.getSQLLabUrl(),"_blank","noopener,noreferrer")}tableChangeAndSyncMetadata(){this.validate(()=>{this.syncMetadata(),this.onChange()})}formatSql(){return eS(function*(){let{datasource:e}=this.state;if(!e.sql)return;this.abortControllers.formatSql&&this.abortControllers.formatSql.abort(),this.abortControllers.formatSql=new AbortController;let{signal:t}=this.abortControllers.formatSql;try{let a=yield m.A.post({endpoint:"/api/v1/sql/format",body:JSON.stringify({sql:e.sql}),headers:{"Content-Type":"application/json"},signal:t});this.onDatasourcePropChange("sql",a.json.result),this.props.addSuccessToast((0,v.t)("SQL was formatted"))}catch(a){if("AbortError"===a.name)return;let{error:e,statusText:t}=yield(0,f.h4)(a);this.props.addDangerToast(e||t||(0,v.t)("An error occurred while formatting SQL"))}finally{this.abortControllers.formatSql=null}}).call(this)}syncMetadata(){return eS(function*(){let{datasource:e}=this.state;this.abortControllers.syncMetadata&&this.abortControllers.syncMetadata.abort(),this.abortControllers.syncMetadata=new AbortController;let{signal:t}=this.abortControllers.syncMetadata;this.setState({metadataLoading:!0});try{var a,n,i;let r,l,s,d=yield(a=function*(){var a,n;let i={datasource_type:e.type||e.datasource_type,database_name:(null==(a=e.database)?void 0:a.database_name)||(null==(n=e.database)?void 0:n.name),catalog_name:e.catalog,schema_name:e.schema,table_name:e.table_name,normalize_columns:e.normalize_columns,always_filter_main_dttm:e.always_filter_main_dttm};Object.entries(i).forEach(([e,t])=>{void 0===t&&(i[e]=null)});let r=`/datasource/external_metadata_by_name/?q=${o().encode_uri(i)}`,{json:l}=yield m.A.get({endpoint:r,signal:t});return l},function(){var e=this,t=arguments;return new Promise(function(n,i){var r=a.apply(e,t);function o(e){er(r,n,i,o,l,"next",e)}function l(e){er(r,n,i,o,l,"throw",e)}o(void 0)})})(),c=(n=e.columns,i=this.props.addSuccessToast,r=d.map(e=>e.column_name),l=n.reduce((e,t)=>(e[t.column_name]=t,e),{}),s={added:[],modified:[],removed:n.filter(e=>!(e.expression||r.includes(e.column_name))).map(e=>e.column_name),finalColumns:[]},d.forEach(e=>{let t=l[e.column_name];t?t.type!==e.type||t.is_dttm!==e.is_dttm?(s.finalColumns.push(eo({},t,{type:e.type,is_dttm:t.is_dttm||e.is_dttm})),s.modified.push(e.column_name)):s.finalColumns.push(t):(s.finalColumns.push({id:(0,et.Ak)(),column_name:e.column_name,type:e.type,groupby:!0,filterable:!0,is_dttm:e.is_dttm}),s.added.push(e.column_name))}),n.filter(e=>e.expression).forEach(e=>{s.finalColumns.push(e)}),s.modified.length&&i((0,v.tn)("Modified 1 column in the virtual dataset","Modified %s columns in the virtual dataset",s.modified.length,s.modified.length)),s.removed.length&&i((0,v.tn)("Removed 1 column from the virtual dataset","Removed %s columns from the virtual dataset",s.removed.length,s.removed.length)),s.added.length&&i((0,v.tn)("Added 1 new column to the virtual dataset","Added %s new columns to the virtual dataset",s.added.length,s.added.length)),s);this.setColumns({databaseColumns:c.finalColumns.filter(e=>!e.expression)}),(0,J.SM)(e.id),this.props.addSuccessToast((0,v.t)("Metadata has been synced")),this.setState({metadataLoading:!1})}catch(a){if("AbortError"===a.name){this.isComponentMounted&&this.setState({metadataLoading:!1});return}let{error:e,statusText:t}=yield(0,f.h4)(a);this.props.addDangerToast(e||t||(0,v.t)("An error has occurred")),this.setState({metadataLoading:!1})}finally{this.abortControllers.syncMetadata=null}}).call(this)}fetchUsageData(e=1,t=25,a="changed_on_delta_humanized",n="desc"){return eS(function*(){let{datasource:i}=this.state;this.abortControllers.fetchUsageData&&this.abortControllers.fetchUsageData.abort(),this.abortControllers.fetchUsageData=new AbortController;let{signal:r}=this.abortControllers.fetchUsageData;try{let l=o().encode({columns:["slice_name","url","certified_by","certification_details","description","owners.first_name","owners.last_name","owners.id","changed_on_delta_humanized","changed_on","changed_by.first_name","changed_by.last_name","changed_by.id","dashboards.id","dashboards.dashboard_title","dashboards.url"],filters:[{col:"datasource_id",opr:"eq",value:i.id}],order_column:a,order_direction:n,page:e-1,page_size:t}),{json:s={}}=yield m.A.get({endpoint:`/api/v1/chart/?q=${l}`,signal:r}),d=(null==s?void 0:s.result)||[],c=(null==s?void 0:s.ids)||[],h=d.map((e,t)=>eY({},e,{id:c[t]}));return!r.aborted&&this.isComponentMounted&&this.setState({usageCharts:h,usageChartsCount:(null==s?void 0:s.count)||0}),{charts:h,count:(null==s?void 0:s.count)||0,ids:c}}catch(a){if("AbortError"===a.name)throw a;let{error:e,statusText:t}=yield(0,f.h4)(a);return this.props.addDangerToast(e||t||(0,v.t)("An error occurred while fetching usage data")),this.setState({usageCharts:[],usageChartsCount:0}),{charts:[],count:0,ids:[]}}finally{this.abortControllers.fetchUsageData=null}}).call(this)}findDuplicates(e,t){let a={},n=[];return e.forEach(e=>{let i=t(e);i in a?n.push(i):a[i]=null}),n}validate(e){let t,a=[],{datasource:n}=this.state;t=this.findDuplicates(n.columns,e=>e.column_name),a=a.concat(t.map(e=>(0,v.t)("Column name [%s] is duplicated",e))),t=this.findDuplicates(n.metrics,e=>e.metric_name),a=a.concat(t.map(e=>(0,v.t)("Metric name [%s] is duplicated",e)));let i=this.state.calculatedColumns.filter(e=>!e.expression&&!e.json);a=a.concat(i.map(e=>(0,v.t)("Calculated column [%s] requires an expression",e.column_name)));try{var r;null==(r=this.state.datasource.metrics)||r.forEach(e=>{var t;return(null==(t=e.currency)?void 0:t.symbol)&&new Intl.NumberFormat("en-US",{style:"currency",currency:e.currency.symbol})})}catch(e){a=a.concat([(0,v.t)("Invalid currency code in saved metrics")])}this.setState({errors:a},e)}handleTabSelect(e){this.setState({activeTabKey:e})}sortMetrics(e){return e.sort(({id:e},{id:t})=>t-e)}renderSettingsFieldset(){let{datasource:e}=this.state;return(0,i.FD)(eu,{title:(0,v.t)("Basic"),item:e,onChange:this.onDatasourceChange,children:[(0,i.Y)(ec,{fieldKey:"description",label:(0,v.t)("Description"),control:(0,i.Y)(E.A,{language:"markdown",offerEditInModal:!1,resize:"vertical"})}),(0,i.Y)(ec,{fieldKey:"default_endpoint",label:(0,v.t)("Default URL"),description:(0,i.FD)(i.FK,{children:[(0,v.t)("Default URL to redirect to when accessing from the dataset list page. Accepts relative URLs such as")," ",(0,i.FD)(I.o.Text,{code:!0,children:["/superset/dashboard/","{id}","/"]})]}),control:(0,i.Y)(D.A,{controlId:"default_endpoint"})}),(0,i.Y)(ec,{inline:!0,fieldKey:"filter_select_enabled",label:(0,v.t)("Autocomplete filters"),description:(0,v.t)("Whether to populate autocomplete filters options"),control:(0,i.Y)(A.A,{})}),this.state.isSqla&&(0,i.Y)(ec,{fieldKey:"fetch_values_predicate",label:(0,v.t)("Autocomplete query predicate"),description:(0,v.t)('When using "Autocomplete filters", this can be used to improve performance of the query fetching the values. Use this option to apply a predicate (WHERE clause) to the query selecting the distinct values from the table. Typically the intent would be to limit the scan by applying a relative time filter on a partitioned or indexed time-related field.'),control:(0,i.Y)(E.A,{language:"sql",controlId:"fetch_values_predicate",minLines:5,resize:"vertical"})}),this.state.isSqla&&(0,i.Y)(ec,{fieldKey:"extra",label:(0,v.t)("Extra"),description:(0,v.t)('Extra data to specify table metadata. Currently supports metadata of the format: `{ "certification": { "certified_by": "Data Platform Team", "details": "This table is the source of truth." }, "warning_markdown": "This is a warning." }`.'),control:(0,i.Y)(E.A,{controlId:"extra",language:"json",offerEditInModal:!1,resize:"vertical"})}),(0,i.Y)(eQ,{datasource:e,onChange:t=>{this.onDatasourceChange(eY({},e,{owners:t}))}})]})}renderAdvancedFieldset(){let{datasource:e}=this.state;return(0,i.FD)(eu,{title:(0,v.t)("Advanced"),item:e,onChange:this.onDatasourceChange,children:[(0,i.Y)(ec,{fieldKey:"cache_timeout",label:(0,v.t)("Cache timeout"),description:(0,v.t)("The duration of time in seconds before the cache is invalidated. Set to -1 to bypass the cache."),control:(0,i.Y)(D.A,{controlId:"cache_timeout"})}),(0,i.Y)(ec,{fieldKey:"offset",label:(0,v.t)("Hours offset"),control:(0,i.Y)(D.A,{controlId:"offset"}),description:(0,v.t)("The number of hours, negative or positive, to shift the time column. This can be used to move UTC time to local time.")}),this.state.isSqla&&(0,i.Y)(ec,{fieldKey:"template_params",label:(0,v.t)("Template parameters"),description:(0,v.t)("A set of parameters that become available in the query using Jinja templating syntax"),control:(0,i.Y)(D.A,{controlId:"template_params"})}),(0,i.Y)(ec,{inline:!0,fieldKey:"normalize_columns",label:(0,v.t)("Normalize column names"),description:(0,v.t)("Allow column names to be changed to case insensitive format, if supported (e.g. Oracle, Snowflake)."),control:(0,i.Y)(A.A,{controlId:"normalize_columns"})}),(0,i.Y)(ec,{inline:!0,fieldKey:"always_filter_main_dttm",label:(0,v.t)("Always filter main datetime column"),description:(0,v.t)("When the secondary temporal columns are filtered, apply the same filter to the main datetime column."),control:(0,i.Y)(A.A,{controlId:"always_filter_main_dttm"})})]})}renderSpatialTab(){let{datasource:e}=this.state,{spatials:t,all_cols:a}=e;return{key:"SPATIAL",label:(0,i.Y)(eP,{collection:t,title:(0,v.t)("Spatial")}),children:(0,i.Y)(eg,{tableColumns:["name","config"],onChange:this.onDatasourcePropChange.bind(this,"spatials"),itemGenerator:()=>({name:(0,v.t)("<new spatial>"),type:(0,v.t)("<no type>"),config:null}),collection:t,allowDeletes:!0,itemRenderers:{name:(e,t)=>(0,i.Y)(M.z,{canEdit:!0,title:e,onSaveTitle:t}),config:(e,t)=>(0,i.Y)(T.A,{value:e,onChange:t,choices:a})}})}}renderOpenInSqlLabLink(e=!1){return(0,i.Y)("a",{href:this.getSQLLabUrl(),target:"_blank",rel:"noopener noreferrer",css:t=>(0,C.AH)`
          color: ${e?t.colorErrorText:t.colorText};
          font-size: ${t.fontSizeSM}px;
          text-decoration: underline;
        `,children:(0,v.t)("Open in SQL lab")})}renderSourceFieldset(){var e,t,a,n,r,o,l,s,d,c,u,p;let{datasource:m}=this.state;return(0,i.FD)("div",{children:[(0,i.FD)(eF,{children:[(0,i.Y)("span",{css:e=>(0,C.AH)`
              color: ${e.colorTextTertiary};
            `,role:"button",tabIndex:0,onClick:this.onChangeEditMode,children:this.state.isEditMode?(0,i.Y)(R.F.UnlockOutlined,{iconSize:"xl",css:e=>(0,C.AH)`
                  margin: auto ${e.sizeUnit}px auto 0;
                `}):(0,i.Y)(R.F.LockOutlined,{iconSize:"xl",css:e=>({margin:`auto ${e.sizeUnit}px auto 0`})})}),!this.state.isEditMode&&(0,i.Y)("div",{children:(0,v.t)("Click the lock to make changes.")}),this.state.isEditMode&&(0,i.Y)("div",{children:(0,v.t)("Click the lock to prevent further changes.")})]}),(0,i.Y)("div",{css:e=>(0,C.AH)`
            margin-top: ${3*e.sizeUnit}px;
          `,children:eq.map(e=>(0,i.Y)(h.s,{value:e.key,inline:!0,onChange:this.onDatasourceTypeChange.bind(this,e.key),checked:this.state.datasourceType===e.key,disabled:!this.state.isEditMode,children:e.label},e.key))}),(0,i.Y)(K.c,{}),(0,i.FD)(eu,{item:m,onChange:this.onDatasourceChange,compact:!0,children:[this.state.datasourceType===eU.virtual.key&&(0,i.Y)("div",{children:this.state.isSqla&&(0,i.FD)(i.FK,{children:[(0,i.FD)(j.Col,{xs:24,md:12,children:[(0,i.Y)(ec,{fieldKey:"databaseSelector",label:(0,v.t)("Virtual"),control:(0,i.Y)("div",{css:{marginTop:8},children:(0,i.Y)(ee.R,{db:null==m?void 0:m.database,catalog:m.catalog,schema:m.schema,onCatalogChange:e=>this.state.isEditMode&&this.onDatasourcePropChange("catalog",e),onSchemaChange:e=>this.state.isEditMode&&this.onDatasourcePropChange("schema",e),onDbChange:e=>this.state.isEditMode&&this.onDatasourcePropChange("database",e),formMode:!1,handleError:this.props.addDangerToast,readOnly:!this.state.isEditMode})})}),(0,i.Y)("div",{css:{width:"calc(100% - 34px)",marginTop:-16},children:(0,i.Y)(ec,{fieldKey:"table_name",label:(0,v.t)("Name"),control:(0,i.Y)(D.A,{controlId:"table_name",onChange:e=>{this.onDatasourcePropChange("table_name",e)},placeholder:(0,v.t)("Dataset name"),disabled:!this.state.isEditMode})})})]}),(0,i.Y)(ec,{fieldKey:"sql",label:(0,v.t)("SQL"),description:(0,v.t)("When specifying SQL, the datasource acts as a view. Superset will use this statement as a subquery while grouping and filtering on the generated parent queries.If changes are made to your SQL query, columns in your dataset will be synced when saving the dataset."),control:(null==(e=this.props.database)?void 0:e.isLoading)?(0,i.FD)(i.FK,{children:[this.renderSqlEditorOverlay(),(0,i.Y)(E.A,{hotkeys:[{name:"formatQuery",key:"ctrl+shift+f",descr:(0,v.t)("Format SQL query"),func:()=>{this.onQueryFormat()}}],language:"sql",offerEditInModal:!1,minLines:10,maxLines:1/0,readOnly:!this.state.isEditMode,resize:"both"})]}):(0,i.Y)(E.A,{css:e=>(0,C.AH)`
                            margin-top: ${3*e.sizeUnit}px;
                          `,hotkeys:[{name:"formatQuery",key:"ctrl+shift+f",descr:(0,v.t)("Format SQL query"),func:()=>{this.onQueryFormat()}}],language:"sql",offerEditInModal:!1,minLines:10,maxLines:1/0,readOnly:!this.state.isEditMode,resize:"both"}),additionalControl:(0,i.FD)("div",{css:(0,C.AH)`
                          position: absolute;
                          right: 0;
                          top: 0;
                          z-index: 2;
                          display: flex;
                        `,children:[(0,i.Y)(N.$,{disabled:null==(t=this.props.database)?void 0:t.isLoading,tooltip:(0,v.t)("Open SQL Lab in a new tab"),buttonStyle:"secondary",onClick:()=>{this.openOnSqlLab()},icon:(0,i.Y)(R.F.ExportOutlined,{iconSize:"s"})}),(0,i.Y)(N.$,{disabled:null==(a=this.props.database)?void 0:a.isLoading,tooltip:(0,v.t)("Run query"),buttonStyle:"primary",onClick:()=>{this.onQueryRun()},icon:(0,i.Y)(R.F.CaretRightFilled,{iconSize:"s"})})]})}),(null==(n=this.props.database)?void 0:n.queryResult)&&(0,i.FD)(i.FK,{children:[(0,i.FD)("div",{css:e=>(0,C.AH)`
                          margin-bottom: ${e.sizeUnit}px;
                        `,children:[(0,i.Y)("span",{css:e=>(0,C.AH)`
                            color: ${e.colorText};
                            font-size: ${e.fontSizeSM}px;
                          `,children:(0,v.t)("In this view you can preview the first 25 rows. ")}),this.renderOpenInSqlLabLink(),(0,i.Y)("span",{css:e=>(0,C.AH)`
                            color: ${e.colorText};
                            font-size: ${e.fontSizeSM}px;
                          `,children:(0,v.t)(" to see details.")})]}),(0,i.Y)(eH,{data:null==(r=this.props.database)?void 0:r.queryResult.data,queryId:null==(o=this.props.database)?void 0:o.queryResult.query.id,orderedColumnKeys:null==(l=this.props.database)?void 0:l.queryResult.columns.map(e=>e.column_name),expandedColumns:null==(s=this.props.database)?void 0:s.queryResult.expandedColumns,height:300,allowHTML:!0})]}),(null==(d=this.props.database)?void 0:d.error)&&this.renderSqlErrorMessage()]})}),this.state.datasourceType===eU.physical.key&&(0,i.Y)(j.Col,{xs:24,md:12,children:this.state.isSqla&&(0,i.Y)(ec,{fieldKey:"tableSelector",label:(0,v.t)("Physical"),control:(0,i.Y)("div",{css:{marginTop:8},children:(0,i.Y)(w.Ay,{clearable:!1,database:eY({},m.database,{database_name:(null==(c=m.database)?void 0:c.database_name)||(null==(u=m.database)?void 0:u.name)}),dbId:null==(p=m.database)?void 0:p.id,handleError:this.props.addDangerToast,catalog:m.catalog,schema:m.schema,sqlLabMode:!1,tableValue:m.table_name,onCatalogChange:this.state.isEditMode?e=>this.onDatasourcePropChange("catalog",e):void 0,onSchemaChange:this.state.isEditMode?e=>this.onDatasourcePropChange("schema",e):void 0,onDbChange:this.state.isEditMode?e=>this.onDatasourcePropChange("database",e):void 0,onTableSelectChange:this.state.isEditMode?e=>this.onDatasourcePropChange("table_name",e):void 0,readOnly:!this.state.isEditMode})}),description:(0,v.t)("The pointer to a physical table (or view). Keep in mind that the chart is associated to this Superset logical table, and this logical table points the physical table referenced here.")})})]})]})}renderErrors(){return this.state.errors.length>0?(0,i.Y)(_.F,{css:e=>({marginBottom:4*e.sizeUnit}),type:"error",message:(0,i.Y)(i.FK,{children:this.state.errors.map(e=>(0,i.Y)("div",{children:e},e))})}):null}renderMetricCollection(){let{datasource:e}=this.state,{metrics:t}=e,a=(null==t?void 0:t.length)?this.sortMetrics(t):[];return(0,i.Y)(eg,{tableColumns:["metric_name","verbose_name","expression"],sortColumns:["metric_name","verbose_name","expression"],columnLabels:{metric_name:(0,v.t)("Metric Key"),verbose_name:(0,v.t)("Label"),expression:(0,v.t)("SQL expression")},columnLabelTooltips:{metric_name:(0,v.t)("This field is used as a unique identifier to attach the metric to charts. It is also used as the alias in the SQL query.")},expandFieldset:(0,i.Y)(ej,{children:(0,i.FD)(eu,{compact:!0,children:[(0,i.Y)(ec,{fieldKey:"description",label:(0,v.t)("Description"),control:(0,i.Y)(D.A,{controlId:"description",placeholder:(0,v.t)("Description")})}),(0,i.Y)(ec,{fieldKey:"d3format",label:(0,v.t)("D3 format"),control:(0,i.Y)(D.A,{controlId:"d3format",placeholder:"%y/%m/%d"})}),(0,i.Y)(ec,{fieldKey:"currency",label:(0,v.t)("Metric currency"),control:(0,i.Y)(z.A,{currencySelectOverrideProps:{placeholder:(0,v.t)("Select or type currency symbol")},symbolSelectAdditionalStyles:(0,C.AH)`
                      max-width: 30%;
                    `})}),(0,i.Y)(ec,{label:(0,v.t)("Certified by"),fieldKey:"certified_by",description:(0,v.t)("Person or group that has certified this metric"),control:(0,i.Y)(D.A,{controlId:"certified_by",placeholder:(0,v.t)("Certified by")})}),(0,i.Y)(ec,{label:(0,v.t)("Certification details"),fieldKey:"certification_details",description:(0,v.t)("Details of the certification"),control:(0,i.Y)(D.A,{controlId:"certification_details",placeholder:(0,v.t)("Certification details")})}),(0,i.Y)(ec,{label:(0,v.t)("Warning"),fieldKey:"warning_markdown",description:(0,v.t)("Optional warning about use of this metric"),control:(0,i.Y)(E.A,{controlId:"warning_markdown",language:"markdown",offerEditInModal:!1,resize:"vertical"})})]})}),collection:a,allowAddItem:!0,onChange:this.onDatasourcePropChange.bind(this,"metrics"),itemGenerator:()=>({metric_name:(0,v.t)("<new metric>"),verbose_name:"",expression:""}),itemCellProps:{expression:()=>({width:"240px"})},itemRenderers:{metric_name:(e,t,a,n)=>(0,i.FD)(eD,{children:[n.is_certified&&(0,i.Y)($.T,{certifiedBy:n.certified_by,details:n.certification_details}),n.warning_markdown&&(0,i.Y)(Y.A,{warningMarkdown:n.warning_markdown}),(0,i.Y)(M.z,{canEdit:!0,title:e,onSaveTitle:t,maxWidth:300})]}),verbose_name:(e,t)=>(0,i.Y)(D.A,{canEdit:!0,value:e,onChange:t}),expression:(e,t)=>(0,i.Y)(E.A,{canEdit:!0,initialValue:e,onChange:t,extraClasses:["datasource-sql-expression"],language:"sql",offerEditInModal:!1,minLines:5,textAreaStyles:{minWidth:"200px",maxWidth:"450px"},resize:"both"}),description:(e,t,a)=>(0,i.Y)(eK,{label:a,formElement:(0,i.Y)(D.A,{value:e,onChange:t})}),d3format:(e,t,a)=>(0,i.Y)(eK,{label:a,formElement:(0,i.Y)(D.A,{value:e,onChange:t})})},allowDeletes:!0,stickyHeader:!0})}render(){let{datasource:e,activeTabKey:t}=this.state,{metrics:a}=e,n=(null==a?void 0:a.length)?this.sortMetrics(a):[],{theme:r}=this.props;return(0,i.FD)(eA,{"data-test":"datasource-editor",children:[this.renderErrors(),(0,i.Y)(_.F,{css:e=>({marginBottom:4*e.sizeUnit}),type:"warning",message:(0,i.FD)(i.FK,{children:[" ",(0,i.FD)("strong",{children:[(0,v.t)("Be careful.")," "]}),(0,v.t)("Changing these settings will affect all charts using this dataset, including charts owned by other people.")]})}),(0,i.Y)(eE,{id:"table-tabs","data-test":"edit-dataset-tabs",onChange:this.handleTabSelect,defaultActiveKey:t,items:[{key:eL,label:(0,v.t)("Source"),children:this.renderSourceFieldset(r)},{key:"METRICS",label:(0,i.Y)(eP,{collection:n,title:(0,v.t)("Metrics")}),children:this.renderMetricCollection()},{key:"COLUMNS",label:(0,i.Y)(eP,{collection:this.state.databaseColumns,title:(0,v.t)("Columns")}),children:(0,i.FD)(ek,{children:[(0,i.Y)(ez,{children:(0,i.Y)(eI,{children:(0,i.FD)(N.$,{buttonSize:"small",buttonStyle:"tertiary",onClick:this.syncMetadata,className:"sync-from-source",disabled:this.state.isEditMode,children:[(0,i.Y)(R.F.DatabaseOutlined,{iconSize:"m"}),(0,v.t)("Sync columns from source")]})})}),(0,i.Y)(eR,{className:"columns-table",columns:this.state.databaseColumns,datasource:e,onColumnsChange:e=>this.setColumns({databaseColumns:e}),onDatasourceChange:this.onDatasourceChange}),this.state.metadataLoading&&(0,i.Y)(Q.R,{})]})},{key:"CALCULATED_COLUMNS",label:(0,i.Y)(eP,{collection:this.state.calculatedColumns,title:(0,v.t)("Calculated columns")}),children:(0,i.Y)(ek,{children:(0,i.Y)(eR,{columns:this.state.calculatedColumns,onColumnsChange:e=>this.setColumns({calculatedColumns:e}),columnLabelTooltips:{column_name:(0,v.t)("This field is used as a unique identifier to attach the calculated dimension to charts. It is also used as the alias in the SQL query.")},onDatasourceChange:this.onDatasourceChange,datasource:e,editableColumnName:!0,showExpression:!0,allowAddItem:!0,allowEditDataType:!0,itemGenerator:()=>({column_name:(0,v.t)("<new column>"),filterable:!0,groupby:!0,expression:(0,v.t)("<enter SQL expression here>"),expanded:!0})})})},{key:"USAGE",label:(0,i.Y)(eP,{collection:{length:this.state.usageChartsCount},title:(0,v.t)("Usage")}),children:(0,i.Y)(ek,{children:(0,i.Y)(e_,{datasourceId:e.id,charts:this.state.usageCharts,totalCount:this.state.usageChartsCount,onFetchCharts:this.fetchUsageData,addDangerToast:this.props.addDangerToast})})},{key:"SETTINGS",label:(0,v.t)("Settings"),children:(0,i.FD)(j.Row,{gutter:16,children:[(0,i.Y)(j.Col,{xs:24,md:12,children:(0,i.Y)(ej,{children:this.renderSettingsFieldset()})}),(0,i.Y)(j.Col,{xs:24,md:12,children:(0,i.Y)(ej,{children:this.renderAdvancedFieldset()})})]})}]})]})}componentDidUpdate(e){if(this.props.datasource!==e.datasource){let e=this.props.datasource.columns.filter(e=>!!e.expression),t=this.state.calculatedColumns;if(e.length===t.length){let a=[],n=new Set;t.forEach(t=>{let i=t.id||t.column_name,r=e.find(e=>(e.id||e.column_name)===i);r&&(a.push(r),n.add(i))}),e.forEach(e=>{let t=e.id||e.column_name;n.has(t)||a.push(e)}),this.setState({calculatedColumns:a,databaseColumns:this.props.datasource.columns.filter(e=>!e.expression)})}}}componentDidMount(){this.isComponentMounted=!0,X().bind("ctrl+shift+f",e=>(e.preventDefault(),this.state.isEditMode&&this.onQueryFormat(),!1)),this.fetchUsageData().catch(e=>{if((null==e?void 0:e.name)!=="AbortError")throw e})}componentWillUnmount(){this.isComponentMounted=!1,Object.values(this.abortControllers).forEach(e=>{e&&e.abort()}),X().unbind("ctrl+shift+f"),this.props.resetQuery()}constructor(e){var t;super(e),this.renderSqlEditorOverlay=()=>(0,i.Y)("div",{css:e=>(0,C.AH)`
        position: absolute;
        background: ${e.colorBgLayout};
        align-items: center;
        display: flex;
        height: 100%;
        width: 100%;
        justify-content: center;
      `,children:(0,i.FD)("div",{children:[(0,i.Y)(Q.R,{position:"inline-centered"}),(0,i.Y)("span",{css:e=>(0,C.AH)`
            display: block;
            margin: ${4*e.sizeUnit}px auto;
            width: fit-content;
            color: ${e.colorText};
          `,children:(0,v.t)("We are working on your query")})]})}),this.renderSqlErrorMessage=()=>{var e;return(0,i.FD)("span",{css:e=>(0,C.AH)`
        font-size: ${e.fontSizeSM}px;
        color: ${e.colorErrorText};
      `,children:[(null==(e=this.props.database)?void 0:e.error)&&(0,v.t)("Error executing query. "),this.renderOpenInSqlLabLink(!0),(0,v.t)(" to check for details.")]})},this.state={datasource:eY({},e.datasource,{owners:e.datasource.owners.map(e=>({value:e.value||e.id,label:e.label||`${e.first_name} ${e.last_name}`})),metrics:null==(t=e.datasource.metrics)?void 0:t.map(e=>{let{certified_by:t,certification_details:a}=e,{certification:{details:n,certified_by:i}={},warning_markdown:r}=JSON.parse(e.extra||"{}")||{};return eY({},e,{certification_details:a||n,warning_markdown:r||"",certified_by:i||t})})}),errors:[],isSqla:"table"===e.datasource.datasource_type||"table"===e.datasource.type,isEditMode:!1,databaseColumns:e.datasource.columns.filter(e=>!e.expression),calculatedColumns:e.datasource.columns.filter(e=>!!e.expression),metadataLoading:!1,activeTabKey:eL,datasourceType:e.datasource.sql?eU.virtual.key:eU.physical.key,usageCharts:[],usageChartsCount:0},this.isComponentMounted=!1,this.abortControllers={formatQuery:null,formatSql:null,syncMetadata:null,fetchUsageData:null},this.onChange=this.onChange.bind(this),this.onChangeEditMode=this.onChangeEditMode.bind(this),this.onDatasourcePropChange=this.onDatasourcePropChange.bind(this),this.onDatasourceChange=this.onDatasourceChange.bind(this),this.tableChangeAndSyncMetadata=this.tableChangeAndSyncMetadata.bind(this),this.syncMetadata=this.syncMetadata.bind(this),this.setColumns=this.setColumns.bind(this),this.validateAndChange=this.validateAndChange.bind(this),this.handleTabSelect=this.handleTabSelect.bind(this),this.formatSql=this.formatSql.bind(this),this.fetchUsageData=this.fetchUsageData.bind(this),this.currencies=(0,b.A)(e.currencies).map(e=>({value:e,label:`${(0,g.Q)({symbol:e})} (${e})`}))}}eB.defaultProps={onChange:()=>{},setIsEditing:()=>{}},eB.propTypes=eN;let eW=(0,x.b)(eB),eG=(0,F.Ay)((0,c.Ng)(e=>({database:null==e?void 0:e.database}),e=>({runQuery:t=>e(function(e){var a;return(a=function*(){try{e(G(!0));let a=yield W(t);e({type:"SET_QUERY_RESULT",payload:a})}catch(t){e({type:"SET_QUERY_ERROR",payload:t.message})}finally{e(G(!1))}},function(){var e=this,t=arguments;return new Promise(function(n,i){var r=a.apply(e,t);function o(e){B(r,n,i,o,l,"next",e)}function l(e){B(r,n,i,o,l,"throw",e)}o(void 0)})})()}),resetQuery:()=>e({type:"RESET_DATABASE_STATE"}),formatQuery:(t,a)=>e(function(e){return m.A.post({endpoint:"/api/v1/sqllab/format_sql/",body:JSON.stringify({sql:t}),headers:{"Content-Type":"application/json"},signal:null==a?void 0:a.signal}).then(t=>(e({type:"SET_QUERY",payload:t.json.result}),t))})}))(eW))},22023(e,t,a){a.d(t,{e:()=>r});var n=a(22022),i=a(21346);let r=(0,i.I4)(n.Form.Item)`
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
`},26637(e,t,a){a.d(t,{E:()=>l});var n=a(2445),i=a(21346),r=a(22022);function o(){return(o=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var a=arguments[t];for(var n in a)Object.prototype.hasOwnProperty.call(a,n)&&(e[n]=a[n])}return e}).apply(this,arguments)}let l=(0,i.I4)(e=>(0,n.Y)(r.Badge,o({},e)))`
  ${({theme:e,color:t,count:a})=>`
    & > sup,
    & > sup.ant-badge-count {
      box-shadow: none;
      ${void 0!==a?`background: ${t||e.colorPrimary};`:""}
    }
  `}
`},34319(e,t,a){a.d(t,{A:()=>n});function n(e,t){return e===t||!e&&!t||!!(e&&t&&e.length===t.length&&e.every((e,a)=>e===t[a]))}},37722(e,t,a){a.d(t,{SM:()=>l,el:()=>r,wW:()=>o});var n=a(95265),i=a(45558);let r=new Map,o=(0,i.K)(n.A.get,r,({endpoint:e})=>e||"");function l(e){if(null==e||""===e)return;let t=String(e);r.forEach((e,a)=>{for(let e of[`/api/v1/dataset/${t}`,`/api/v1/dataset/${t}/`,`/api/v1/dataset/${t}?`])if(a.includes(e)){let t=a.substring(a.indexOf(e)+e.length);if(e.endsWith("/")||e.endsWith("?")||""===t||t.startsWith("/")||t.startsWith("?")){r.delete(a);break}}})}},43238(e,t,a){a.d(t,{A:()=>C});var n=a(2445),i=a(24002),r=a(5556),o=a.n(r),l=a(38221),s=a.n(l),d=a(22022),c=a(24582),h=a(30404),u=a(10129),p=a(34813),m=a(13291),f=a(98837);a(15850);var b=a(95678);function g(){return(g=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var a=arguments[t];for(var n in a)Object.prototype.hasOwnProperty.call(a,n)&&(e[n]=a[n])}return e}).apply(this,arguments)}let y={name:o().string,onChange:o().func,initialValue:o().string,height:o().number,minLines:o().number,maxLines:o().number,offerEditInModal:o().bool,language:o().oneOf([null,"json","html","sql","markdown","javascript","handlebars"]),aboveEditorSection:o().node,readOnly:o().bool,resize:o().oneOf([null,"block","both","horizontal","inline","none","vertical"]),textAreaStyles:o().object,tooltipOptions:o().object,hotkeys:o().array,debounceDelay:o().number};class v extends i.Component{componentDidUpdate(e){this.props.onChange!==e.onChange&&this.props.debounceDelay&&this.props.onChange&&(this.debouncedOnChange&&this.debouncedOnChange.cancel(),this.debouncedOnChange=s()(this.props.onChange,this.props.debounceDelay))}handleChange(e){let t="object"==typeof e?e.target.value:e;this.debouncedOnChange?this.debouncedOnChange(t):null==this.props.onChange||this.props.onChange.call(this.props,t)}componentWillUnmount(){this.debouncedOnChange&&this.debouncedOnChange.cancel()}renderEditor(e=!1){let t=e?40:this.props.minLines||12;if(this.props.language){var a,i;let r=g({border:(null==(a=this.props.theme)?void 0:a.colorBorder)?`1px solid ${this.props.theme.colorBorder}`:void 0,minHeight:`${t}em`,width:"auto"},this.props.textAreaStyles);this.props.resize&&(r.resize=this.props.resize),this.props.readOnly&&(r.backgroundColor=null==(i=this.props.theme)?void 0:i.colorBgMask);let o=e=>{var t;null==(t=this.props.hotkeys)||t.forEach(t=>{e.commands.addCommand({name:t.name,bindKey:{win:t.key,mac:t.key},exec:t.func})})},l=(0,n.Y)("div",{children:(0,n.Y)(c.S9,g({mode:this.props.language,style:r,minLines:t,maxLines:e?1e3:this.props.maxLines,editorProps:{$blockScrolling:!0},onLoad:o,defaultValue:this.props.initialValue,readOnly:this.props.readOnly},this.props,{onChange:this.handleChange.bind(this)}),this.props.name)});return this.props.tooltipOptions?(0,n.Y)(p.m,g({},this.props.tooltipOptions,{children:l})):l}let r=(0,n.Y)("div",{children:(0,n.Y)(d.Input.TextArea,{placeholder:(0,m.t)("textarea"),onChange:this.handleChange.bind(this),defaultValue:this.props.initialValue,disabled:this.props.readOnly,style:{height:this.props.height},"aria-required":this.props["aria-required"]})});return this.props.tooltipOptions?(0,n.Y)(p.m,g({},this.props.tooltipOptions,{children:r})):r}renderModalBody(){return(0,n.FD)(n.FK,{children:[(0,n.Y)("div",{children:this.props.aboveEditorSection}),this.renderEditor(!0)]})}render(){var e,t;let a=(0,n.Y)(b.A,g({},this.props));return(0,n.FD)("div",{children:[a,this.renderEditor(),this.props.offerEditInModal&&(0,n.Y)(u.g,{modalTitle:a,triggerNode:(0,n.Y)(h.$,{buttonSize:"small",style:{marginTop:null!=(t=null==(e=this.props.theme)?void 0:e.sizeUnit)?t:4},children:(0,m.t)("Edit %s in modal",this.props.language)}),modalBody:this.renderModalBody(),responsive:!0})]})}constructor(e){super(e),e.debounceDelay&&e.onChange&&(this.debouncedOnChange=s()(e.onChange,e.debounceDelay))}}v.propTypes=y,v.defaultProps={onChange:()=>{},initialValue:"",height:250,minLines:3,maxLines:10,offerEditInModal:!0,readOnly:!1,resize:null,textAreaStyles:{},tooltipOptions:{},hotkeys:[],debounceDelay:null};let C=(0,f.b)(v)},46502(e,t,a){a.d(t,{Z:()=>o});var n=a(2445),i=a(22022);function r(){return(r=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var a=arguments[t];for(var n in a)Object.prototype.hasOwnProperty.call(a,n)&&(e[n]=a[n])}return e}).apply(this,arguments)}let o=Object.assign(e=>{var{padded:t}=e,a=function(e,t){if(null==e)return{};var a,n,i={},r=Object.keys(e);for(n=0;n<r.length;n++)t.indexOf(a=r[n])>=0||(i[a]=e[a]);return i}(e,["padded"]);return(0,n.Y)(i.Card,r({},a,{css:e=>({".ant-card-body":{padding:t?4*e.sizeUnit:e.sizeUnit}})}))},{Meta:i.Card.Meta})},48446(e,t,a){a.d(t,{Ay:()=>b,fn:()=>m,pX:()=>f});var n=a(2445),i=a(21346),r=a(17437),o=a(22022),l=a(67675);function s(){return(s=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var a=arguments[t];for(var n in a)Object.prototype.hasOwnProperty.call(a,n)&&(e[n]=a[n])}return e}).apply(this,arguments)}let d=e=>{var{animated:t=!1,allowOverflow:a=!0,fullHeight:l=!1,tabBarStyle:d,contentStyle:c}=e,h=function(e,t){if(null==e)return{};var a,n,i={},r=Object.keys(e);for(n=0;n<r.length;n++)t.indexOf(a=r[n])>=0||(i[a]=e[a]);return i}(e,["animated","allowOverflow","fullHeight","tabBarStyle","contentStyle"]);let u={paddingLeft:4*(0,i.DP)().sizeUnit},p=s({},u,d);return(0,n.Y)(o.Tabs,s({animated:t},h,{tabBarStyle:p,css:e=>(0,r.AH)`
        overflow: ${a?"visible":"hidden"};
        ${l&&"height: 100%;"}

        .ant-tabs-content-holder {
          overflow: ${a?"visible":"auto"};
          ${l&&"height: 100%;"}
        }
        .ant-tabs-content {
          ${l&&"height: 100%;"}
        }
        .ant-tabs-tabpane {
          ${l&&"height: 100%;"}
          ${c}
        }
        .ant-tabs-tab {
          flex: 1 1 auto;

          .short-link-trigger.btn {
            padding: 0 ${e.sizeUnit}px;
            & > .fa.fa-link {
              top: 0;
            }
          }
        }
        .ant-tabs-tab-btn {
          display: flex;
          flex: 1 1 auto;
          align-items: center;
          justify-content: center;
          font-size: ${e.fontSizeSM}px;
          text-align: center;
          user-select: none;
          .required {
            margin-left: ${e.sizeUnit/2}px;
            color: ${e.colorError};
          }
          &:focus-visible {
            box-shadow: none;
          }
        }
      `}))},c=(0,i.I4)(o.Tabs.TabPane)``,h=Object.assign(d,{TabPane:c}),u=(0,i.I4)(d)`
  ${({theme:e,contentStyle:t})=>`
    .ant-tabs-content-holder {
      background: ${e.colorBgContainer};
      ${t}
    }

    & > .ant-tabs-nav {
      margin-bottom: 0;
    }

    .ant-tabs-tab-remove {
      padding-top: 0;
      padding-bottom: 0;
      height: ${6*e.sizeUnit}px;
    }
  `}
`,p=(0,i.I4)(l.F.CloseOutlined)`
  color: ${({theme:e})=>e.colorIcon};
`,m=Object.assign(u,{TabPane:c});m.defaultProps={type:"editable-card",animated:{inkBar:!0,tabPane:!1}},m.TabPane.defaultProps={closeIcon:(0,n.Y)(p,{iconSize:"s",role:"button",tabIndex:0})};let f=Object.assign((0,i.I4)(m)`
  &.ant-tabs-card > .ant-tabs-nav .ant-tabs-tab {
    margin: 0 ${({theme:e})=>4*e.sizeUnit}px;
    padding: ${({theme:e})=>`${3*e.sizeUnit}px ${e.sizeUnit}px`};
    background: transparent;
    border: none;
  }

  &.ant-tabs-card > .ant-tabs-nav .ant-tabs-ink-bar {
    visibility: visible;
  }

  .ant-tabs-tab-btn {
    font-size: ${({theme:e})=>e.fontSize}px;
  }

  .ant-tabs-tab-remove {
    margin-left: 0;
    padding-right: 0;
  }

  .ant-tabs-nav-add {
    min-width: unset !important;
    background: transparent !important;
    border: none !important;
  }
`,{TabPane:c}),b=h},51156(e,t,a){a.d(t,{Ay:()=>S,Kt:()=>x,cs:()=>C});var n=a(2445),i=a(24002),r=a(13291),o=a(94149),l=a(21346),s=a(93666),d=a(80520),c=a(2650),h=a(67675),u=a(37013),p=a(65061),m=a(9100),f=a(11960),b=a(35050);function g(){return(g=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var a=arguments[t];for(var n in a)Object.prototype.hasOwnProperty.call(a,n)&&(e[n]=a[n])}return e}).apply(this,arguments)}let y=l.I4.div`
  ${({theme:e})=>`
    .refresh {
      display: flex;
      align-items: center;
      width: 30px;
      margin-left: ${e.sizeUnit}px;
    }

    .section {
      display: flex;
      flex-direction: row;
      align-items: center;
    }

    .divider {
      border-bottom: 1px solid ${e.colorSplit};
      margin: 15px 0;
    }

    .table-length {
      color: ${e.colorTextSecondary};
    }

    .select {
      flex: 1;
      max-width: calc(100% - ${e.sizeUnit+30}px)
    }
  `}
`,v=l.I4.span`
  align-items: center;
  display: flex;
  white-space: nowrap;

  svg,
  small {
    margin-right: ${({theme:e})=>e.sizeUnit}px;
  }
`,C=({table:e})=>{let{value:t,type:a,extra:i}=e;return(0,n.FD)(v,{title:t,children:["view"===a?(0,n.Y)(h.F.FunctionOutlined,{iconSize:"m"}):"materialized_view"===a?(0,n.Y)(h.F.ProfileOutlined,{iconSize:"m"}):(0,n.Y)(h.F.TableOutlined,{iconSize:"m"}),(null==i?void 0:i.certification)&&(0,n.Y)(d.T,{certifiedBy:i.certification.certified_by,details:i.certification.details,size:"l"}),(null==i?void 0:i.warning_markdown)&&(0,n.Y)(m.A,{warningMarkdown:i.warning_markdown,size:"l",marginRight:4}),t]})},_=({database:e,emptyState:t,formMode:a=!1,getDbList:l,handleError:d,isDatabaseSelectEnabled:h=!0,onDbChange:m,onCatalogChange:g,onSchemaChange:v,readOnly:_=!1,onEmptyResults:x,catalog:S,schema:Y,sqlLabMode:w=!0,tableSelectMode:A="single",tableValue:D,onTableSelectChange:E,customTableOptionLabelRenderer:T})=>{let F,z,O,{addSuccessToast:k}=(0,f.Yf)(),[I,$]=(0,i.useState)(S),[M,L]=(0,i.useState)(Y),[q,U]=(0,i.useState)(void 0),{currentData:P,isFetching:R,refetch:K}=(0,b.ty)({dbId:null==e?void 0:e.id,catalog:I,schema:M,onSuccess:(e,t)=>{t&&k((0,r.t)("List updated"))},onError:e=>{(0,o.h4)(e).then(e=>{d((0,o.hi)((0,r.t)("There was an error loading the tables"),e))})}}),j=(0,i.useMemo)(()=>P?P.options.map(e=>({value:e.value,label:T?T(e):(0,n.Y)(C,{table:e}),text:e.value})):[],[P,T]);(0,i.useEffect)(()=>{void 0===e&&($(void 0),L(void 0),U(void 0))},[e,A]),(0,i.useEffect)(()=>{"single"===A?U(j.find(e=>e.value===D)):U((null==j?void 0:j.filter(e=>e&&(null==D?void 0:D.includes(e.value))))||[])},[j,D,A]);let N=(0,i.useMemo)(()=>(e,t)=>{let a=e.trim().toLowerCase(),{value:n}=t;return n.toLowerCase().includes(a)},[]);return(0,n.FD)(y,{children:[(0,n.Y)(c.RA,{db:e,emptyState:t,formMode:a,getDbList:l,handleError:d,onDbChange:_?void 0:e=>{m&&m(e),$(void 0),L(void 0),U("single"===A?void 0:[])},onEmptyResults:x,onCatalogChange:_?void 0:e=>{$(e),g&&g(e),L(void 0),U("single"===A?void 0:[])},catalog:I,onSchemaChange:_?void 0:e=>{L(e),v&&v(e),U("single"===A?void 0:[])},schema:M,sqlLabMode:w,isDatabaseSelectEnabled:h&&!_,readOnly:_}),w&&!a&&(0,n.Y)("div",{className:"divider"}),(F=w?(0,r.t)("See table schema"):(0,r.t)("Table"),z=(0,n.Y)(s.A,{ariaLabel:(0,r.t)("Select table or type to search tables"),disabled:M&&!a&&_||!M,filterOption:N,labelInValue:!0,loading:R,name:"select-table",onChange:e=>{M?null==E||E(Array.isArray(e)?e.map(e=>null==e?void 0:e.value):null==e?void 0:e.value,I,M):U(e)},options:j,placeholder:(0,r.t)("Select table or type to search tables"),showSearch:!0,mode:A,value:q,allowClear:"multiple"===A,allowSelectAll:!1}),O=!_&&(0,n.Y)(p.A,{onClick:()=>K(),tooltipContent:(0,r.t)("Force refresh table list")}),(0,n.FD)(n.FK,{children:[(0,n.Y)(u.q,{children:F}),(0,n.FD)("div",{className:"section",children:[(0,n.Y)("span",{className:"select",children:z}),(0,n.Y)("span",{className:"refresh",children:O})]})]}))]})},x=e=>(0,n.Y)(_,g({tableSelectMode:"multiple"},e)),S=_},59927(e,t,a){a.d(t,{A:()=>s,Q:()=>o});var n=a(40668),i=a(58097),r=a(6603);let o=e=>{var t;return null==(t=new Intl.NumberFormat("en-US",{style:"currency",currency:e.symbol}).formatToParts(1).find(e=>"currency"===e.type))?void 0:t.value};class l extends n.A{hasValidCurrency(){var e;return!!(null==(e=this.currency)?void 0:e.symbol)}getNormalizedD3Format(){return this.d3Format.replace(/\$/g,"")}normalizeForCurrency(e){return e.replace(/%/g,"")}format(e){let t=(0,r.gV)(this.getNormalizedD3Format())(e);if(!this.hasValidCurrency())return t;let a=this.normalizeForCurrency(t);return"prefix"===this.currency.symbolPosition?`${o(this.currency)} ${a}`:`${a} ${o(this.currency)}`}constructor(e){super(e=>this.format(e)),this.d3Format=e.d3Format||i.A.SMART_NUMBER,this.currency=e.currency,this.locale=e.locale||"en-US"}}let s=l},76106(e,t,a){a.d(t,{z:()=>b});var n=a(2445),i=a(13291),r=a(21346),o=a(17437),l=a(24002),s=a(46942),d=a.n(s),c=a(34813),h=a(80520),u=a(22022);function p(){return(p=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var a=arguments[t];for(var n in a)Object.prototype.hasOwnProperty.call(a,n)&&(e[n]=a[n])}return e}).apply(this,arguments)}let m=(0,r.I4)(h.T)`
  vertical-align: middle;
`,f=r.I4.span`
  &.editable-title {
    display: inline;
    &.editable-title--editing {
      width: 100%;
    }

    input,
    textarea {
      outline: none;
      background: transparent;
      box-shadow: none;
      cursor: initial;
      font-feature-settings:
        'liga' 0,
        'calt' 0;
      font-variant-ligatures: none;
      font-weight: bold;
    }

    input[type='text'],
    textarea {
      color: ${({theme:e})=>e.colorTextTertiary};
      border-radius: ${({theme:e})=>e.sizeUnit}px;
      font-size: ${({theme:e})=>e.fontSizeLG}px;
      padding: ${({theme:e})=>e.sizeUnit/2}px;
      min-height: 100px;
      width: 95%;
    }

    &.datasource-sql-expression {
      min-width: 315px;
      width: 100%;
    }
  }
`;function b(e){var{canEdit:t=!1,editing:a=!1,extraClasses:r,noPermitTooltip:s,onSaveTitle:h,showTooltip:b=!0,style:g,title:y="",defaultTitle:v="",placeholder:C="",certifiedBy:_,certificationDetails:x,renderLink:S,maxWidth:Y,autoSize:w=!0,onEditingChange:A}=e,D=function(e,t){if(null==e)return{};var a,n,i={},r=Object.keys(e);for(n=0;n<r.length;n++)t.indexOf(a=r[n])>=0||(i[a]=e[a]);return i}(e,["canEdit","editing","extraClasses","noPermitTooltip","onSaveTitle","showTooltip","style","title","defaultTitle","placeholder","certifiedBy","certificationDetails","renderLink","maxWidth","autoSize","onEditingChange"]);let[E,T]=(0,l.useState)(a),[F,z]=(0,l.useState)(y),[O,k]=(0,l.useState)(y),[I,$]=(0,l.useState)(0),M=(0,l.useRef)(null);function L(){let e=F.trim();if(t){if(T(!1),!e.length)return void z(O);O!==e&&k(e),y!==e&&h(e)}}(0,l.useEffect)(()=>{var e,t;let{font:a}=window.getComputedStyle((null==(t=M.current)||null==(e=t.resizableTextArea)?void 0:e.textArea)||document.body);$(Math.min(function(e,t="14px Arial"){let a=document.createElement("canvas").getContext("2d");return a?(a.font=t,a.measureText(e).width):0}(F||"",a)+20,"number"==typeof Y?Y:1/0))},[F]),(0,l.useEffect)(()=>{y!==F&&(k(F),z(y))},[y]),(0,l.useEffect)(()=>{if(E&&M.current){var e;let t=null==(e=M.current.resizableTextArea)?void 0:e.textArea;if(t){t.focus();let{length:e}=t.value;t.setSelectionRange(e,e),t.scrollTop=t.scrollHeight}}null==A||A(E)},[E,A]);let q=F;E||F||(q=v||y);let U=(0,n.Y)(u.Input.TextArea,{size:"small","data-test":"textarea-editable-title-input",ref:M,value:q,className:y?void 0:"text-muted",onChange:function(e){t&&z(e.target.value)},onBlur:L,onClick:function(){var e,a;if(!t||E)return;let n=null==(a=M.current)||null==(e=a.resizableTextArea)?void 0:e.textArea;if(n){n.focus();let{length:e}=n.value;n.setSelectionRange(e,e)}T(!0)},onKeyDown:function(e){["Backspace","Delete"," ","ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(e.key)&&e.stopPropagation(),"Enter"===e.key&&(e.preventDefault(),L())},onPressEnter:function(e){e.preventDefault(),L()},placeholder:C,variant:E?"outlined":"borderless",autoSize:!!w&&{minRows:1,maxRows:3},css:e=>(0,o.AH)`
        && {
          width: ${I}px;
          min-width: ${10*e.sizeUnit}px;
          transition: auto;
        }
      `});return b&&!E&&(U=(0,n.Y)(c.m,{id:"title-tooltip",placement:"topLeft",title:t?(0,i.t)("Click to edit"):s||(0,i.t)("You don't have the rights to alter this title."),children:U})),t||(U=S?S(q||""):(0,n.Y)("span",{"data-test":"span-title",children:q})),(0,n.FD)(f,p({"data-test":"editable-title",className:d()("editable-title",r,t&&"editable-title--editable",E&&"editable-title--editing"),style:g,editing:E,canEdit:t},D,{children:[_&&(0,n.FD)(n.FK,{children:[(0,n.Y)(m,{certifiedBy:_,details:x,size:"xl"})," "]}),U]}))}},80520(e,t,a){a.d(t,{T:()=>s});var n=a(2445),i=a(13291),r=a(21346),o=a(67675),l=a(34813);function s({certifiedBy:e,details:t,size:a="l"}){let s=(0,r.DP)();return(0,n.Y)(l.m,{id:"certified-details-tooltip",title:(0,n.FD)(n.FK,{children:[e&&(0,n.Y)("div",{children:(0,n.Y)("strong",{children:(0,i.t)("Certified by %s",e)})}),(0,n.Y)("div",{children:t})]}),children:(0,n.Y)(o.F.Certified,{iconColor:s.colorPrimary,iconSize:a})})}},81567(e,t,a){a.d(t,{A:()=>i});var n=a(13291);function i(e){return!!(e&&Number.isNaN(Number(e)))&&(0,n.t)("is expected to be a number")}},83734(e,t,a){a.d(t,{l:()=>o});var n=a(2445),i=a(22022);function r(){return(r=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var a=arguments[t];for(var n in a)Object.prototype.hasOwnProperty.call(a,n)&&(e[n]=a[n])}return e}).apply(this,arguments)}let o=Object.assign(function(e){return(0,n.Y)(i.Form,r({},e))},{useForm:i.Form.useForm,Item:i.Form.Item,List:i.Form.List,ErrorList:i.Form.ErrorList,Provider:i.Form.Provider})},90300(e,t,a){a.d(t,{c:()=>l});var n=a(2445),i=a(17437),r=a(22022);function o(){return(o=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var a=arguments[t];for(var n in a)Object.prototype.hasOwnProperty.call(a,n)&&(e[n]=a[n])}return e}).apply(this,arguments)}function l(e){return(0,n.Y)(r.Divider,o({css:e=>(0,i.AH)`
        margin: ${e.margin}px 0;
      `},e))}},95678(e,t,a){a.d(t,{A:()=>u});var n=a(2445),i=a(13291),r=a(21346),o=a(17437),l=a(63278),s=a(34813),d=a(23941),c=a(67675);let h=(0,o.AH)`
  &.anticon {
    font-size: unset;
    overflow: visible;
    display: inline-block;
    vertical-align: middle;
    line-height: 1;
    padding-bottom: 0.1em;
    .anticon {
      line-height: unset;
      vertical-align: unset;
      overflow: visible;
    }
  }
`,u=({name:e,label:t,description:a,validationErrors:u=[],renderTrigger:p=!1,rightNode:m,leftNode:f,onClick:b,hovered:g=!1,tooltipOnClick:y=()=>{},warning:v,danger:C})=>{let _=(0,r.DP)();return t?(0,n.FD)("div",{className:"ControlHeader","data-test":`${e}-header`,children:[(0,n.Y)("div",{className:"pull-left",children:(0,n.FD)(l.l,{css:e=>(0,o.AH)`
            margin-bottom: ${.5*e.sizeUnit}px;
            position: relative;
            font-size: ${e.fontSizeSM}px;
            overflow: visible;
            padding-bottom: 0.1em;
          `,htmlFor:e,children:[f&&(0,n.FD)("span",{children:[f," "]}),(0,n.Y)("span",{role:"button",tabIndex:0,onClick:b,style:{cursor:b?"pointer":""},children:t})," ",v&&(0,n.FD)("span",{children:[(0,n.Y)(s.m,{id:"error-tooltip",placement:"top",title:v,children:(0,n.Y)(c.F.WarningOutlined,{iconColor:_.colorWarning,css:(0,o.AH)`
                    vertical-align: baseline;
                  `,iconSize:"s"})})," "]}),C&&(0,n.FD)("span",{children:[(0,n.Y)(s.m,{id:"error-tooltip",placement:"top",title:C,children:(0,n.Y)(c.F.CloseCircleOutlined,{iconColor:_.colorErrorText,iconSize:"s"})})," "]}),(null==u?void 0:u.length)>0&&(0,n.FD)("span",{"data-test":"error-tooltip",css:(0,o.AH)`
                cursor: pointer;
              `,children:[(0,n.Y)(s.m,{id:"error-tooltip",placement:"top",title:null==u?void 0:u.join(" "),children:(0,n.Y)(c.F.ExclamationCircleOutlined,{iconColor:_.colorError})})," "]}),g?(0,n.FD)("span",{css:()=>(0,o.AH)`
          position: absolute;
          top: 50%;
          right: 0;
          padding-left: ${_.sizeUnit}px;
          transform: translate(100%, -50%);
          white-space: nowrap;
        `,children:[a&&(0,n.FD)("span",{children:[(0,n.Y)(s.m,{id:"description-tooltip",title:a,placement:"top",children:(0,n.Y)(c.F.InfoCircleOutlined,{css:h,onClick:y})})," "]}),p&&(0,n.FD)("span",{children:[(0,n.Y)(d.I,{label:(0,i.t)("bolt"),tooltip:(0,i.t)("Changing this control takes effect instantly"),placement:"top",type:"notice"})," "]})]}):null]})}),m&&(0,n.Y)("div",{className:"pull-right",children:m}),(0,n.Y)("div",{className:"clearfix"})]}):null}}}]);