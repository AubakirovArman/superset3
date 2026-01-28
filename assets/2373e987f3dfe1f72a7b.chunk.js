(globalThis.webpackChunksuperset=globalThis.webpackChunksuperset||[]).push([[869],{7350(e,t,a){var i=a(38221),n=a(23805);e.exports=function(e,t,a){var r=!0,o=!0;if("function"!=typeof e)throw TypeError("Expected a function");return n(a)&&(r="leading"in a?!!a.leading:r,o="trailing"in a?!!a.trailing:o),i(e,t,{leading:r,maxWait:t,trailing:o})}},20869(e,t,a){"use strict";a.r(t),a.d(t,{default:()=>ei});var i=a(2445),n=a(98269),r=a(21346),o=a(5556),s=a.n(o),l=a(20249),c=a.n(l),u=a(7350),h=a.n(u),p=a(24143),m=a.n(p),d=a(83826),y=a.n(d),x=a(71111),g=a.n(x),f=a(42964),b=a(58767),v=a(15536),A=a(53618),w=a(6603),k=a(58097),T=a(47257),L=a(51798),$=a(13291),C=a(10405);function O(){return(O=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var a=arguments[t];for(var i in a)Object.prototype.hasOwnProperty.call(a,i)&&(e[i]=a[i])}return e}).apply(this,arguments)}function E(e){return Object.keys(e).reduce((e,t)=>(e[t]=t,e),{})}let N=E({FORMULA:{value:"FORMULA",label:(0,$.t)("Formula")},EVENT:{value:"EVENT",label:(0,$.t)("Event"),supportNativeSource:!0},INTERVAL:{value:"INTERVAL",label:(0,$.t)("Interval"),supportNativeSource:!0},TIME_SERIES:{value:"TIME_SERIES",label:(0,$.t)("Time Series")}});N.FORMULA;let M=E({NATIVE:{value:"NATIVE",label:"Superset annotation"}}),S={descriptionColumns:["long_descr"],intervalEndColumn:"end_dttm",timeColumn:"start_dttm",titleColumn:"short_descr"};function D(e){return e.sourceType===M.NATIVE?O({},e,S):e}var F=a(2941),I=a(52674);let R=s().oneOfType([s().number,s().oneOf(["auto"])]),B=s().oneOfType([s().string,s().shape({label:s().string})]),Y=s().shape({r:s().number.isRequired,g:s().number.isRequired,b:s().number.isRequired}),P=s().shape({x:s().number,y:s().number}),_=s().shape({x:s().string,y:s().number}),z=s().shape({outliers:s().arrayOf(s().number),Q1:s().number,Q2:s().number,Q3:s().number,whisker_high:s().number,whisker_low:s().number}),V=s().shape({markerLabels:s().arrayOf(s().string),markerLineLabels:s().arrayOf(s().string),markerLines:s().arrayOf(s().number),markers:s().arrayOf(s().number),measures:s().arrayOf(s().number),rangeLabels:s().arrayOf(s().string),ranges:s().arrayOf(s().number)}),j=s().shape({annotationType:s().oneOf(Object.keys(N)),color:s().string,hideLine:s().bool,name:s().string,opacity:s().string,show:s().bool,showMarkers:s().bool,sourceType:s().string,style:s().string,value:s().oneOfType([s().number,s().string]),width:s().number});function W(){return(W=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var a=arguments[t];for(var i in a)Object.prototype.hasOwnProperty.call(a,i)&&(e[i]=a[i])}return e}).apply(this,arguments)}let U=[{text:"No data",dy:"-.75em",class:"header"},{text:"Adjust filters or check the Datasource.",dy:".75em",class:"body"}];C.XV.extend(y());let G=(0,f.mo)(b.M);g().utils.noData=function(e,t){let a=e.options().margin(),i=g().utils.availableHeight(null,t,a),n=g().utils.availableWidth(null,t,a),r=a.left+n/2,o=a.top+i/2;t.selectAll("g").remove();let s=t.selectAll(".nv-noData").data(U);s.enter().append("text").attr("class",e=>`nvd3 nv-noData ${e.class}`).attr("dy",e=>e.dy).style("text-anchor","middle"),s.attr("x",r).attr("y",o).text(e=>e.text)};let{getColor:q,getScale:X}=v,H=[A.Y.Compare,A.Y.TimePivot],Q={data:s().oneOfType([s().arrayOf(s().oneOfType([_,s().shape({key:s().string,values:s().arrayOf(_)}),s().shape({key:s().arrayOf(s().string),values:s().arrayOf(P)}),s().shape({classed:s().string,key:s().string,type:s().string,values:s().arrayOf(P),yAxis:s().number}),s().shape({label:s().string,values:s().arrayOf(z)}),s().shape({key:s().string,values:s().arrayOf(s().object)})])),V]),width:s().number,height:s().number,annotationData:s().object,annotationLayers:s().arrayOf(j),bottomMargin:R,colorScheme:s().string,comparisonType:s().string,contribution:s().bool,leftMargin:R,onError:s().func,showLegend:s().bool,showMarkers:s().bool,vizType:s().oneOf([A.Y.BoxPlot,"bubble",A.Y.Bullet,A.Y.Compare,"column",A.Y.TimePivot,"pie"]),xAxisFormat:s().string,numberFormat:s().string,xAxisLabel:s().string,xAxisShowMinMax:s().bool,xIsLogScale:s().bool,xTicksLayout:s().oneOf(["auto","staggered","45°"]),yAxisFormat:s().string,yAxisBounds:s().arrayOf(s().number),yAxisLabel:s().string,yAxisShowMinMax:s().bool,yIsLogScale:s().bool,isBarStacked:s().bool,showBarValue:s().bool,showBrush:s().oneOf([!0,"yes",!1,"no","auto"]),onBrushEnd:s().func,yAxis2Format:s().string,lineInterpolation:s().string,isDonut:s().bool,isPieLabelOutside:s().bool,pieLabelType:s().oneOf(["key","value","percent","key_value","key_percent","key_value_percent"]),showLabels:s().bool,entity:s().string,maxBubbleSize:s().number,xField:B,yField:B,sizeField:B,baseColor:Y},J=()=>{},K=(0,w.gV)();function Z(e,t){let a,{data:i,width:n,height:r,annotationData:o,annotationLayers:s=[],baseColor:l,bottomMargin:u,colorScheme:p,comparisonType:d,contribution:y,entity:x,isBarStacked:b,isDonut:v,isPieLabelOutside:O,leftMargin:E,lineInterpolation:M="linear",markerLabels:S,markerLines:R,markerLineLabels:B,markers:Y,maxBubbleSize:P,onBrushEnd:_=J,onError:z=J,pieLabelType:V,rangeLabels:j,ranges:U,showBarValue:Q,showBrush:Z,showLabels:ee,showLegend:et,showMarkers:ea,sizeField:ei,vizType:en,xAxisFormat:er,numberFormat:eo,xAxisLabel:es,xAxisShowMinMax:el=!1,xField:ec,xIsLogScale:eu,xTicksLayout:eh,yAxisFormat:ep,yAxisBounds:em,yAxisLabel:ed,yAxisShowMinMax:ey=!1,yAxis2ShowMinMax:ex=!1,yField:eg,yIsLogScale:ef,sliceId:eb}=t,ev=null!==document.querySelector("#explorer-container");e.innerHTML="";let eA=s.filter(e=>e.show),ew=e,ek=null;for(;ew.parentElement;){if(ew.parentElement.id.startsWith("chart-id-")){ek=ew.parentElement.id;break}ew=ew.parentElement}let eT="key";function eL(e){return e.includes(en)}e.style.width=`${n}px`,e.style.height=`${r}px`,ek?(0,I.G0)(ek):(0,I.$v)(!0),g().addGraph(function(){let t,s=m().select(e);s.classed("superset-legacy-chart-nvd3",!0),s.classed(`superset-legacy-chart-nvd3-${c()(en)}`,!0);let ew=s.select("svg");ew.empty()&&(ew=s.append("svg"));let e$=en===A.Y.Bullet?Math.min(r,50):r,eC=eL(H),eO="staggered"===eh,eE=45*("45°"===eh);if(45===eE&&(0,F.A)(Z))return z((0,$.t)("You cannot use 45° tick layout along with the time range filter")),null;let eN=(0,F.A)(Z)||"auto"===Z&&r>=480&&"45°"!==eh,eM=(0,w.gV)(eo);switch(en){case A.Y.TimePivot:(a=g().models.lineChart()).xScale(m().time.scale.utc()),a.interpolate(M);break;case A.Y.Pie:if(a=g().models.pieChart(),eT="x",a.valueFormat(eM),v&&a.donut(!0),a.showLabels(ee),a.labelsOutside(O),a.labelThreshold(.05),a.cornerRadius(!0),["key","value","percent"].includes(V))a.labelType(V);else if("key_value"===V)a.labelType(e=>`${e.data.x}: ${eM(e.data.y)}`);else{let e=m().sum(i,e=>e.y),t=(0,w.gV)(k.A.PERCENT_2_POINT);"key_percent"===V?(a.tooltip.valueFormatter(e=>t(e)),a.labelType(a=>`${a.data.x}: ${t(a.data.y/e)}`)):(a.tooltip.valueFormatter(a=>`${eM(a)} (${t(a/e)})`),a.labelType(a=>`${a.data.x}: ${eM(a.data.y)} (${t(a.data.y/e)})`))}a.margin({top:0});break;case"column":a=g().models.multiBarChart().reduceXTicks(!1);break;case A.Y.Compare:(a=g().models.cumulativeLineChart()).xScale(m().time.scale.utc()),a.useInteractiveGuideline(!0),a.xAxis.showMaxMin(!1);break;case A.Y.LegacyBubble:(a=g().models.scatterChart()).showDistX(!1),a.showDistY(!1),a.tooltip.contentGenerator(e=>(0,I.oh)({point:e.point,entity:x,xField:ec,yField:eg,sizeField:ei,xFormatter:(0,I.wn)(er),yFormatter:(0,I.wn)(ep),sizeFormatter:K})),a.pointRange([5,Math.pow(P,2)]),a.pointDomain([0,m().max(i,e=>m().max(e.values,e=>e.size))]);break;case A.Y.BoxPlot:eT="label",(a=g().models.boxPlotChart()).x(e=>e.label),a.maxBoxWidth(75);break;case A.Y.Bullet:a=g().models.bulletChart(),i.rangeLabels=j,i.ranges=U,i.markerLabels=S,i.markerLines=R,i.markerLineLabels=B,i.markers=Y;break;default:throw Error(`Unrecognized visualization for nvd3${en}`)}a.margin({left:0,bottom:0}),Q&&((0,I.C$)(ew,i,b,ep),a.dispatch.on("stateChange.drawBarValues",()=>{(0,I.C$)(ew,i,b,ep)})),eN&&_!==J&&a.focus&&a.focus.dispatch.on("brush",e=>{let t=(0,I.EF)(e.extent);t&&e.brush.on("brushend",()=>{_(t)})}),a.xAxis&&a.xAxis.staggerLabels&&a.xAxis.staggerLabels(eO),a.xAxis&&a.xAxis.rotateLabels&&a.xAxis.rotateLabels(eE),a.x2Axis&&a.x2Axis.staggerLabels&&a.x2Axis.staggerLabels(eO),a.x2Axis&&a.x2Axis.rotateLabels&&a.x2Axis.rotateLabels(eE),"showLegend"in a&&void 0!==et&&(n<340&&en!==A.Y.Pie?a.showLegend(!1):a.showLegend(et)),ef&&a.yScale(m().scale.log()),eu&&a.xScale(m().scale.log()),eC?(t=(0,f.mo)(er),a.interactiveLayer.tooltip.headerFormatter(G)):t=(0,I.wn)(er),a.x2Axis&&a.x2Axis.tickFormat&&a.x2Axis.tickFormat(t),a.xAxis&&a.xAxis.tickFormat&&(eL([A.Y.BoxPlot])?a.xAxis.tickFormat(e=>e.length>40?`${e.slice(0,40)}…`:e):a.xAxis.tickFormat(t));let eS=(0,I.wn)(ep);if(a.yAxis&&a.yAxis.tickFormat&&((y||"percentage"===d)&&(!ep||ep===k.A.SMART_NUMBER||ep===k.A.SMART_NUMBER_SIGNED)&&(eS=(0,w.gV)(k.A.PERCENT_1_POINT)),a.yAxis.tickFormat(eS)),a.y2Axis&&a.y2Axis.tickFormat&&a.y2Axis.tickFormat(eS),a.yAxis&&a.yAxis.ticks(5),a.y2Axis&&a.y2Axis.ticks(5),(0,I.dw)(a.xAxis,el),(0,I.dw)(a.x2Axis,el),(0,I.dw)(a.yAxis,ey),(0,I.dw)(a.y2Axis,ex||ey),en===A.Y.TimePivot){if(l){let{r:e,g:t,b:i}=l;a.color(a=>{let n=a.rank>0?.5*a.perc:1;return`rgba(${e}, ${t}, ${i}, ${n})`})}a.useInteractiveGuideline(!0),a.interactiveLayer.tooltip.contentGenerator(e=>(0,I.qY)(e,t,eS))}else if(en!==A.Y.Bullet){let e=X(p);a.color(t=>t.color||e((0,I.n0)(t[eT]),eb))}eL([A.Y.Compare])&&a.interactiveLayer.tooltip.contentGenerator(e=>(0,I.Jy)(e,eS)),a.width(n),a.height(e$),ew.datum(i).transition().duration(500).attr("height",e$).attr("width",n).call(a),ef&&a.yAxis.tickFormat(e=>0!==e&&Math.log10(e)%1==0?eS(e):""),eE>0&&ew.select(".nv-x.nv-axis > g").selectAll("g").selectAll("text").attr("dx",-6.5);let eD=()=>{if(a.yDomain&&Array.isArray(em)&&2===em.length){let[e,t]=em,n=(0,T.A)(e)&&!Number.isNaN(e),r=(0,T.A)(t)&&!Number.isNaN(t);if(n&&r)a.yDomain([e,t]),a.clipEdge(!0);else if(n||r){let[o,s]=(0,I.B2)(i);a.yDomain([n?e:o,r?t:s]),a.clipEdge(!0)}}};if(eD(),a.dispatch&&a.dispatch.stateChange&&a.dispatch.on("stateChange.applyYAxisBounds",eD),ea&&(ew.selectAll(".nv-point").style("stroke-opacity",1).style("fill-opacity",1),a.dispatch.on("stateChange.showMarkers",()=>{setTimeout(()=>{ew.selectAll(".nv-point").style("stroke-opacity",1).style("fill-opacity",1)},10)})),void 0!==a.yAxis||void 0!==a.yAxis2){let t=Math.ceil(Math.min(n*(ev?.01:.03),30)),r=a.margin();a.xAxis&&(r.bottom=28);let s=(0,I.cm)(ew,a.yAxis2?"nv-y1":"nv-y"),l=(0,I.cm)(ew,"nv-x");if(r.left=s+t,ed&&""!==ed&&(r.left+=25),Q&&(r.top+=24),el&&(r.right=Math.max(20,l/2)+t),45===eE?(r.bottom=l*Math.sin(Math.PI*eE/180)+t+30,r.right=l*Math.cos(Math.PI*eE/180)+t):eO&&(r.bottom=40),u&&"auto"!==u&&(r.bottom=parseInt(u,10)),E&&"auto"!==E&&(r.left=E),es&&""!==es&&a.xAxis){r.bottom+=25;let e=0;r.bottom&&!Number.isNaN(r.bottom)&&(e=r.bottom-45),a.xAxis.axisLabel(es).axisLabelDistance(e)}if(ed&&""!==ed&&a.yAxis){let e=0;r.left&&!Number.isNaN(r.left)&&(e=r.left-70),a.yAxis.axisLabel(ed).axisLabelDistance(e)}if(eC&&o&&eA.length>0){let e=eA.filter(e=>e.annotationType===N.TIME_SERIES).reduce((e,t)=>e.concat((o[t.name]||[]).map(e=>{if(!e)return{};let a=Array.isArray(e.key)?`${t.name}, ${e.key.join(", ")}`:`${t.name}, ${e.key}`;return W({},e,{key:a,color:t.color,strokeWidth:t.width,classed:`${t.opacity} ${t.style} nv-timeseries-annotation-layer showMarkers${t.showMarkers} hideLine${t.hideLine}`})})),[]);i.push(...e)}if(ek&&(a&&a.interactiveLayer&&a.interactiveLayer.tooltip&&a.interactiveLayer.tooltip.classes([(0,I.Ir)(ek)]),a&&a.tooltip&&a.tooltip.classes([(0,I.Ir)(ek)])),a.margin(r),ew.datum(i).transition().duration(500).attr("width",n).attr("height",e$).call(a),window.addEventListener("scroll",h()(()=>(0,I.$v)(!1),250)),eC&&eA.length>0){let t,r=eA.filter(e=>e.annotationType===N.FORMULA),s=a.xAxis.scale().domain()[1].valueOf(),l=a.xAxis.scale().domain()[0].valueOf();if((t=a.xScale?a.xScale():a.xAxis.scale?a.xAxis.scale():m().scale.linear())&&t.clamp&&t.clamp(!0),r.length>0){let e=[],t=Math.min(...i.map(e=>Math.min(...e.values.slice(1).map((t,a)=>t.x-e.values[a].x)))),a=(s-l)/(t||1);t=a<100?(s-l)/100:t,t=a>500?(s-l)/500:t,e.push(l);for(let a=l;a<s;a+=t)e.push(a);e.push(s);let n=r.map(t=>{let{value:a}=t;return{key:t.name,values:e.map(e=>({x:e,y:(0,L.p)(a,e)})),color:t.color,strokeWidth:t.width,classed:`${t.opacity} ${t.style}`}});i.push(...n)}let c=a.xAxis1?a.xAxis1:a.xAxis,u=a.yAxis1?a.yAxis1:a.yAxis,h=c.scale().range()[1],d=u.scale().range()[0];o&&(eA.filter(e=>e.annotationType===N.EVENT&&o&&o[e.name]).forEach((i,n)=>{let r=D(i),s=m().select(e).select(".nv-wrap").append("g").attr("class",`nv-event-annotation-layer-${n}`),l=r.color||q((0,I.n0)(r.name),p),c=(0,I.AN)(W({},r,{annotationTipClass:`arrow-down nv-event-annotation-layer-${i.sourceType}`})),u=(o[r.name].records||[]).map(e=>{let t=new Date(C.XV.utc(e[r.timeColumn]));return W({},e,{[r.timeColumn]:t})}).filter(e=>!Number.isNaN(e[r.timeColumn].getMilliseconds()));u.length>0&&s.selectAll("line").data(u).enter().append("line").attr({x1:e=>t(new Date(e[r.timeColumn])),y1:0,x2:e=>t(new Date(e[r.timeColumn])),y2:d}).attr("class",`${r.opacity} ${r.style}`).style("stroke",l).style("stroke-width",r.width).on("mouseover",c.show).on("mouseout",c.hide).call(c),a.focus&&a.focus.dispatch.on("onBrush.event-annotation",()=>{s.selectAll("line").data(u).attr({x1:e=>t(new Date(e[r.timeColumn])),y1:0,x2:e=>t(new Date(e[r.timeColumn])),y2:d,opacity:e=>{let a=t(new Date(e[r.timeColumn]));return+(a>0&&a<h)}})})}),eA.filter(e=>e.annotationType===N.INTERVAL&&o&&o[e.name]).forEach((i,n)=>{let r=D(i),s=m().select(e).select(".nv-wrap").append("g").attr("class",`nv-interval-annotation-layer-${n}`),l=r.color||q((0,I.n0)(r.name),p),c=(0,I.AN)(r),u=(o[r.name].records||[]).map(e=>{let t=new Date(C.XV.utc(e[r.timeColumn])),a=new Date(C.XV.utc(e[r.intervalEndColumn]));return W({},e,{[r.timeColumn]:t,[r.intervalEndColumn]:a})}).filter(e=>!Number.isNaN(e[r.timeColumn].getMilliseconds())&&!Number.isNaN(e[r.intervalEndColumn].getMilliseconds()));u.length>0&&s.selectAll("rect").data(u).enter().append("rect").attr({x:e=>Math.min(t(new Date(e[r.timeColumn])),t(new Date(e[r.intervalEndColumn]))),y:0,width:e=>Math.max(Math.abs(t(new Date(e[r.intervalEndColumn]))-t(new Date(e[r.timeColumn]))),1),height:d}).attr("class",`${r.opacity} ${r.style}`).style("stroke-width",r.width).style("stroke",l).style("fill",l).style("fill-opacity",.2).on("mouseover",c.show).on("mouseout",c.hide).call(c),a.focus&&a.focus.dispatch.on("onBrush.interval-annotation",()=>{s.selectAll("rect").data(u).attr({x:e=>t(new Date(e[r.timeColumn])),width:e=>{let a=t(new Date(e[r.timeColumn]));return t(new Date(e[r.intervalEndColumn]))-a}})})})),ew.datum(i).attr("height",e$).attr("width",n).call(a),a.dispatch.on("renderEnd.timeseries-annotation",()=>{m().selectAll(".slice_container .nv-timeseries-annotation-layer.showMarkerstrue .nv-point").style("stroke-opacity",1).style("fill-opacity",1),m().selectAll(".slice_container .nv-timeseries-annotation-layer.hideLinetrue").style("stroke-width",0)})}}return(0,I.OK)(a),a})}function ee(){return(ee=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var a=arguments[t];for(var i in a)Object.prototype.hasOwnProperty.call(a,i)&&(e[i]=a[i])}return e}).apply(this,arguments)}Z.displayName="NVD3",Z.propTypes=Q;let et=(0,n.A)(Z,{componentWillUnmount:function(){let{id:e}=this.props;null!=e?(0,I.G0)(e):(0,I.$v)(!0)}}),ea=e=>{var{className:t}=e,a=function(e,t){if(null==e)return{};var a,i,n={},r=Object.keys(e);for(i=0;i<r.length;i++)t.indexOf(a=r[i])>=0||(n[a]=e[a]);return n}(e,["className"]);return(0,i.Y)("div",{className:t,children:(0,i.Y)(et,ee({},a))})};ea.propTypes={className:s().string.isRequired};let ei=(0,r.I4)(ea)`
  .superset-legacy-chart-nvd3-dist-bar,
  .superset-legacy-chart-nvd3-bar {
    overflow-x: auto !important;
    svg {
      &.nvd3-svg {
        width: auto;
        font-size: ${({theme:e})=>e.fontSize};
      }
    }
  }
  .superset-legacy-chart-nvd3 {
    nv-x text {
      font-size: ${({theme:e})=>e.fontSize};
    }
    g.superset path {
      stroke-dasharray: 5, 5;
    }
    .nvtooltip {
      table td {
        font-size: @font-size-s !important;
      }
    }
    .nvtooltip tr.highlight td {
      font-weight: ${({theme:e})=>e.fontWeightStrong};
      font-size: ${({theme:e})=>e.fontSize}px !important;
    }
    text.nv-axislabel {
      font-size: ${({theme:e})=>e.fontSize} !important;
    }
    g.nv-axis text {
      fill: ${({theme:e})=>e.colorText};
    }
    g.nv-series text {
      fill: ${({theme:e})=>e.colorText};
    }
    g.solid path,
    line.solid {
      stroke-dasharray: unset;
    }
    g.dashed path,
    line.dashed {
      stroke-dasharray: 5, 5;
    }
    g.longDashed path,
    line.dotted {
      stroke-dasharray: 1, 1;
    }

    g.opacityLow path,
    line.opacityLow {
      stroke-opacity: 0.2;
    }

    g.opacityMedium path,
    line.opacityMedium {
      stroke-opacity: 0.5;
    }
    g.opacityHigh path,
    line.opacityHigh {
      stroke-opacity: 0.8;
    }
    g.time-shift-0 path,
    line.time-shift-0 {
      stroke-dasharray: 5, 5;
    }
    g.time-shift-1 path,
    line.time-shift-1 {
      stroke-dasharray: 1, 5;
    }
    g.time-shift-2 path,
    line.time-shift-3 {
      stroke-dasharray: 5, 1;
    }
    g.time-shift-3 path,
    line.time-shift-3 {
      stroke-dasharray: 5, 1;
    }
    g.time-shift-4 path,
    line.time-shift-4 {
      stroke-dasharray: 5, 10;
    }
    g.time-shift-5 path,
    line.time-shift-5 {
      stroke-dasharray: 0.9;
    }
    g.time-shift-6 path,
    line.time-shift-6 {
      stroke-dasharray: 15, 10, 5;
    }
    g.time-shift-7 path,
    line.time-shift-7 {
      stroke-dasharray: 15, 10, 5, 10;
    }
    g.time-shift-8 path,
    line.time-shift-8 {
      stroke-dasharray: 15, 10, 5, 10, 15;
    }
    g.time-shift-9 path,
    line.time-shift-9 {
      stroke-dasharray: 5, 5, 1, 5;
    }
    .nv-noData.body {
      font-size: ${({theme:e})=>e.fontSize};
      font-weight: ${({theme:e})=>e.fontWeightNormal};
    }
  }
  .superset-legacy-chart-nvd3-tr-highlight {
    border-top: 1px solid;
    border-bottom: 1px solid;
    font-weight: ${({theme:e})=>e.fontWeightStrong};
  }
  .superset-legacy-chart-nvd3-tr-total {
    font-weight: ${({theme:e})=>e.fontWeightStrong};
  }
  .nvtooltip {
    .tooltip-header {
      white-space: nowrap;
      font-weight: ${({theme:e})=>e.fontWeightStrong};
    }
    tbody tr:not(.tooltip-header) td:nth-of-type(2) {
      word-break: break-word;
    }
  }
  .d3-tip.nv-event-annotation-layer-table,
  .d3-tip.nv-event-annotation-layer-NATIVE {
    width: 200px;
    border-radius: 2px;
    background-color: ${({theme:e})=>e.colorBgContainer};
    fill-opacity: 0.6;
    margin: ${({theme:e})=>2*e.sizeUnit}px;
    padding: ${({theme:e})=>2*e.sizeUnit}px;
    color: ${({theme:e})=>e.colorTextLightSolid};
    &:after {
      content: '\\25BC';
      font-size: ${({theme:e})=>e.fontSize};
      color: ${({theme:e})=>e.colorText};
      position: absolute;
      bottom: -14px;
      left: 94px;
    }
  }
`},98269(e,t,a){"use strict";a.d(t,{A:()=>o});var i=a(2445),n=a(24002);function r(){return(r=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var a=arguments[t];for(var i in a)Object.prototype.hasOwnProperty.call(a,i)&&(e[i]=a[i])}return e}).apply(this,arguments)}function o(e,t){class a extends n.Component{componentDidMount(){this.execute()}componentDidUpdate(){this.execute()}componentWillUnmount(){this.container=void 0,(null==t?void 0:t.componentWillUnmount)&&t.componentWillUnmount.bind(this)()}setContainerRef(e){this.container=e}execute(){this.container&&e(this.container,this.props)}render(){let{id:e,className:t}=this.props;return(0,i.Y)("div",{ref:this.setContainerRef,id:e,className:t})}constructor(e){super(e),this.setContainerRef=this.setContainerRef.bind(this)}}return e.displayName&&(a.displayName=e.displayName),e.propTypes&&(a.propTypes=r({},a.propTypes,e.propTypes)),e.defaultProps&&(a.defaultProps=e.defaultProps),a}}}]);