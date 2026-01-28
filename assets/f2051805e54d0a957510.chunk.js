"use strict";(globalThis.webpackChunksuperset=globalThis.webpackChunksuperset||[]).push([[7023],{31656(e,t,l){l.d(t,{A:()=>a});var n=l(58168),r=l(24002);let i={icon:{tag:"svg",attrs:{viewBox:"64 64 896 896",focusable:"false"},children:[{tag:"path",attrs:{d:"M868 545.5L536.1 163a31.96 31.96 0 00-48.3 0L156 545.5a7.97 7.97 0 006 13.2h81c4.6 0 9-2 12.1-5.5L474 300.9V864c0 4.4 3.6 8 8 8h60c4.4 0 8-3.6 8-8V300.9l218.9 252.3c3 3.5 7.4 5.5 12.1 5.5h81c6.8 0 10.5-8 6-13.2z"}}]},name:"arrow-up",theme:"outlined"};var o=l(12226);let a=r.forwardRef(function(e,t){return r.createElement(o.A,(0,n.A)({},e,{ref:t,icon:i}))})},75163(e,t,l){l.d(t,{A:()=>a});var n=l(58168),r=l(24002);let i={icon:{tag:"svg",attrs:{viewBox:"64 64 896 896",focusable:"false"},children:[{tag:"path",attrs:{d:"M862 465.3h-81c-4.6 0-9 2-12.1 5.5L550 723.1V160c0-4.4-3.6-8-8-8h-60c-4.4 0-8 3.6-8 8v563.1L255.1 470.8c-3-3.5-7.4-5.5-12.1-5.5h-81c-6.8 0-10.5 8.1-6 13.2L487.9 861a31.96 31.96 0 0048.3 0L868 478.5c4.5-5.2.8-13.2-6-13.2z"}}]},name:"arrow-down",theme:"outlined"};var o=l(12226);let a=r.forwardRef(function(e,t){return r.createElement(o.A,(0,n.A)({},e,{ref:t,icon:i}))})},97023(e,t,l){l.r(t),l.d(t,{default:()=>eB});var n=l(2445),r=l(13291),i=l(42964),o=l(12491),a=l(24002),u=l(2404),s=l.n(u),d=l(32450),c=l(9818),p=l(80346),g=l(42877),v=l(38221),h=l.n(v),f=l(17451),m=l(50329),b=l(68e3),y=l(97),x=l(93666),C=l(21346),w=l(17437);let F=C.I4.div`
  ${({theme:e})=>`
    display: flex;
    width: 100%;

    .three-dots-menu {
      align-self: center;
      margin-left: ${e.sizeUnit}px;
      cursor: pointer;
      padding: ${e.sizeUnit/2}px;
      border-radius: ${e.borderRadius}px;
      margin-top: ${.75*e.sizeUnit}px;
    }
  `}
`,S=C.I4.div`
  ${({theme:e})=>`
    width: 100%;
    display: flex;
    align-items: center;
    cursor: pointer;
    padding: 0 ${2*e.sizeUnit}px;
    overflow: hidden;
  `}
`,$=C.I4.span`
  ${({theme:e})=>`
    font-weight: ${e.fontWeightStrong};
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    display: block;
    max-width: 100%;
  `}
`,k=C.I4.div`
  ${({theme:e})=>`
    display: flex;
    align-items: center;
    margin-left: ${2*e.sizeUnit}px;
  `}
`,M=C.I4.div`
  align-self: flex-end;
  margin-left: auto;
  cursor: pointer;

  padding: 3px 4px;
  overflow: hidden;
  cursor: pointer;
  border-radius: 4px;

  ${({isFilterActive:e})=>e&&(0,w.AH)`
      background: linear-gradient(
        var(--ag-icon-button-active-background-color),
        var(--ag-icon-button-active-background-color)
      );
      ::after {
        background-color: var(--ag-accent-color);
        border-radius: 50%;
        content: '';
        height: 6px;
        position: absolute;
        right: 4px;
        width: 6px;
      }
    `}

  svg {
    ${({isFilterActive:e})=>e&&(0,w.AH)`
        clip-path: path('M8,0C8,4.415 11.585,8 16,8L16,16L0,16L0,0L8,0Z');
        color: var(--ag-icon-button-active-color);
      `}

    :hover {
      ${({isFilterActive:e})=>!e&&(0,w.AH)`
          background-color: var(--ag-icon-button-hover-background-color);
          box-shadow: 0 0 0 var(--ag-icon-button-background-spread)
            var(--ag-icon-button-hover-background-color);
          color: var(--ag-icon-button-hover-color);
          border-radius: var(--ag-icon-button-border-radius);
        `}
    }
  }
`,I=C.I4.div`
  ${({theme:e})=>`
    min-width: ${45*e.sizeUnit}px;
    padding: ${e.sizeUnit}px 0;

    .menu-item {
      padding: ${2*e.sizeUnit}px ${4*e.sizeUnit}px;
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: ${2*e.sizeUnit}px;

      &:hover {
        background-color: ${e.colorPrimaryBgHover};
      }
    }

    .menu-divider {
      height: 1px;
      background-color: ${e.colorBorderSecondary};
      margin: ${e.sizeUnit}px 0;
    }
  `}
`,z=C.I4.div`
  position: relative;
  display: inline-block;
`,A=C.I4.div`
  ${({theme:e})=>`
      position: fixed;
      box-shadow: var(--ag-menu-shadow);
      border-radius: ${e.sizeUnit}px;
      z-index: 99;
      min-width: ${50*e.sizeUnit}px;
      background: var(--ag-menu-background-color);
      border: var(--ag-menu-border);
      box-shadow: var(--ag-menu-shadow);
      color: var(--ag-menu-text-color);

    `}
`,T=C.I4.div`
  ${({theme:e})=>`
    border: 1px solid ${e.colorBorderSecondary};
    display: flex;
    align-items: center;
    justify-content: flex-end;
    padding: ${2*e.sizeUnit}px ${4*e.sizeUnit}px;
    border-top: 1px solid ${e.colorBorderSecondary};
    font-size: ${e.fontSize}px;
    color: ${e.colorTextBase};
    transform: translateY(-${e.sizeUnit}px);
    background: ${e.colorBgBase};
  `}
`,N=C.I4.div`
  ${({theme:e})=>`
    position: relative;
    margin-left: ${2*e.sizeUnit}px;
    display: inline-block;
    min-width: ${17*e.sizeUnit}px;
    overflow: hidden;
  `}
`,D=C.I4.span`
  ${({theme:e})=>`
    margin: 0 ${6*e.sizeUnit}px;
    span {
      font-weight: ${e.fontWeightStrong};
    }
  `}
`,P=C.I4.span`
  ${({theme:e})=>`
    span {
      font-weight: ${e.fontWeightStrong};
    }
  `}
`,Y=C.I4.div`
  ${({theme:e})=>`
    display: flex;
    gap: ${3*e.sizeUnit}px;
  `}
`,O=C.I4.div`
  ${({theme:e,disabled:t})=>`
    cursor: ${t?"not-allowed":"pointer"};
    display: flex;
    align-items: center;
    justify-content: center;

    svg {
      height: ${3*e.sizeUnit}px;
      width: ${3*e.sizeUnit}px;
      fill: ${t?e.colorTextQuaternary:e.colorTextSecondary};
    }
  `}
`,E=(0,C.I4)(x.A)`
  ${({theme:e})=>`
    width: ${30*e.sizeUnit}px;
    margin-right: ${2*e.sizeUnit}px;
  `}
`,U=C.I4.div`
  max-width: 242px;
  ${({theme:e})=>`
    padding: 0 ${2*e.sizeUnit}px;
    color: ${e.colorTextBase};
    font-size: ${e.fontSizeSM}px;
  `}
`,B=C.I4.span`
  ${({theme:e})=>`
    color: ${e.colorTextLabel};
  `}
`,L=C.I4.span`
  ${({theme:e})=>`
    float: right;
    font-size: ${e.fontSizeSM}px;
  `}
`,G=C.I4.div`
  ${({theme:e})=>`
    display: flex;
    align-items: center;
    gap: ${e.sizeUnit}px;
  `}
`,R=C.I4.div`
  ${({theme:e})=>`
    font-weight: ${e.fontWeightStrong};
  `}
`,W=C.I4.div`
  ${({theme:e,height:t})=>(0,w.AH)`
    height: ${t}px;

    --ag-background-color: ${e.colorBgBase};
    --ag-foreground-color: ${e.colorText};
    --ag-header-background-color: ${e.colorBgBase};
    --ag-header-foreground-color: ${e.colorText};

    .dt-is-filter {
      cursor: pointer;
      :hover {
        background-color: ${e.colorFillContentHover};
      }
    }

    .dt-is-active-filter {
      background: ${e.colorPrimaryBg};
      :hover {
        background-color: ${e.colorFillContentHover};
      }
    }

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

    .ag-container {
      border-radius: 0px;
      border: var(--ag-wrapper-border);
    }

    .ag-input-wrapper {
      ::before {
        z-index: 100;
      }
    }

    .filter-popover {
      z-index: 1 !important;
    }

    .search-container {
      display: flex;
      justify-content: flex-end;
      margin-bottom: ${4*e.sizeUnit}px;
    }

    .dropdown-controls-container {
      display: flex;
      justify-content: flex-end;
    }

    .time-comparison-dropdown {
      display: flex;
      padding-right: ${4*e.sizeUnit}px;
      padding-top: ${1.75*e.sizeUnit}px;
      height: fit-content;
    }

    .ag-header {
      font-size: ${e.fontSizeSM}px;
      font-weight: ${e.fontWeightStrong};
    }

    .ag-row {
      font-size: ${e.fontSizeSM}px;
    }

    .ag-spanned-row {
      font-size: ${e.fontSizeSM}px;
      font-weight: ${e.fontWeightStrong};
    }

    .ag-root-wrapper {
      border-radius: 0px;
    }
    .search-by-text-container {
      display: flex;
      align-items: center;
    }

    .search-by-text {
      margin-right: ${2*e.sizeUnit}px;
    }

    .ant-popover-inner {
      padding: 0px;
    }

    .input-container {
      margin-left: auto;
    }

    .input-wrapper {
      position: relative;
      display: flex;
      align-items: center;
      overflow: visible;
    }

    .input-wrapper svg {
      pointer-events: none;
      transform: translate(${7*e.sizeUnit}px, ${e.sizeUnit/2}px);
      color: ${e.colorTextBase};
    }

    .input-wrapper input {
      color: ${e.colorText};
      font-size: ${e.fontSizeSM}px;
      padding: ${1.5*e.sizeUnit}px ${3*e.sizeUnit}px
        ${1.5*e.sizeUnit}px ${8*e.sizeUnit}px;
      line-height: 1.8;
      border-radius: ${e.borderRadius}px;
      border: 1px solid ${e.colorBorderSecondary};
      background-color: transparent;
      outline: none;

      &:focus {
        border-color: ${e.colorPrimary};
      }

      &::placeholder {
        color: ${e.colorTextQuaternary};
      }
    }
  `}
`,H=({currentPage:e=0,pageSize:t=10,totalRows:l=0,pageSizeOptions:i=[10,20,50,100,200],onServerPaginationChange:o=()=>{},onServerPageSizeChange:a=()=>{},sliceId:u})=>{let s,d,c,p,g=Math.ceil(l/t),v=Math.min((e+1)*t,l),h=i.map(e=>({value:e,label:e}));return(0,n.FD)(T,{children:[(0,n.Y)("span",{children:(0,r.t)("Page Size:")}),(0,n.Y)(N,{children:(0,n.Y)(x.A,{value:`${t}`,options:h,onChange:e=>{a(Number(e))},getPopupContainer:()=>document.getElementById(`chart-id-${u}`)})}),(0,n.FD)(D,{children:[(0,n.Y)("span",{children:e*t+1})," ",(0,r.t)("to")," ",(0,n.Y)("span",{children:v})," ",(0,r.t)("of")," ",(0,n.Y)("span",{children:l})]}),(0,n.FD)(Y,{children:[(0,n.Y)(O,{onClick:(s=0===e,()=>{s||o(0,t)}),disabled:0===e,children:(0,n.Y)(f.A,{})}),(0,n.Y)(O,{onClick:(d=0===e,()=>{d||o(e-1,t)}),disabled:0===e,children:(0,n.Y)(m.A,{})}),(0,n.FD)(P,{children:[(0,r.t)("Page")," ",(0,n.Y)("span",{children:e+1})," ",(0,r.t)("of")," ",(0,n.Y)("span",{children:g})]}),(0,n.Y)(O,{onClick:(c=e>=g-1,()=>{c||o(e+1,t)}),disabled:e>=g-1,children:(0,n.Y)(b.A,{})}),(0,n.Y)(O,{onClick:(p=e>=g-1,()=>{p||o(g-1,t)}),disabled:e>=g-1,children:(0,n.Y)(y.A,{})})]})]})},j=function({value:e,onChange:t,searchOptions:l}){var r,i;return(0,n.Y)(E,{className:"search-select",value:e||(null!=(i=null==l||null==(r=l[0])?void 0:r.value)?i:""),options:l,onChange:t})},q=e=>{if(Array.isArray(e)&&e.length>0){var t,l;return[{colId:null==(t=e[0])?void 0:t.id,sort:(null==(l=e[0])?void 0:l.desc)?"desc":"asc"}]}return[]};var K=l(62193),V=l.n(K),Z=l(36306),J=l(33396);function Q(e,t,l,n,r,i,o){try{var a=e[i](o),u=a.value}catch(e){l(e);return}a.done?t(u):Promise.resolve(u).then(n,r)}function _(e){return function(){var t=this,l=arguments;return new Promise(function(n,r){var i=e.apply(t,l);function o(e){Q(i,n,r,o,a,"next",e)}function a(e){Q(i,n,r,o,a,"throw",e)}o(void 0)})}}function X(e,t,l,n,r,i,o){try{var a=e[i](o),u=a.value}catch(e){l(e);return}a.done?t(u):Promise.resolve(u).then(n,r)}function ee(){return(ee=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var l=arguments[t];for(var n in l)Object.prototype.hasOwnProperty.call(l,n)&&(e[n]=l[n])}return e}).apply(this,arguments)}p.syG.registerModules([p.JKr,p.Q90]);let et=new Map,el=(0,a.memo)(({gridHeight:e,data:t=[],colDefsFromProps:l,includeSearch:i,allowRearrangeColumns:o,pagination:u,pageSize:p,serverPagination:v,rowCount:f,onServerPaginationChange:m,serverPaginationData:b,onServerPageSizeChange:y,searchOptions:x,onSearchColChange:C,onSearchChange:w,onSortChange:F,id:S,percentMetrics:$,serverPageLength:k,hasServerPageLengthChanged:M,handleCrossFilter:I,isActiveFilterValue:z,renderTimeComparisonDropdown:A,cleanedTotals:T,showTotals:N,width:D,onColumnStateChange:P,onFilterChanged:Y,metricColumns:O=[],chartState:E})=>{let U,B,L=(0,a.useRef)(null),G=(0,a.useRef)(null),R=(0,a.useMemo)(()=>t,[t]),W=(0,a.useRef)(null),K=(0,a.useRef)(null),Q=(0,a.useRef)(0),el=`search-${S}`,en=(U=(null==E?void 0:E.filterModel)&&!V()(E.filterModel)?E.filterModel:void 0,B=v&&(null==b?void 0:b.agGridFilterModel)&&!V()(b.agGridFilterModel)?b.agGridFilterModel:void 0,null!=U?U:B),er=ee({},v&&{sort:{sortModel:q((null==b?void 0:b.sortBy)||[])}},en&&{filter:{filterModel:en}}),ei=(0,a.useMemo)(()=>({filter:!0,sortable:!0,resizable:!0,minWidth:100}),[]),eo=(0,a.useMemo)(()=>({height:e,width:D}),[e,D]),[ea,eu]=(0,a.useState)(),[es,ed]=(0,a.useState)((null==b?void 0:b.searchText)||""),ec=(0,a.useMemo)(()=>h()(e=>{w(e)},500),[w]);(0,a.useEffect)(()=>()=>{ec.cancel()},[ec]),(0,a.useEffect)(()=>{if(v&&et.get(el)&&document.activeElement!==G.current){var e;null==(e=G.current)||e.focus()}},[es,v,el]);let ep=(0,a.useCallback)(()=>{et.set(el,!0)},[el]),eg=(0,a.useCallback)(()=>{et.set(el,!1)},[el]),ev=(0,a.useCallback)(({target:{value:e}})=>{v?(ed(e),ec(e)):eu(e)},[v,ec,el]),eh=(0,a.useCallback)(e=>{var t,l;((e,t)=>{var l;if((({colId:e,sortDir:t,percentMetrics:l,serverPagination:n,gridInitialState:r})=>{var i,o;if(l.includes(e)||!n)return!1;let{colId:a="",sort:u}=(null==r||null==(o=r.sort)||null==(i=o.sortModel)?void 0:i[0])||{};return a!==e||u!==t})({colId:e,sortDir:t,percentMetrics:$,serverPagination:!!v,gridInitialState:er})){if(v&&(null==(l=L.current)?void 0:l.api)&&P){let{api:l}=L.current;null==t?l.applyColumnState({defaultState:{sort:null}}):l.applyColumnState({defaultState:{sort:null},state:[{colId:e,sort:t,sortIndex:0}]});let n=(null==l.getColumnState?void 0:l.getColumnState.call(l))||[];P({columnState:n,sortModel:t?[{colId:e,sort:t,sortIndex:0}]:[],filterModel:(null==l.getFilterModel?void 0:l.getFilterModel.call(l))||{},timestamp:Date.now()})}if(null==t)return F([]);F([{id:e,key:e,desc:"desc"===t}])}})(null==e||null==(t=e.column)?void 0:t.colId,null==e||null==(l=e.column)?void 0:l.sort)},[v,er,$,F]),ef=(0,a.useCallback)(h()(()=>{var e;if(P&&(null==(e=L.current)?void 0:e.api))try{let{api:e}=L.current,t=e.getColumnState?e.getColumnState():[],l=e.getFilterModel?e.getFilterModel():{},n=t.filter(e=>e.sort).map(e=>({colId:e.colId,sort:e.sort,sortIndex:e.sortIndex||0})).sort((e,t)=>(e.sortIndex||0)-(t.sortIndex||0)),r={columnState:t,sortModel:n,filterModel:l,timestamp:Date.now()},i=JSON.stringify({columnOrder:t.map(e=>e.colId),sorts:n,filters:l});i!==K.current&&(K.current=i,P(r))}catch(e){console.warn("Error capturing AG Grid state:",e)}},d.Y.SLOW_DEBOUNCE),[P]),em=(0,a.useCallback)(()=>{var e;return(e=function*(){Q.current+=1;let e=Q.current,t=yield _(function*(){var e,t;let l=document.activeElement;if(!(null==(e=L.current)?void 0:e.api))return{originalFilterModel:{},simpleFilters:[],complexWhere:void 0,havingClause:void 0,lastFilteredColumn:void 0,inputPosition:Z.dZ.UNKNOWN};let n=L.current.api.getFilterModel(),r=(0,J.Am)(n,O),{lastFilteredColumn:i,inputPosition:o}=yield(t=L.current.api,_(function*(){let e,r=Z.dZ.UNKNOWN;for(let[s]of Object.entries(n)){var i,o,a,u;let n=yield t.getColumnFilterInstance(s);if(n){if(n.eConditionBodies){let t=n.eConditionBodies;if(null==(i=t[Z.v3.FIRST])?void 0:i.contains(l)){r=Z.dZ.FIRST,e=s;break}if(null==(o=t[Z.v3.SECOND])?void 0:o.contains(l)){r=Z.dZ.SECOND,e=s;break}}if(n.eJoinAnds){for(let t of n.eJoinAnds)if(null==(a=t.eGui)?void 0:a.contains(l)){r=Z.dZ.FIRST,e=s;break}if(e)break}if(n.eJoinOrs){for(let t of n.eJoinOrs)if(null==(u=t.eGui)?void 0:u.contains(l)){r=Z.dZ.FIRST,e=s;break}if(e)break}}}return{lastFilteredColumn:e,inputPosition:r}})());return{originalFilterModel:n,simpleFilters:r.simpleFilters,complexWhere:r.complexWhere,havingClause:r.havingClause,lastFilteredColumn:i,inputPosition:o}})();if(e===Q.current){if(t.originalFilterModel&&Object.entries(t.originalFilterModel).some(([e,t])=>!!((null==t?void 0:t.filterType)==="text"&&(null==O?void 0:O.includes(e)))))return;!s()(null==b?void 0:b.agGridFilterModel,t.originalFilterModel)&&Y&&Y(t)}},function(){var t=this,l=arguments;return new Promise(function(n,r){var i=e.apply(t,l);function o(e){X(i,n,r,o,a,"next",e)}function a(e){X(i,n,r,o,a,"throw",e)}o(void 0)})})()},[Y,O,null==b?void 0:b.agGridFilterModel]);return(0,a.useEffect)(()=>{M&&(null==b?void 0:b.pageSize)&&!s()(null==b?void 0:b.pageSize,k)&&y(k)},[M]),(0,a.useEffect)(()=>{var e;(null==(e=L.current)?void 0:e.api)&&L.current.api.sizeColumnsToFit()},[D]),(0,n.FD)("div",{style:eo,ref:W,children:[(0,n.FD)("div",{className:"dropdown-controls-container",children:[A&&(0,n.Y)("div",{className:"time-comparison-dropdown",children:A()}),i&&(0,n.FD)("div",{className:"search-container",children:[v&&(0,n.FD)("div",{className:"search-by-text-container",children:[(0,n.Y)("span",{className:"search-by-text",children:" Search by :"}),(0,n.Y)(j,{onChange:C,searchOptions:x,value:(null==b?void 0:b.searchColumn)||""})]}),(0,n.Y)("div",{className:"input-wrapper",children:(0,n.FD)("div",{className:"input-container",children:[(0,n.Y)(g.A,{}),(0,n.Y)("input",{ref:G,value:v?es:ea||"",type:"text",id:"filter-text-box",placeholder:"Search",onInput:ev,onFocus:ep,onBlur:eg})]})})]})]}),(0,n.Y)(c.lQ,{ref:L,onGridReady:e=>{if(e.api.sizeColumnsToFit(),(null==E?void 0:E.columnState)&&e.api)try{null==e.api.applyColumnState||e.api.applyColumnState.call(e.api,{state:E.columnState,applyOrder:!0})}catch(e){}},className:"ag-container",rowData:R,headerHeight:36,rowHeight:30,columnDefs:l,defaultColDef:ei,onColumnGroupOpened:e=>e.api.sizeColumnsToFit(),rowSelection:"multiple",animateRows:!0,onCellClicked:I,onFilterChanged:em,onStateUpdated:ef,initialState:er,maintainColumnOrder:!0,suppressAggFuncInHeader:!0,enableCellTextSelection:!0,quickFilterText:v?"":ea,suppressMovableColumns:!o,pagination:u,paginationPageSize:p,paginationPageSizeSelector:Z.xp,suppressDragLeaveHidesColumns:!0,pinnedBottomRowData:N?[T]:void 0,localeText:{next:(0,r.t)("Next"),previous:(0,r.t)("Previous"),page:(0,r.t)("Page"),more:(0,r.t)("More"),to:(0,r.t)("to"),of:(0,r.t)("of"),first:(0,r.t)("First"),last:(0,r.t)("Last"),loadingOoo:(0,r.t)("Loading..."),selectAll:(0,r.t)("Select All"),searchOoo:(0,r.t)("Search..."),blanks:(0,r.t)("Blanks"),filterOoo:(0,r.t)("Filter"),applyFilter:(0,r.t)("Apply Filter"),equals:(0,r.t)("Equals"),notEqual:(0,r.t)("Not Equal"),lessThan:(0,r.t)("Less Than"),greaterThan:(0,r.t)("Greater Than"),lessThanOrEqual:(0,r.t)("Less Than or Equal"),greaterThanOrEqual:(0,r.t)("Greater Than or Equal"),inRange:(0,r.t)("In Range"),contains:(0,r.t)("Contains"),notContains:(0,r.t)("Not Contains"),startsWith:(0,r.t)("Starts With"),endsWith:(0,r.t)("Ends With"),andCondition:(0,r.t)("AND"),orCondition:(0,r.t)("OR"),group:(0,r.t)("Group"),columns:(0,r.t)("Columns"),filters:(0,r.t)("Filters"),valueColumns:(0,r.t)("Value Columns"),pivotMode:(0,r.t)("Pivot Mode"),groups:(0,r.t)("Groups"),values:(0,r.t)("Values"),pivots:(0,r.t)("Pivots"),toolPanelButton:(0,r.t)("Tool Panel"),pinColumn:(0,r.t)("Pin Column"),valueAggregation:(0,r.t)("Value Aggregation"),autosizeThiscolumn:(0,r.t)("Autosize This Column"),autosizeAllColumns:(0,r.t)("Autosize All Columns"),groupBy:(0,r.t)("Group By"),ungroupBy:(0,r.t)("Ungroup By"),resetColumns:(0,r.t)("Reset Columns"),expandAll:(0,r.t)("Expand All"),collapseAll:(0,r.t)("Collapse All"),toolPanel:(0,r.t)("Tool Panel"),export:(0,r.t)("Export"),csvExport:(0,r.t)("CSV Export"),excelExport:(0,r.t)("Excel Export"),excelXmlExport:(0,r.t)("Excel XML Export"),sum:(0,r.t)("Sum"),min:(0,r.t)("Min"),max:(0,r.t)("Max"),none:(0,r.t)("None"),count:(0,r.t)("Count"),average:(0,r.t)("Average"),copy:(0,r.t)("Copy"),copyWithHeaders:(0,r.t)("Copy with Headers"),paste:(0,r.t)("Paste"),sortAscending:(0,r.t)("Sort Ascending"),sortDescending:(0,r.t)("Sort Descending"),sortUnSort:(0,r.t)("Clear Sort")},context:{onColumnHeaderClicked:eh,initialSortState:q((null==b?void 0:b.sortBy)||[]),isActiveFilterValue:z,lastFilteredColumn:null==b?void 0:b.lastFilteredColumn,lastFilteredInputPosition:null==b?void 0:b.lastFilteredInputPosition}}),v&&(0,n.Y)(H,{currentPage:(null==b?void 0:b.currentPage)||0,pageSize:M?k:(null==b?void 0:b.pageSize)||10,totalRows:f||0,pageSizeOptions:[10,20,50,100,200],onServerPaginationChange:m,onServerPageSizeChange:y,sliceId:S})]})});el.displayName="AgGridDataTable";let en=(0,a.memo)(el);var er=l(60222),ei=l(22022),eo=l(26067),ea=l(13341),eu=l(14103);let es=({comparisonColumns:e,selectedComparisonColumns:t,onSelectionChange:l})=>{let[i,o]=(0,a.useState)(!1),u=e[0].key;return(0,n.Y)(ei.Dropdown,{placement:"bottomRight",open:i,onOpenChange:e=>{o(e)},menu:{multiple:!0,onClick:e=>{let{key:n}=e;n===u?l([u]):t.includes(u)?l([n]):l(t.includes(n)?t.filter(e=>e!==n):[...t,n])},onBlur:()=>{3===t.length&&l([e[0].key])},selectedKeys:t,items:[{key:"all",label:(0,n.Y)(U,{children:(0,r.t)("Select columns that will be displayed in the table. You can multiselect columns.")}),type:"group",children:e.map(e=>({key:e.key,label:(0,n.FD)(n.FK,{children:[(0,n.Y)(B,{children:e.label}),(0,n.Y)(L,{children:t.includes(e.key)&&(0,n.Y)(eo.A,{})})]})}))}]},trigger:["click"],children:(0,n.FD)("span",{children:[(0,n.Y)(ea.A,{})," ",(0,n.Y)(eu.A,{})]})})},ed=e=>{let t=e.data[e.colDef.field],l=e.colDef.valueFormatter;if(!t||!l)return null;let n=parseFloat(String(l({value:t})).replace("%","").trim());return Number.isNaN(n)?null:n},ec=(e,t)=>{if(null==t)return -1;let l=new Date(t);if(Number.isNaN(l.getTime()))return -1;let n=Date.UTC(e.getFullYear(),e.getMonth(),e.getDate()),r=Date.UTC(l.getUTCFullYear(),l.getUTCMonth(),l.getUTCDate());return r<n?-1:+(r>n)};var ep=l(1028);let eg=e=>e.isMetric||e.isPercentMetric?Z.QH.queryTotal:e.isNumeric?"sum":void 0;var ev=l(46597),eh=l(29248),ef=l(34813);let em=(0,r.t)("Show total aggregations of selected metrics. Note that row limit does not apply to the result.");var eb=l(84140);let ey=C.I4.div`
  ${()=>`
    font-weight: bold;
  `}
`,ex=C.I4.div`
  display: flex;
  background-color: ${({backgroundColor:e})=>e||"transparent"};
  justify-content: ${({align:e})=>e||"left"};
`,eC=C.I4.div`
  margin-right: 10px;
  color: ${({arrowColor:e})=>e||"inherit"};
`,ew=C.I4.div`
  position: absolute;
  left: ${({offset:e})=>`${e}%`};
  top: 0;
  height: 100%;
  width: ${({percentage:e})=>`${e}%`};
  background-color: ${({background:e})=>e};
  z-index: 1;
`;var eF=l(31656),eS=l(75163);let e$=()=>(0,n.FD)("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"currentColor",children:[(0,n.Y)("rect",{x:"3",y:"6",width:"18",height:"2",rx:"1"}),(0,n.Y)("rect",{x:"6",y:"11",width:"12",height:"2",rx:"1"}),(0,n.Y)("rect",{x:"9",y:"16",width:"6",height:"2",rx:"1"})]}),ek=({size:e=14})=>(0,n.FD)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"currentColor",xmlns:"http://www.w3.org/2000/svg",children:[(0,n.Y)("circle",{cx:"8",cy:"3",r:"1.2"}),(0,n.Y)("circle",{cx:"8",cy:"8",r:"1.2"}),(0,n.Y)("circle",{cx:"8",cy:"13",r:"1.2"})]}),eM=({content:e,children:t,isOpen:l,onClose:r})=>{let[i,o]=(0,a.useState)({top:0,left:0}),u=(0,a.useRef)(null),s=(0,a.useRef)(null);(0,a.useEffect)(()=>{let e=()=>{var e,t,l;let n=null==(e=u.current)?void 0:e.getBoundingClientRect();if(n){let e=(null==(t=s.current)?void 0:t.offsetWidth)||200,r=window.innerWidth,i=n.left+10+160+e;o({top:n.bottom+8,left:Math.max(0,n.right-((null==(l=s.current)?void 0:l.offsetWidth)||0)+170*(i<=r))})}};return l&&(e(),document.addEventListener("mousedown",d),window.addEventListener("scroll",e),window.addEventListener("resize",e)),()=>{document.removeEventListener("mousedown",d),window.removeEventListener("scroll",e),window.removeEventListener("resize",e)}},[l]);let d=e=>{var t;!s.current||s.current.contains(e.target)||(null==(t=u.current)?void 0:t.contains(e.target))||r()};return(0,n.FD)(z,{children:[(0,a.cloneElement)(t,{ref:u}),l&&(0,n.Y)(A,{ref:s,style:{top:`${i.top}px`,left:`${i.left}px`},children:e})]})};function eI(e,t,l,n,r,i,o){try{var a=e[i](o),u=a.value}catch(e){l(e);return}a.done?t(u):Promise.resolve(u).then(n,r)}function ez(e){return function(){var t=this,l=arguments;return new Promise(function(n,r){var i=e.apply(t,l);function o(e){eI(i,n,r,o,a,"next",e)}function a(e){eI(i,n,r,o,a,"throw",e)}o(void 0)})}}let eA=({displayName:e,enableSorting:t,setSort:l,context:i,column:o,api:u})=>{var s;let{initialSortState:d,onColumnHeaderClicked:c,lastFilteredColumn:p,lastFilteredInputPosition:g}=i,v=null==o?void 0:o.getColId(),h=null==o?void 0:o.getColDef(),f=o.getUserProvidedColDef(),m=null==h||null==(s=h.context)?void 0:s.isPercentMetric,[b,y]=(0,a.useState)(!1),[x,C]=(0,a.useState)(!1),w=(0,a.useRef)(null),z=null==o?void 0:o.isFilterActive(),A=null==d?void 0:d[0],T=null==f?void 0:f.isMain,N=!T&&(null==f?void 0:f.timeComparisonKey),D=T?v.replace("Main","").trim():v,P=()=>{c({column:{colId:D,sort:null}}),l(null,!1)},Y=e=>{c({column:{colId:D,sort:e}}),l(e,!1)};(0,a.useEffect)(()=>{if(p===v&&!b){let e=setTimeout(()=>ez(function*(){y(!0);let e=yield u.getColumnFilterInstance(o),t=null==e?void 0:e.eGui;if(t&&w.current&&(w.current.innerHTML="",w.current.appendChild(t),null==e?void 0:e.eConditionBodies)){let t=e.eConditionBodies[g===Z.dZ.SECOND?Z.v3.SECOND:Z.v3.FIRST];if(t){let e=t.querySelector(Z.cH);null==e||e.focus()}}})(),Z.in);return()=>clearTimeout(e)}},[p,v,g]);let O=(null==A?void 0:A.colId)===v?null==A?void 0:A.sort:null,E=(0,n.FD)(I,{children:[!N&&(!O||"desc"===O)&&(0,n.FD)("div",{onClick:()=>Y("asc"),className:"menu-item",children:[(0,n.Y)(eF.A,{})," ",(0,r.t)("Sort Ascending")]}),!N&&(!O||"asc"===O)&&(0,n.FD)("div",{onClick:()=>Y("desc"),className:"menu-item",children:[(0,n.Y)(eS.A,{})," ",(0,r.t)("Sort Descending")]}),A&&(null==A?void 0:A.colId)===v&&(0,n.FD)("div",{onClick:P,className:"menu-item",children:[(0,n.Y)("span",{style:{fontSize:16},children:"↻"})," ",(0,r.t)("Clear Sort")]})]});return(0,n.FD)(F,{children:[(0,n.FD)(S,{onClick:()=>{if(!t||N)return;let e=(null==A?void 0:A.colId)!==v?"asc":(null==A?void 0:A.sort)==="asc"?"desc":null;e?Y(e):P()},className:"custom-header",children:[(0,n.Y)($,{children:e}),(0,n.Y)(k,{children:((e,t)=>{if(!(null==e?void 0:e.length)||!t)return null;let{colId:l,sort:r}=e[0];return l===t?"asc"===r?(0,n.Y)(eF.A,{}):"desc"===r?(0,n.Y)(eS.A,{}):null:null})(d,v)})]}),(0,n.Y)(eM,{content:(0,n.Y)("div",{ref:w}),isOpen:b,onClose:()=>y(!1),children:(0,n.Y)(M,{className:"header-filter",onClick:e=>ez(function*(){e.stopPropagation(),y(!b);let t=yield u.getColumnFilterInstance(o),l=null==t?void 0:t.eGui;l&&w.current&&(w.current.innerHTML="",w.current.appendChild(l))})(),isFilterActive:z,children:(0,n.Y)(e$,{})})}),!m&&!N&&(0,n.Y)(eM,{content:E,isOpen:x,onClose:()=>C(!1),children:(0,n.Y)("div",{className:"three-dots-menu",onClick:e=>{e.stopPropagation(),C(!x)},children:(0,n.Y)(ek,{})})})]})};var eT=l(47257);function eN(){return(eN=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var l=arguments[t];for(var n in l)Object.prototype.hasOwnProperty.call(l,n)&&(e[n]=l[n])}return e}).apply(this,arguments)}let eD=e=>{var t;let l=null==(t=e.data)?void 0:t[e.colDef.field];return l instanceof ep.A&&null===l.input?null:l},eP=[{displayKey:"serverEquals",displayName:"Equals",predicate:()=>!0,numberOfInputs:1},{displayKey:"serverNotEqual",displayName:"Not Equal",predicate:()=>!0,numberOfInputs:1},{displayKey:"serverBefore",displayName:"Before",predicate:()=>!0,numberOfInputs:1},{displayKey:"serverAfter",displayName:"After",predicate:()=>!0,numberOfInputs:1},{displayKey:"serverInRange",displayName:"In Range",predicate:()=>!0,numberOfInputs:2},{displayKey:"serverBlank",displayName:"Blank",predicate:()=>!0,numberOfInputs:0},{displayKey:"serverNotBlank",displayName:"Not blank",predicate:()=>!0,numberOfInputs:0}];var eY=l(1800),eO=l(79843);function eE(){return(eE=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var l=arguments[t];for(var n in l)Object.prototype.hasOwnProperty.call(l,n)&&(e[n]=l[n])}return e}).apply(this,arguments)}function eU(){return(eU=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var l=arguments[t];for(var n in l)Object.prototype.hasOwnProperty.call(l,n)&&(e[n]=l[n])}return e}).apply(this,arguments)}function eB(e){var t;let l,{height:u,columns:d,data:c,includeSearch:p,allowRearrangeColumns:g,pageSize:v,serverPagination:h,rowCount:f,setDataMask:m,serverPaginationData:b,slice_id:y,percentMetrics:x,hasServerPageLengthChanged:w,serverPageLength:F,emitCrossFilters:S,filters:$,timeGrain:k,isRawRecords:M,alignPositiveNegative:I,showCellBars:z,isUsingTimeComparison:A,colorPositiveNegative:T,totals:N,showTotals:D,columnColorFormatters:P,basicColorFormatters:Y,width:O,onChartStateChange:E,chartState:U}=e,[B,L]=(0,a.useState)([]),H=(0,a.useMemo)(()=>d.filter(e=>e.isMetric||e.isPercentMetric).map(e=>e.key),[d]);(0,a.useEffect)(()=>{let e=d.filter(e=>(null==e?void 0:e.dataType)===o.GenericDataType.String).map(e=>({value:e.key,label:e.label}));s()(e,B)||L(e||[])},[d]),(0,a.useEffect)(()=>{var e,t;if(!h||!b||!f)return;let l=null!=(e=b.currentPage)?e:0,n=Math.ceil(f/(null!=(t=b.pageSize)?t:F));if(l>=n&&n>0){let e=eU({},b,{currentPage:Math.max(0,n-1)});(0,er.F)(m,e)}},[f,h,b,F,m]);let j=[{key:"all",label:(0,r.t)("Display all")},{key:"#",label:"#"},{key:"△",label:"△"},{key:"%",label:"%"}],[q,K]=(0,a.useState)([null==j||null==(t=j[0])?void 0:t.key]),V=(0,a.useCallback)(e=>{E&&E(e)},[E]),J=(0,a.useCallback)(e=>{if(!h)return;if(E&&U){let t=e.originalFilterModel&&Object.keys(e.originalFilterModel).length>0?e.originalFilterModel:void 0;E(eU({},U,{filterModel:t,timestamp:Date.now()}))}let t=eU({},b,{agGridFilterModel:e.originalFilterModel&&Object.keys(e.originalFilterModel).length>0?e.originalFilterModel:void 0,agGridSimpleFilters:e.simpleFilters,agGridComplexWhere:e.complexWhere,agGridHavingClause:e.havingClause,lastFilteredColumn:e.lastFilteredColumn,lastFilteredInputPosition:e.inputPosition,currentPage:0});(0,er.F)(m,t)},[m,h,b,E,U]),Q=(0,a.useMemo)(()=>A?0===q.length||q.includes("all")?null==d?void 0:d.filter(e=>{var t;return(null==e||null==(t=e.config)?void 0:t.visible)!==!1}):d.filter(e=>!e.originalLabel||((null==e?void 0:e.label)||"").includes("Main")||q.includes(e.label)).filter(e=>{var t;return(null==e||null==(t=e.config)?void 0:t.visible)!==!1}):d,[d,q]),_=(({columns:e,data:t,serverPagination:l,isRawRecords:i,defaultAlignPN:u,showCellBars:s,colorPositiveNegative:d,totals:c,columnColorFormatters:p,allowRearrangeColumns:g,basicColorFormatters:v,isUsingTimeComparison:h,emitCrossFilters:f,alignPositiveNegative:m,slice_id:b})=>{let y=(0,a.useCallback)(a=>{var c,y,x,w,F;let S,$,k,M,{config:I,isMetric:z,isPercentMetric:A,isNumeric:T,key:N,dataType:D,originalLabel:P}=a,Y=void 0===I.alignPositiveNegative?u:I.alignPositiveNegative,O=T&&Array.isArray(p)&&p.length>0,E=h&&Array.isArray(v)&&v.length>0,U=null==N?void 0:N.includes("Main"),B=U?N.replace("Main","").trim():N,L=D===o.GenericDataType.String||D===o.GenericDataType.Temporal,W=!E&&!O&&s&&(null==(c=I.showCellBars)||c)&&(z||i||A)&&function(e,t,l){let n=l.map(t=>{let l=t[e];return l instanceof Number?l.valueOf():l}).filter(e=>"number"==typeof e&&Number.isFinite(e));if(n.length>0){let e=function(e,t){let l;for(let t of e)null!=t&&(l<t||void 0===l&&t>=t)&&(l=t);return l}(n.map(Math.abs));if(t)return[0,null!=e?e:0];let l=function(e,t){let l,n;for(let t of e)null!=t&&(void 0===l?t>=t&&(l=n=t):(l>t&&(l=t),n<t&&(n=t)));return[l,n]}(n);return null!=l?l:[0,0]}return null}(N,Y||m,t),H=(e=>{switch(e.dataType){case o.GenericDataType.Numeric:return"agNumberColumnFilter";case o.GenericDataType.String:return"agTextColumnFilter";case o.GenericDataType.Temporal:return"agDateColumnFilter";default:return!0}})(a);return eN({field:B,headerName:(S=!!(null==a?void 0:a.originalLabel),$=null==a||null==(x=a.key)?void 0:x.includes("Main"),k=(null==a||null==(w=a.config)?void 0:w.displayTypeIcon)!==!1,M=!!(null==a||null==(F=a.config)?void 0:F.customColumnName),(S&&M?"displayTypeIcon"in a.config&&k&&!$?`${a.label} ${a.config.customColumnName}`:a.config.customColumnName:S&&$?a.originalLabel:S&&!k?"":null==a?void 0:a.label)||""),valueFormatter:e=>((e,t)=>{let{value:l,node:n}=e;return(0,eT.A)(l)&&""!==l&&!(l instanceof ep.A&&null===l.input)?(null==t.formatter?void 0:t.formatter.call(t,l))||l:(null==n?void 0:n.level)===-1?"":"N/A"})(e,a),valueGetter:e=>((e,t)=>{var l,n;if(null==e||null==(l=e.colDef)?void 0:l.isMain){let t=`Main ${e.column.getColId()}`;return e.data[t]}return(0,eT.A)(null==(n=e.data)?void 0:n[e.column.getColId()])?e.data[e.column.getColId()]:t.isNumeric?void 0:""})(e,a),cellStyle:e=>(e=>{var t,l,n;let r,{value:i,colDef:o,rowIndex:a,hasBasicColorFormatters:u,basicColorFormatters:s,hasColumnColorFormatters:d,columnColorFormatters:c,col:p,node:g}=e;d&&c.filter(e=>{var t,l;return((null==e||null==(t=e.column)?void 0:t.includes("Main"))?null==e||null==(l=e.column)?void 0:l.replace("Main","").trim():null==e?void 0:e.column)===o.field}).forEach(e=>{let t=(!!i||0===i)&&e.getColorFromValue(i);t&&(r=t)}),u&&(null==p?void 0:p.metricName)&&(null==g?void 0:g.rowPinned)!=="bottom"&&(r=null==s||null==(n=s[a])||null==(l=n[p.metricName])?void 0:l.backgroundColor);let v=(null==p||null==(t=p.config)?void 0:t.horizontalAlign)||((null==p?void 0:p.isNumeric)?"right":"left");return{backgroundColor:r||"",textAlign:v}})(eN({},e,{hasColumnColorFormatters:O,columnColorFormatters:p,hasBasicColorFormatters:E,basicColorFormatters:v,col:a})),cellClass:e=>(e=>{var t,l;let{col:n,emitCrossFilters:r}=e,i=null==e||null==(t=e.context)?void 0:t.isActiveFilterValue,o="";return r&&((null==n?void 0:n.isMetric)||(o+=" dt-is-filter"),(null==i?void 0:i(null==n?void 0:n.key,null==e?void 0:e.value))&&(o+=" dt-is-active-filter"),(null==n||null==(l=n.config)?void 0:l.truncateLongCells)&&(o+=" dt-truncate-cell")),o})(eN({},e,{col:a,emitCrossFilters:f})),minWidth:null!=(y=null==I?void 0:I.columnWidth)?y:100,filter:H},A&&{filterValueGetter:ed},D===o.GenericDataType.Temporal&&{filterValueGetter:eD,filterParams:l?{filterOptions:eP,comparator:Z.L1}:{comparator:ec}},{cellDataType:(e=>{switch(e.dataType){case o.GenericDataType.Numeric:return"number";case o.GenericDataType.Temporal:return"date";case o.GenericDataType.Boolean:return"boolean";default:return"text"}})(a),defaultAggFunc:eg(a),initialAggFunc:eg(a)},!(z||A)&&{allowedAggFuncs:["sum","min","max","count","avg","first","last"]},{cellRenderer:e=>L?(e=>{let{node:t,api:l,colDef:i,columns:o,allowRenderHtml:a,value:u,valueFormatted:s}=e;if((null==t?void 0:t.rowPinned)==="bottom"){let e=l.getAllGridColumns().filter(e=>e.isVisible()),t=!e[0].getAggFunc();if(e.length>1&&t&&o[0].key===(null==i?void 0:i.field))return(0,n.FD)(G,{children:[(0,n.Y)(R,{children:(0,r.t)("Summary")}),(0,n.Y)(ef.m,{overlay:em,children:(0,n.Y)(eh.A,{})})]});if(!u)return null}if(!("string"==typeof u||u instanceof Date))return null!=s?s:u;if("string"==typeof u){if(u.startsWith("http://")||u.startsWith("https://"))return(0,n.Y)("a",{href:u,target:"_blank",rel:"noopener noreferrer",children:u});if(a&&(0,ev.fE)(u))return(0,n.Y)("div",{dangerouslySetInnerHTML:{__html:(0,ev.pn)(u)}})}return(0,n.Y)("div",{children:null!=s?s:u})})(e):(e=>{var t,l,r,i,o,a;let u,{value:s,valueFormatted:d,node:c,hasBasicColorFormatters:p,col:g,basicColorFormatters:v,valueRange:h,alignPositiveNegative:f,colorPositiveNegative:m}=e,b=(u=(0,C.DP)(),(0,eb.A)(u.colorBgContainer).isDark()),y=m?(0,C.DP)():null;if((null==c?void 0:c.rowPinned)==="bottom")return(0,n.Y)(ey,{children:null!=d?d:s});let x="",w="";p&&(null==g?void 0:g.metricName)&&(x=null==v||null==(r=v[null==c?void 0:c.rowIndex])||null==(l=r[g.metricName])?void 0:l.mainArrow,w=null==v||null==(a=v[null==c?void 0:c.rowIndex])||null==(o=a[g.metricName])||null==(i=o.arrowColor)?void 0:i.toLowerCase());let F=(null==g||null==(t=g.config)?void 0:t.horizontalAlign)||((null==g?void 0:g.isNumeric)?"right":"left");if(!h)return(0,n.FD)(ex,{align:F,children:[x&&(0,n.Y)(eC,{arrowColor:w,children:x}),(0,n.Y)("div",{children:null!=d?d:s})]});let S=function({value:e,valueRange:t,alignPositiveNegative:l}){let[n,r]=t;return l?Math.abs(Math.round(e/r*100)):Math.round(Math.abs(e)/(Math.abs(Math.max(r,0))+Math.abs(Math.min(n,0)))*100)}({value:s,valueRange:h,alignPositiveNegative:f}),$=function({value:e,valueRange:t,alignPositiveNegative:l}){if(l)return 0;let[n,r]=t,i=Math.abs(Math.min(n,0));return Math.round(Math.min(i+e,i)/(Math.abs(Math.max(r,0))+i)*100)}({value:s,valueRange:h,alignPositiveNegative:f}),k=function({value:e,colorPositiveNegative:t=!1,isDarkTheme:l=!1,theme:n}){return t?`rgba(${150*(e<0)},${150*(e>=0)},0,0.2)`:"transparent"}({value:s,colorPositiveNegative:m,isDarkTheme:b,theme:y});return(0,n.FD)("div",{children:[(0,n.Y)(ew,{offset:$,percentage:S,background:k}),null!=d?d:s]})})(e),cellRendererParams:{allowRenderHtml:!0,columns:e,hasBasicColorFormatters:E,col:a,basicColorFormatters:v,valueRange:W,alignPositiveNegative:Y||m,colorPositiveNegative:d},context:{isMetric:z,isPercentMetric:A,isNumeric:T},lockPinned:!g,sortable:!l||!A},l&&{headerComponent:eA,comparator:()=>0,headerComponentParams:{slice_id:b}},{isMain:U},!U&&P&&{columnGroupShow:"open"},P&&{timeComparisonKey:P},{wrapText:!(null==I?void 0:I.truncateLongCells),autoHeight:!(null==I?void 0:I.truncateLongCells)})},[e,t,u,p,v,s,d,h,i,f,g,l,m]),x=JSON.stringify(e);return(0,a.useMemo)(()=>{let t=new Map;return e.reduce((e,l)=>{let n=y(l);if(null==l?void 0:l.originalLabel)if(t.has(l.originalLabel))e[t.get(l.originalLabel)].children.push(n);else{let r={headerName:l.originalLabel,marryChildren:!0,openByDefault:!0,children:[n]};t.set(l.originalLabel,e.length),e.push(r)}else e.push(n);return e},[])},[x,y])})({columns:A?Q:d,data:c,serverPagination:h,isRawRecords:M,defaultAlignPN:I,showCellBars:z,colorPositiveNegative:T,totals:N,columnColorFormatters:P,allowRearrangeColumns:g,basicColorFormatters:Y,isUsingTimeComparison:A,emitCrossFilters:S,alignPositiveNegative:I,slice_id:y}),X=(l=u,p&&(l-=16),l-80),ee=(0,a.useCallback)(function(e,t){var l;return!!$&&(null==(l=$[e])?void 0:l.includes(t))},[$]),et=(0,a.useCallback)(e=>(0,i.PT)(k)(e),[k]),el=(0,a.useCallback)(e=>{var t,l;S&&e.column&&!((null==(t=e.column.getColDef().context)?void 0:t.isMetric)||(null==(l=e.column.getColDef().context)?void 0:l.isPercentMetric))&&m((({key:e,value:t,filters:l,timeGrain:n,isActiveFilterValue:r,timestampFormatter:i})=>{let o=eE({},l);Array.isArray((o=l&&r(e,t)?{}:{[e]:[t]})[e])&&0===o[e].length&&delete o[e];let a=Object.keys(o),u=Object.values(o),s=[];return a.forEach(e=>{let t=e===eY.Tf,l=(0,eO.A)(null==o?void 0:o[e]);if(l.length){let e=l.map(e=>t?i(e):e);s.push(`${e.join(", ")}`)}}),{dataMask:{extraFormData:{filters:0===a.length?[]:a.map(e=>{let t=(0,eO.A)(null==o?void 0:o[e]);return t.length?{col:e,op:"IN",val:t.map(e=>e instanceof Date?e.getTime():e),grain:e===eY.Tf?n:void 0}:{col:e,op:"IS NULL"}})},filterState:{label:s.join(", "),value:u.length?u:null,filters:o&&Object.keys(o).length?o:null}},isCurrentValueSelected:r(e,t)}})({key:e.column.getColId(),value:e.value,filters:$,timeGrain:k,isActiveFilterValue:ee,timestampFormatter:et}).dataMask)},[S,m,$,k]),ei=(0,a.useCallback)((e,t)=>{let l=eU({},b,{currentPage:e,pageSize:t,lastFilteredColumn:void 0,lastFilteredInputPosition:void 0});(0,er.F)(m,l)},[m]),eo=(0,a.useCallback)(e=>{let t=eU({},b,{currentPage:0,pageSize:e,lastFilteredColumn:void 0,lastFilteredInputPosition:void 0});(0,er.F)(m,t)},[m]),ea=(0,a.useCallback)(e=>{var t;let l=eU({},b,{searchColumn:(null==b?void 0:b.searchColumn)||(null==(t=B[0])?void 0:t.value),searchText:e,currentPage:0,lastFilteredColumn:void 0,lastFilteredInputPosition:void 0});(0,er.F)(m,l)},[m,B]),eu=(0,a.useCallback)(e=>{if(!h)return;let t=eU({},b,{sortBy:e,lastFilteredColumn:void 0,lastFilteredInputPosition:void 0});(0,er.F)(m,t)},[m,h]);return(0,n.Y)(W,{height:u,children:(0,n.Y)(en,{gridHeight:X,data:c||[],colDefsFromProps:_,includeSearch:!!p,allowRearrangeColumns:!!g,pagination:!!v&&!h,pageSize:v||0,serverPagination:h,rowCount:f,onServerPaginationChange:ei,onServerPageSizeChange:eo,serverPaginationData:b,searchOptions:B,onSearchColChange:e=>{if(!s()(e,null==b?void 0:b.searchColumn)){let t=eU({},b,{searchColumn:e,searchText:"",lastFilteredColumn:void 0,lastFilteredInputPosition:void 0});(0,er.F)(m,t)}},onSearchChange:ea,onSortChange:eu,onFilterChanged:J,metricColumns:H,id:y,handleCrossFilter:el,percentMetrics:x,serverPageLength:F,hasServerPageLengthChanged:w,isActiveFilterValue:ee,renderTimeComparisonDropdown:A?()=>(0,n.Y)(es,{comparisonColumns:j,selectedComparisonColumns:q,onSelectionChange:K}):()=>null,cleanedTotals:N||{},showTotals:D,width:O,onColumnStateChange:V,chartState:U})})}}}]);