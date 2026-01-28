"use strict";(globalThis.webpackChunksuperset=globalThis.webpackChunksuperset||[]).push([[8195],{78195(e,t,r){r.r(t),r.d(t,{default:()=>b});var o=r(2445),n=r(98269),a=r(21346),l=r(24143),s=r.n(l),i=r(5556),c=r.n(i),p=r(6603),u=r(8894),d=r(15536),h=r(27180);let y={data:c().arrayOf(c().shape({country_id:c().string,metric:c().number})),width:c().number,height:c().number,country:c().string,colorScheme:c().string,linearColorScheme:c().string,mapBaseUrl:c().string,numberFormat:c().string},f={};function g(e,t){let r,{data:o,width:n,height:a,country:l,linearColorScheme:i,numberFormat:c,colorScheme:y,sliceId:g}=t,m=(0,p.gV)(c),v=(0,u.A)().get(i).createLinearScale(function(e,t){let r,o;if(void 0===t)for(let t of e)null!=t&&(void 0===r?t>=t&&(r=o=t):(r>t&&(r=t),o<t&&(o=t)));else{let n=-1;for(let a of e)null!=(a=t(a,++n,e))&&(void 0===r?a>=a&&(r=o=a):(r>a&&(r=a),o<a&&(o=a)))}return[r,o]}(o,e=>e.metric)),b=d.getScale(y),$={};o.forEach(e=>{$[e.country_id]=y?b(e.country_id,g):v(e.metric)});let x=e=>$[e.properties.ISO]||"none",k=s().geo.path(),C=s().select(e);C.classed("superset-legacy-chart-country-map",!0),C.selectAll("*").remove(),e.style.height=`${a}px`,e.style.width=`${n}px`;let O=C.append("svg:svg").attr("width",n).attr("height",a).attr("preserveAspectRatio","xMidYMid meet"),S=O.append("rect").attr("class","background").attr("width",n).attr("height",a),w=O.append("g"),A=w.append("g").classed("map-layer",!0),N=C.append("div").attr("class","hover-popup"),T=function(e){let t,o,l,s=n/2,i=a/2;if(e&&r!==e){let n=k.centroid(e);[t,o]=n,l=4,r=e}else t=s,o=i,l=1,r=null;w.transition().duration(750).attr("transform",`translate(${s},${i})scale(${l})translate(${-t},${-o})`)};S.on("click",T);let j=function(e){var t;let r=x(e);"none"!==r&&(r=s().rgb(r).darker().toString()),s().select(this).style("fill",r);let n=o.filter(t=>t.country_id===e.properties.ISO),a=s().mouse(O.node());N.style("display","block").style("top",`${a[1]+30}px`).style("left",`${a[0]}px`).html(`<div><strong>${(t=e)&&t.properties?t.properties.ID_2?t.properties.NAME_2:t.properties.NAME_1:""}</strong><br>${n.length>0?m(n[0].metric):""}</div>`)},B=function(){let e=s().mouse(O.node());N.style("top",`${e[1]+30}px`).style("left",`${e[0]}px`)},_=function(){s().select(this).style("fill",x),N.style("display","none")};function M(e){let{features:t}=e,r=s().geo.centroid(e),o=s().geo.mercator().scale(100).center(r).translate([n/2,a/2]);k.projection(o);let l=k.bounds(e),i=100*n/(l[1][0]-l[0][0]),c=100*a/(l[1][1]-l[0][1]);o.scale(i<c?i:c);let p=k.bounds(e);o.translate([n-(p[0][0]+p[1][0])/2,a-(p[0][1]+p[1][1])/2]),A.selectAll("path").data(t).enter().append("path").attr("d",k).attr("class","region").attr("vector-effect","non-scaling-stroke").style("fill",x).on("mouseenter",j).on("mousemove",B).on("mouseout",_).on("click",T)}let P=f[l];if(P)M(P);else{let t=h.Ay[l];s().json(t,(t,r)=>{if(t){var o;let t=(null==(o=h.JK.find(e=>e[0]===l))?void 0:o[1])||l;s().select(e).html(`<div class="alert alert-danger">Could not load map data for ${t}</div>`)}else f[l]=r,M(r)})}}function m(){return(m=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var o in r)Object.prototype.hasOwnProperty.call(r,o)&&(e[o]=r[o])}return e}).apply(this,arguments)}g.displayName="CountryMap",g.propTypes=y;let v=(0,n.A)(g),b=(0,a.I4)(e=>{var{className:t=""}=e,r=function(e,t){if(null==e)return{};var r,o,n={},a=Object.keys(e);for(o=0;o<a.length;o++)t.indexOf(r=a[o])>=0||(n[r]=e[r]);return n}(e,["className"]);return(0,o.Y)("div",{className:t,children:(0,o.Y)(v,m({},r))})})`
  ${({theme:e})=>`
    .superset-legacy-chart-country-map svg {
      background-color: ${e.colorBgContainer};
    }

    .superset-legacy-chart-country-map {
      position: relative;
    }

    .superset-legacy-chart-country-map .background {
      fill: ${e.colorBgContainer};
      pointer-events: all;
    }

    .superset-legacy-chart-country-map .hover-popup {
      position: absolute;
      color: ${e.colorTextSecondary};
      display: none;
      padding: 4px;
      border-radius: 1px;
      background-color: ${e.colorBgElevated};
      box-shadow: ${e.boxShadow};
      font-size: 12px;
      border: 1px solid ${e.colorBorder};
      z-index: 10001;
    }

    .superset-legacy-chart-country-map .map-layer {
      fill: ${e.colorBgContainer};
      stroke: ${e.colorBorderSecondary};
      pointer-events: all;
    }

    .superset-legacy-chart-country-map .effect-layer {
      pointer-events: none;
    }

    .superset-legacy-chart-country-map path.region {
      cursor: pointer;
      stroke: ${e.colorSplit};
    }
  `}
`},98269(e,t,r){r.d(t,{A:()=>l});var o=r(2445),n=r(24002);function a(){return(a=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var o in r)Object.prototype.hasOwnProperty.call(r,o)&&(e[o]=r[o])}return e}).apply(this,arguments)}function l(e,t){class r extends n.Component{componentDidMount(){this.execute()}componentDidUpdate(){this.execute()}componentWillUnmount(){this.container=void 0,(null==t?void 0:t.componentWillUnmount)&&t.componentWillUnmount.bind(this)()}setContainerRef(e){this.container=e}execute(){this.container&&e(this.container,this.props)}render(){let{id:e,className:t}=this.props;return(0,o.Y)("div",{ref:this.setContainerRef,id:e,className:t})}constructor(e){super(e),this.setContainerRef=this.setContainerRef.bind(this)}}return e.displayName&&(r.displayName=e.displayName),e.propTypes&&(r.propTypes=a({},r.propTypes,e.propTypes)),e.defaultProps&&(r.defaultProps=e.defaultProps),r}}}]);