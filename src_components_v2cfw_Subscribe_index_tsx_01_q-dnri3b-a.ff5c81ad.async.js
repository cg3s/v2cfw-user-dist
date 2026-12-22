(globalThis.utooChunk_ant_design_pro||(globalThis.utooChunk_ant_design_pro=[])).push(["object"==typeof document?document.currentScript:void 0,89221,e=>{"use strict";var t=e.i(91398),a=e.i(70489),r=e.i(69688),o=e.i(15943),i=e.i(60618),n=e.i(95794),s=e.i(91788),l={icon:{tag:"svg",attrs:{viewBox:"64 64 896 896",focusable:"false"},children:[{tag:"path",attrs:{d:"M168 504.2c1-43.7 10-86.1 26.9-126 17.3-41 42.1-77.7 73.7-109.4S337 212.3 378 195c42.4-17.9 87.4-27 133.9-27s91.5 9.1 133.8 27A341.5 341.5 0 01755 268.8c9.9 9.9 19.2 20.4 27.8 31.4l-60.2 47a8 8 0 003 14.1l175.7 43c5 1.2 9.9-2.6 9.9-7.7l.8-180.9c0-6.7-7.7-10.5-12.9-6.3l-56.4 44.1C765.8 155.1 646.2 92 511.8 92 282.7 92 96.3 275.6 92 503.8a8 8 0 008 8.2h60c4.4 0 7.9-3.5 8-7.8zm756 7.8h-60c-4.4 0-7.9 3.5-8 7.8-1 43.7-10 86.1-26.9 126-17.3 41-42.1 77.8-73.7 109.4A342.45 342.45 0 01512.1 856a342.24 342.24 0 01-243.2-100.8c-9.9-9.9-19.2-20.4-27.8-31.4l60.2-47a8 8 0 00-3-14.1l-175.7-43c-5-1.2-9.9 2.6-9.9 7.7l-.7 181c0 6.7 7.7 10.5 12.9 6.3l56.4-44.1C258.2 868.9 377.8 932 512.2 932c229.2 0 415.5-183.7 419.8-411.8a8 8 0 00-8-8.2z"}}]},name:"sync",theme:"outlined"},c=e.i(87027);function d(){return(d=Object.assign.bind()).apply(this,arguments)}let p=s.forwardRef((e,t)=>s.createElement(c.f,d({},e,{ref:t,icon:l})));var m=e.i(35898),f=e.i(79908),u=e.i(96643),g=e.i(13367),h=e.i(46077),b=e.i(195),x=e.i(81867),w=e.i(43330),y=e.i(3287),v=e.i(84173),k=e.i(56206),$=e.i(51304);function N(e){return null!==e&&"object"==typeof e}function E(e,t,a){if(!1===e||!1===t&&(!N(e)||!(0,$.q)(e.closeIcon)))return null;let r="boolean"!=typeof t?t:void 0;return N(e)?{...e,closeIcon:e.closeIcon??r}:a||e||(0,$.q)(t)?{closeIcon:r}:"empty"}var j=e.i(838);function C(){return(C=Object.assign.bind()).apply(this,arguments)}let M={fill:"transparent",pointerEvents:"auto"};var S=e=>{let{prefixCls:t,rootClassName:a,pos:r,showMask:o,style:i={},fill:n="rgba(0,0,0,0.5)",open:l,animated:c,zIndex:d,disabledInteraction:p,styles:m,classNames:f,getPopupContainer:u,onEsc:g}=e,h=(0,$.N)(),b=`${t}-mask-${h}`,x="object"==typeof c?c?.placeholder:c,w="u">typeof navigator&&/^((?!chrome|android).)*safari/i.test(navigator.userAgent),y=!1===u;return s.default.createElement(j.f,{open:l,autoLock:!y,getContainer:u,onEsc:g},s.default.createElement("div",{className:(0,k.q)(`${t}-mask`,a,f?.mask),style:{position:y?"absolute":"fixed",left:0,right:0,top:0,bottom:0,zIndex:d,pointerEvents:r&&!p?"none":"auto",...i,...m?.mask}},o?s.default.createElement("svg",{style:{width:"100%",height:"100%"}},s.default.createElement("defs",null,s.default.createElement("mask",{id:b},s.default.createElement("rect",C({x:"0",y:"0"},w?{width:"100%",height:"100%"}:{width:"100vw",height:"100vh"},{fill:"white"})),r&&s.default.createElement("rect",{x:r.left,y:r.top,rx:r.radius,width:r.width,height:r.height,fill:"black",className:x?`${t}-placeholder-animated`:""}))),s.default.createElement("rect",{x:"0",y:"0",width:"100%",height:"100%",fill:n,mask:`url(#${b})`}),r&&s.default.createElement(s.default.Fragment,null,s.default.createElement("rect",C({},M,{x:"0",y:"0",width:"100%",height:Math.max(r.top,0)})),s.default.createElement("rect",C({},M,{x:"0",y:"0",width:Math.max(r.left,0),height:"100%"})),s.default.createElement("rect",C({},M,{x:"0",y:r.top+r.height,width:"100%",height:`calc(100% - ${r.top+r.height}px)`})),s.default.createElement("rect",C({},M,{x:r.left+r.width,y:"0",width:`calc(100% - ${r.left+r.width}px)`,height:"100%"})))):null))};let I=[0,0],R={left:{points:["cr","cl"],offset:[-8,0]},right:{points:["cl","cr"],offset:[8,0]},top:{points:["bc","tc"],offset:[0,-8]},bottom:{points:["tc","bc"],offset:[0,8]},topLeft:{points:["bl","tl"],offset:[0,-8]},leftTop:{points:["tr","tl"],offset:[-8,0]},topRight:{points:["br","tr"],offset:[0,-8]},rightTop:{points:["tl","tr"],offset:[8,0]},bottomRight:{points:["tr","br"],offset:[0,8]},rightBottom:{points:["bl","br"],offset:[8,0]},bottomLeft:{points:["tl","bl"],offset:[0,8]},leftBottom:{points:["br","bl"],offset:[-8,0]}};function _(e=!1){let t={};return Object.keys(R).forEach(a=>{t[a]={...R[a],autoArrow:e,targetOffset:I}}),t}function z(){return(z=Object.assign.bind()).apply(this,arguments)}function A(e){let{prefixCls:t,current:a,total:r,title:o,description:i,onClose:n,onPrev:l,onNext:c,onFinish:d,className:p,closable:m,classNames:f,styles:u}=e,g=(0,$.h)(m||{},{aria:!0,data:!0}),h=m?.closeIcon??s.createElement("span",{className:`${t}-close-x`},"×"),b=!!m;return s.createElement("div",{className:(0,k.q)(`${t}-panel`,p)},s.createElement("div",{className:(0,k.q)(`${t}-section`,f?.section),style:u?.section},b&&s.createElement("button",z({type:"button",onClick:n,"aria-label":"Close"},g,{className:(0,k.q)(`${t}-close`,f?.close),style:u?.close}),h),s.createElement("div",{className:(0,k.q)(`${t}-header`,f?.header),style:u?.header},s.createElement("div",{className:(0,k.q)(`${t}-title`,f?.title),style:u?.title},o)),s.createElement("div",{className:(0,k.q)(`${t}-description`,f?.description),style:u?.description},i),s.createElement("div",{className:(0,k.q)(`${t}-footer`,f?.footer),style:u?.footer},s.createElement("div",{className:`${t}-sliders`},r>1?[...Array.from({length:r}).keys()].map((e,t)=>s.createElement("span",{key:e,className:t===a?"active":""})):null),s.createElement("div",{className:(0,k.q)(`${t}-actions`,f?.actions),style:u?.actions},0!==a?s.createElement("button",{className:`${t}-prev-btn`,onClick:l},"Prev"):null,a===r-1?s.createElement("button",{className:`${t}-finish-btn`,onClick:d},"Finish"):s.createElement("button",{className:`${t}-next-btn`,onClick:c},"Next")))))}_();var B=e=>{let{current:t,renderPanel:a}=e;return s.createElement(s.Fragment,null,"function"==typeof a?a(e,t):s.createElement(A,e))};let q=s.forwardRef((e,t)=>{let{open:a,autoLock:r,getContainer:o,domRef:i,className:n,style:l,fallbackDOM:c}=e;return s.useImperativeHandle(t,()=>i.current||c()),s.createElement(j.f,{open:a,autoLock:r,getContainer:o},s.createElement("div",{ref:i,className:n,style:l}))});function T(){return(T=Object.assign.bind()).apply(this,arguments)}let P={left:"50%",top:"50%",width:1,height:1},L={block:"center",inline:"center"};var F=e=>{let{prefixCls:t="rc-tour",steps:a=[],defaultCurrent:r,current:o,keyboard:i=!0,onChange:n,onClose:l,onFinish:c,open:d,defaultOpen:p,mask:m=!0,arrow:f=!0,rootClassName:u,placement:g,renderPanel:h,gap:b,animated:x,scrollIntoViewOptions:w=L,zIndex:y=1001,closeIcon:N,closable:j,builtinPlacements:C,disabledInteraction:M,styles:I,classNames:R,className:z,style:A,getPopupContainer:F,...D}=e,O=s.useRef(null),[W,V]=(0,$.J)(r||0,o),[H,U]=(0,$.J)(p,d),G=!(W<0)&&!(W>=a.length)&&(H??!0),[J,X]=s.useState(G),Y=s.useRef(G);(0,$.v)(()=>{G&&(Y.current||V(0),X(!0)),Y.current=G},[G,V]);let{target:Q,placement:K,style:Z,arrow:ee,className:et,mask:ea,scrollIntoViewOptions:er=L,closeIcon:eo,closable:ei}=a[W]||{},en=s.useMemo(()=>{let e=E(ei,eo,!1),t=E(j,N,!0);return"empty"!==e?e:t},[j,N,ei,eo]),es=G&&(ea??m),el=s.useRef(null),ec=!1===F,[ed,ep]=function(e,t,a,r,o,i){let[n,l]=(0,s.useState)(void 0);(0,$.v)(()=>{l(("function"==typeof e?e():e)||null)});let[c,d]=(0,s.useState)(null),p=(0,$.f)(()=>{if(n){!o&&!function(e){let t=window.innerWidth||document.documentElement.clientWidth,a=window.innerHeight||document.documentElement.clientHeight,{top:r,right:o,bottom:i,left:n}=e.getBoundingClientRect();return r>=0&&n>=0&&o<=t&&i<=a}(n)&&t&&n.scrollIntoView(r);let{left:e,top:a,width:s,height:l}=n.getBoundingClientRect(),c={left:e,top:a,width:s,height:l,radius:0};if(o){let e=i.current?.parentElement?.getBoundingClientRect();e&&(c.left-=e.left,c.top-=e.top)}d(e=>JSON.stringify(e)!==JSON.stringify(c)?c:e)}else d(null)}),m=e=>(Array.isArray(a?.offset)?a?.offset[e]:a?.offset)??6;return(0,$.v)(()=>(p(),window.addEventListener("resize",p),window.addEventListener("scroll",p),()=>{window.removeEventListener("resize",p),window.removeEventListener("scroll",p)}),[n,t,p]),[(0,s.useMemo)(()=>{var e;if(!c)return c;let t=m(0),r=m(1),o="number"!=typeof(e=a?.radius)||Number.isNaN(e)?2:a?.radius;return{left:c.left-t,top:c.top-r,width:c.width+2*t,height:c.height+2*r,radius:o}},[c,a]),n]}(Q,d,b,er??w,ec,el),em=!!ep&&(void 0===ee?f:ee),ef="object"==typeof em&&em.pointAtCenter;(0,$.v)(()=>{O.current?.forceAlign()},[ef,W]);let eu=e=>{V(e),n?.(e)},eg=(0,s.useMemo)(()=>C?"function"==typeof C?C({arrowPointAtCenter:ef}):C:_(ef),[C,ef]),eh=()=>{U(!1),l?.(W)},eb=(0,$.f)(({event:e})=>{i&&null!==en&&(e.preventDefault(),eh())}),ex=(0,$.f)(e=>{if(!$.Q.isEditableTarget(e)){if(i&&"ArrowLeft"===e.key){W>0&&(e.preventDefault(),eu(W-1));return}if(i&&"ArrowRight"===e.key){W<a.length-1&&(e.preventDefault(),eu(W+1));return}}});if((0,$.v)(()=>{if(G)return window.addEventListener("keydown",ex),()=>{window.removeEventListener("keydown",ex)}},[G,ex]),void 0===ep||!J)return null;let ew="boolean"==typeof es?void 0:es;return s.createElement(s.Fragment,null,s.createElement(S,{getPopupContainer:F,styles:I,classNames:R,zIndex:y,prefixCls:t,pos:ed,showMask:"boolean"==typeof es?es:!!es,style:ew?.style,fill:ew?.color,open:G,animated:x,rootClassName:u,disabledInteraction:M,onEsc:eb}),s.createElement(v.U,T({},D,{getPopupContainer:F,builtinPlacements:eg,ref:O,popupStyle:Z,popupPlacement:K??g??(null===ep?"center":"bottom"),popupVisible:G,popupClassName:(0,k.q)(u,et),prefixCls:t,popup:()=>s.createElement(B,T({styles:I,classNames:R,arrow:em,key:"content",prefixCls:t,total:a.length,renderPanel:h,onPrev:()=>{eu(W-1)},onNext:()=>{eu(W+1)},onClose:eh,current:W,onFinish:()=>{eh(),c?.()}},a[W],{closable:en})),forceRender:!1,autoDestroy:!0,zIndex:y,arrow:!!em}),s.createElement(q,{open:G,autoLock:!ec,getContainer:F,domRef:el,fallbackDOM:()=>ep||document.body,className:(0,k.q)(z,u,`${t}-target-placeholder`),style:{...ed||P,position:ec?"absolute":"fixed",pointerEvents:"none",...A}})))},D=e.i(48012),O=e.i(977),W=e.i(88663),V=e.i(83670),H=e.i(93175),U=e.i(1219),G=e.i(33829),J=e.i(49995),X=e.i(44496),Y=e.i(37121),Q=e.i(82206),K=e=>{let t,{stepProps:a,current:r,type:o,indicatorsRender:i,actionsRender:n}=e,{prefixCls:l,total:c=1,title:d,onClose:p,onPrev:m,onNext:f,onFinish:u,cover:g,description:h,nextButtonProps:b,prevButtonProps:x,type:w,closable:y,classNames:v={},styles:N={}}=a,E=w??o,j=(0,$.h)(y??{},!0),[C]=(0,Y.f)("global",Q.f.global),[M]=(0,Y.f)("Tour",Q.f.Tour),S=s.default.createElement("button",{type:"button",onClick:p,className:(0,k.q)(`${l}-close`,v.close),style:N.close,"aria-label":C?.close,...j},y?.closeIcon||s.default.createElement(J.f,{className:`${l}-close-icon`})),I=r===c-1,R=(0,$.q)(d)?s.default.createElement("div",{className:(0,k.q)(`${l}-header`,v.header),style:N.header},s.default.createElement("div",{className:(0,k.q)(`${l}-title`,v.title),style:N.title},d)):null,_=(0,$.q)(h)?s.default.createElement("div",{className:(0,k.q)(`${l}-description`,v.description),style:N.description},h):null,z=(0,$.q)(g)?s.default.createElement("div",{className:(0,k.q)(`${l}-cover`,v.cover),style:N.cover},g):null;t=i?i(r,c):(0,G.f)(Array.from({length:c}).keys()).map((e,t)=>s.default.createElement("span",{key:e,className:(0,k.q)(t===r&&`${l}-indicator-active`,`${l}-indicator`,v.indicator),style:N.indicator}));let A=s.default.createElement(s.default.Fragment,null,0!==r?s.default.createElement(X.f,{size:"small",...{type:"default",ghost:"primary"===E},...x,onClick:e=>{m?.(),x?.onClick?.(e)},className:(0,k.q)(`${l}-prev-btn`,x?.className)},x?.children??M?.Previous):null,s.default.createElement(X.f,{size:"small",type:"primary"===E?"default":"primary",...b,onClick:e=>{I?u?.():f?.(),b?.onClick?.(e)},className:(0,k.q)(`${l}-next-btn`,b?.className)},b?.children??(I?M?.Finish:M?.Next)));return s.default.createElement("div",{className:`${l}-panel`},s.default.createElement("div",{className:(0,k.q)(`${l}-section`,v.section),style:N.section},y&&S,z,R,_,s.default.createElement("div",{className:(0,k.q)(`${l}-footer`,v.footer),style:N.footer},c>1&&s.default.createElement("div",{className:(0,k.q)(`${l}-indicators`,v.indicators),style:N.indicators},t),s.default.createElement("div",{className:(0,k.q)(`${l}-actions`,v.actions),style:N.actions},n?n(A,{current:r,total:c}):A))))},Z=e.i(18844),ee=e.i(14297),et=e.i(63032),ea=e.i(21567),er=e.i(65649),eo=e.i(18589),ei=e.i(7441),en=e.i(70371),es=e.i(40665),el=e.i(52050),ec=e.i(8314),ed=(0,el.A)("Tour",e=>{let{borderRadiusLG:t}=e;return(e=>{let{componentCls:t,padding:a,paddingXS:r,borderRadius:o,borderRadiusXS:i,colorPrimary:n,colorFill:s,indicatorHeight:l,indicatorWidth:c,boxShadowTertiary:d,zIndexPopup:p,colorBgElevated:m,fontWeightStrong:f,marginXS:u,colorTextLightSolid:g,tourBorderRadius:h,colorWhite:b,primaryNextBtnHoverBg:x,closeBtnSize:w,motionDurationSlow:y,antCls:v,primaryPrevBtnBg:k,motionDurationMid:$}=e,[N,E]=(0,el.G)(v,"tooltip");return[{[t]:{...(0,ei.n)(e),position:"absolute",zIndex:p,maxWidth:"fit-content",visibility:"visible",width:520,[N("arrow-background-color")]:m,"&-pure":{maxWidth:"100%",position:"relative"},[`&${t}-hidden`]:{display:"none"},[`${t}-panel`]:{position:"relative"},[`${t}-section`]:{textAlign:"start",textDecoration:"none",borderRadius:h,boxShadow:d,position:"relative",backgroundColor:m,border:"none",backgroundClip:"padding-box",[`${t}-close`]:{position:"absolute",top:a,insetInlineEnd:a,color:e.colorIcon,background:"none",border:"none",width:w,height:w,borderRadius:e.borderRadiusSM,transition:["color","background-color"].map(e=>`${e} ${$}`).join(", "),display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer","&:hover":{color:e.colorIconHover,backgroundColor:e.colorBgTextHover},"&:active":{backgroundColor:e.colorBgTextActive},...(0,ei.I)(e)},[`${t}-cover`]:{textAlign:"center",padding:`${(0,er.S)(e.calc(a).add(w).add(r).equal())} ${(0,er.S)(a)} 0`,img:{width:"100%"}},[`${t}-header`]:{padding:`${(0,er.S)(a)} ${(0,er.S)(a)} ${(0,er.S)(r)}`,width:`calc(100% - ${(0,er.S)(w)})`,wordBreak:"break-word",[`${t}-title`]:{fontWeight:f}},[`${t}-description`]:{padding:`0 ${(0,er.S)(a)}`,wordWrap:"break-word"},[`${t}-footer`]:{padding:`${(0,er.S)(r)} ${(0,er.S)(a)} ${(0,er.S)(a)}`,textAlign:"end",borderRadius:`0 0 ${(0,er.S)(i)} ${(0,er.S)(i)}`,display:"flex",[`${t}-indicators`]:{display:"inline-block",[`${t}-indicator`]:{width:c,height:l,display:"inline-block",borderRadius:"50%",background:s,"&:not(:last-child)":{marginInlineEnd:l},"&-active":{background:n}}},[`${t}-actions`]:{marginInlineStart:"auto",[`${v}-btn`]:{marginInlineStart:u}}}},[`${t}-primary, &${t}-primary`]:{[N("arrow-background-color")]:n,[`${t}-section`]:{color:g,textAlign:"start",textDecoration:"none",backgroundColor:n,borderRadius:o,boxShadow:d,[`${t}-close`]:{color:g},[`${t}-indicators`]:{[`${t}-indicator`]:{background:k,"&-active":{background:g}}},[`${t}-prev-btn`]:{color:g,borderColor:k,backgroundColor:n,"&:hover":{color:g,backgroundColor:k,borderColor:"transparent"}},[`${t}-next-btn`]:{color:n,borderColor:"transparent",background:b,"&:hover":{background:x}}}}},[`${t}-mask`]:{[`${t}-placeholder-animated`]:{transition:`all ${y}`}},"&-placement-left,&-placement-leftTop,&-placement-leftBottom,&-placement-right,&-placement-rightTop,&-placement-rightBottom":{[`${t}-section`]:{borderRadius:e.min(h,en.m)}}},(0,en.U)(e,E("arrow-background-color"))]})((0,ec.w)(e,{indicatorWidth:6,indicatorHeight:6,tourBorderRadius:t}))},e=>({zIndexPopup:e.zIndexPopupBase+70,closeBtnSize:e.fontSize*e.lineHeight,primaryPrevBtnBg:new eo.f(e.colorTextLightSolid).setA(.15).toRgbString(),primaryNextBtnHoverBg:new eo.f(e.colorBgTextHover).onBackground(e.colorWhite).toRgbString(),...(0,en.f)({contentRadius:e.borderRadiusLG,limitVerticalRadius:!0}),...(0,es.T)(e)})),ep=(0,ee.Y)(e=>{let{prefixCls:t,current:a=0,total:r=6,className:o,style:i,type:n,closable:l,closeIcon:c,...d}=e,{getPrefixCls:p}=s.useContext(H.V),m=p("tour",t),[f,u]=ed(m),[g,h]=(0,Z.L)({closable:l,closeIcon:c},null,{closable:!0,closeIconRender:e=>s.isValidElement(e)?(0,et.o)(e,{className:(0,k.q)(e.props?.className,`${m}-close-icon`)}):e});return s.createElement(ea.T,{prefixCls:m,hashId:f,className:(0,k.q)(o,`${m}-pure`,n&&`${m}-${n}`,u),style:i},s.createElement(K,{stepProps:{...d,prefixCls:m,total:r,closable:g?{closeIcon:h}:void 0},current:a,type:n}))});let em=e=>{let{prefixCls:t,type:a,rootClassName:r,indicatorsRender:o,actionsRender:i,steps:n,closeIcon:l,keyboard:c=!0,classNames:d,styles:p,className:m,style:f,...u}=e,{getPrefixCls:g,direction:h,closeIcon:b,className:x,style:w,classNames:y,styles:v}=(0,H.Y)("tour"),$=g("tour",t),[N,E]=ed($),[,j]=(0,U.f)(),C=s.default.useMemo(()=>n?.map(e=>({...e,className:(0,k.q)(e.className,{[`${$}-primary`]:(e.type??a)==="primary"})})),[$,n,a]),M={...e,steps:C},S=(0,O.C)(v,{props:M}),I=(0,O.G)(S?.root,"mask"),R=(0,O.G)(w,"mask"),_=(0,O.C)(p,{props:M}),z=(0,O.G)(_?.root,"mask"),A=(0,O.G)(f,"mask"),[B,q]=(0,O.o)([y,d],[I,v,R,z,p,A],{props:M}),T=(0,k.q)({[`${$}-rtl`]:"rtl"===h},N,E,r,x,B.root,m),[P,L]=(0,D.j)("Tour",u.zIndex);return s.default.createElement(V.f.Provider,{value:L},s.default.createElement(F,{...u,styles:q,classNames:B,closeIcon:l??b,keyboard:c,zIndex:P,rootClassName:T,prefixCls:$,animated:!0,renderPanel:(e,t)=>s.default.createElement(K,{styles:q,classNames:B,type:a,stepProps:e,current:t,indicatorsRender:o,actionsRender:i}),builtinPlacements:e=>(0,W.f)({arrowPointAtCenter:e?.arrowPointAtCenter??!0,autoAdjustOverflow:!0,offset:j.marginXXS,arrowWidth:j.sizePopupArrow,borderRadius:j.borderRadius}),steps:C}))};em._InternalPanelDoNotUseOrYouWillBeFired=ep;var ef=e.i(60370),eu=e.i(27830),eg=e.i(12047),eh=e.i(94361),eb=e.i(99007),ex=e.i(72242),ew=e.i(2240),ey={icon:{tag:"svg",attrs:{viewBox:"64 64 896 896",focusable:"false"},children:[{tag:"path",attrs:{d:"M888.3 693.2c-42.5-24.6-94.3-18-129.2 12.8l-53-30.7V523.6c0-15.7-8.4-30.3-22-38.1l-136-78.3v-67.1c44.2-15 76-56.8 76-106.1 0-61.9-50.1-112-112-112s-112 50.1-112 112c0 49.3 31.8 91.1 76 106.1v67.1l-136 78.3c-13.6 7.8-22 22.4-22 38.1v151.6l-53 30.7c-34.9-30.8-86.8-37.4-129.2-12.8-53.5 31-71.7 99.4-41 152.9 30.8 53.5 98.9 71.9 152.2 41 42.5-24.6 62.7-73 53.6-118.8l48.7-28.3 140.6 81c6.8 3.9 14.4 5.9 22 5.9s15.2-2 22-5.9L674.5 740l48.7 28.3c-9.1 45.7 11.2 94.2 53.6 118.8 53.3 30.9 121.5 12.6 152.2-41 30.8-53.6 12.6-122-40.7-152.9zm-673 138.4a47.6 47.6 0 01-65.2-17.6c-13.2-22.9-5.4-52.3 17.5-65.5a47.6 47.6 0 0165.2 17.6c13.2 22.9 5.4 52.3-17.5 65.5zM522 463.8zM464 234a48.01 48.01 0 0196 0 48.01 48.01 0 01-96 0zm170 446.2l-122 70.3-122-70.3V539.8l122-70.3 122 70.3v140.4zm239.9 133.9c-13.2 22.9-42.4 30.8-65.2 17.6-22.8-13.2-30.7-42.6-17.5-65.5s42.4-30.8 65.2-17.6c22.9 13.2 30.7 42.5 17.5 65.5z"}}]},name:"deployment-unit",theme:"outlined"};function ev(){return(ev=Object.assign.bind()).apply(this,arguments)}let ek=s.forwardRef((e,t)=>s.createElement(c.f,ev({},e,{ref:t,icon:ey})));var e$=e.i(54942),eN={icon:{tag:"svg",attrs:{viewBox:"64 64 896 896",focusable:"false"},children:[{tag:"path",attrs:{d:"M859.9 780H164.1c-4.5 0-8.1 3.6-8.1 8v60c0 4.4 3.6 8 8.1 8h695.8c4.5 0 8.1-3.6 8.1-8v-60c0-4.4-3.6-8-8.1-8zM505.7 669a8 8 0 0012.6 0l112-141.7c4.1-5.2.4-12.9-6.3-12.9h-74.1V176c0-4.4-3.6-8-8-8h-60c-4.4 0-8 3.6-8 8v338.3H400c-6.7 0-10.4 7.7-6.3 12.9l112 141.8z"}}]},name:"vertical-align-bottom",theme:"outlined"};function eE(){return(eE=Object.assign.bind()).apply(this,arguments)}let ej=s.forwardRef((e,t)=>s.createElement(c.f,eE({},e,{ref:t,icon:eN})));var eC=e.i(7073),eM=e.i(32259),eS=e.i(63872),eI=e.i(32922);let eR=(0,eu.o)(({css:e})=>({heroBtn:e`
    height: 54px !important;
    border: 0 !important;
    border-radius: 12px !important;
    background: linear-gradient(135deg, #4f6ef7 0%, #3b5bff 100%) !important;
    box-shadow: 0 10px 24px -8px rgba(59, 91, 255, 0.55) !important;
    font-size: 15px !important;
    font-weight: 600 !important;

    &:hover {
      filter: brightness(1.06);
    }
  `}));var e_=({data:e,showMenuIndicator:a=!1,hero:r=!1})=>{let o=(0,m.R)(),{styles:i}=eR(),n=e.subscribe_url,s=btoa(String.fromCharCode(...new TextEncoder().encode(n||""))),{message:l}=u.f.useApp(),c=[{key:"copy_subscribe_url",icon:(0,t.jsx)(ew.f,{}),label:o.formatMessage({id:"pages.dashboard.copySubscriptionUrl",defaultMessage:"拷贝订阅链接"})}];return(eS.isMacOs||eS.isWindows||eS.isAndroid||"Linux"===eS.osName)&&c.push({key:"import_to_clash",icon:(0,t.jsx)(ej,{}),label:o.formatMessage({id:"pages.dashboard.importToClash",defaultMessage:"导入到 Clash"})}),(eS.isIOS||eS.isIPad13)&&c.push({key:"import_to_shadowrocket",icon:(0,t.jsx)(ej,{}),label:o.formatMessage({id:"pages.dashboard.importToShadowrocket",defaultMessage:"导入到 Shadowrocket"})}),(0,t.jsx)(eC.f,{menu:{items:c,onClick:async({key:e})=>{if(n)if("copy_subscribe_url"===e){if(!await (0,eI.f)(n))return void l.error(o.formatMessage({id:"message.copyFail",defaultMessage:"无法复制订阅链接"}));l.success(o.formatMessage({id:"message.copySuccess",defaultMessage:"复制成功"}))}else"import_to_clash"===e?window.open("clash://install-config?url="+encodeURIComponent(n)+"&name="+encodeURIComponent(window.settings?.title||"V2CFW"),"_self"):"import_to_shadowrocket"===e?window.open("shadowrocket://add/sub://"+s+"?remark="+encodeURIComponent(window.settings?.title||"V2CFW"),"_self"):"import_to_quantumultx"===e?window.open("quantumultx://add/sub://"+s+"?remark="+encodeURIComponent(window.settings?.title||"V2CFW"),"_self"):"import_to_surge"===e&&window.open("surge://add/sub://"+s+"?remark="+encodeURIComponent(window.settings?.title||"V2CFW"),"_self")}},trigger:["click"],disabled:!e.plan_status||!n,children:(0,t.jsx)(g.f,{type:"primary",size:"large",block:r,className:(0,k.q)(r&&i.heroBtn),disabled:!e.plan_status||!n,children:(0,t.jsxs)(eM.f,{size:6,children:[(0,t.jsx)(ek,{}),(0,t.jsx)("span",{children:o.formatMessage({id:"pages.dashboard.oneClickSubscribe",defaultMessage:"一键订阅"})}),a&&(0,t.jsx)(e$.f,{"aria-hidden":"true",className:"text-xs"})]})})})};let{Title:ez}=ef.f,eA=(0,eu.o)(({token:e,isDarkMode:t,css:a})=>({planBadge:a`
    display: inline-flex;
    align-items: center;
    padding: 4px 12px;
    border-radius: 8px;
    background: ${t?"rgba(255, 255, 255, 0.06)":"rgba(59, 91, 255, 0.08)"};
    border: 1px solid
      ${t?"rgba(255, 255, 255, 0.1)":"rgba(59, 91, 255, 0.2)"};
    color: ${t?"#E2E8F0":e.colorPrimary};
    font-size: 13px;
    font-weight: 600;
    white-space: nowrap;

    @media (max-width: 576px) {
      padding: 3px 10px;
      font-size: 12px;
    }
  `,compactRow:a`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 14px 16px;

    @media (max-width: 639px) {
      flex-direction: column;
      align-items: stretch;
      gap: 12px;
    }
  `,compactMain:a`
    display: flex;
    flex: 1;
    min-width: 0;
    flex-wrap: wrap;
    align-items: center;
    gap: 10px 14px;

    @media (max-width: 639px) {
      flex-direction: column;
      align-items: stretch;
      gap: 10px;
    }
  `,compactActions:a`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;

    @media (max-width: 639px) {
      width: 100%;

      > * {
        flex: 1 1 0;
      }
    }
  `,compactPlanTitle:a`
    display: inline-flex;
    align-items: center;
    gap: 10px;
    color: ${e.colorText};
    font-size: 16px;
    font-weight: 700;
    letter-spacing: -0.02em;
    line-height: 1.25;
    white-space: nowrap;

    &::before {
      display: inline-block;
      width: 3px;
      height: 18px;
      border-radius: 999px;
      background: linear-gradient(180deg, #60a5fa 0%, #4f6ef7 55%, #22d3ee 100%);
      box-shadow: ${t?"0 0 10px rgba(79, 110, 247, 0.55)":"none"};
      content: '';
    }
  `,compactDivider:a`
    display: none;
    width: 1px;
    height: 18px;
    background: ${t?eh.A.borderStrong:eh.v.border};

    @media (min-width: 640px) {
      display: inline-block;
    }
  `,activeBadge:a`
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 5px 12px;
    border-radius: 999px;
    background: ${t?"rgba(16, 185, 129, 0.14)":"rgba(5, 150, 105, 0.1)"};
    border: 1px solid
      ${t?"rgba(16, 185, 129, 0.3)":"rgba(5, 150, 105, 0.24)"};
    color: ${t?"#34D399":"#059669"};
    font-size: 12px;
    font-weight: 600;
    line-height: 1.1;
    white-space: nowrap;
  `,liveDot:a`
    display: inline-block;
    flex-shrink: 0;
    width: 7px;
    height: 7px;
    border-radius: 999px;
    background: ${e.colorSuccess};
    box-shadow: 0 0 0 3px
      ${t?"rgba(16, 185, 129, 0.22)":"rgba(5, 150, 105, 0.16)"};
  `,headerArrowBtn:a`
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    width: 32px !important;
    height: 32px !important;
    padding: 0 !important;
    border-radius: 10px !important;
    border: 1px solid
      ${t?eh.A.borderStrong:eh.v.border} !important;
    background: ${t?"rgba(255, 255, 255, 0.04)":"rgba(15, 23, 42, 0.03)"} !important;
    color: ${e.colorTextSecondary} !important;
    transition:
      border-color 0.18s ease,
      color 0.18s ease,
      background-color 0.18s ease,
      transform 0.18s ease;

    &:hover {
      border-color: ${e.colorPrimary} !important;
      color: ${e.colorPrimary} !important;
      background: ${t?"rgba(79, 110, 247, 0.12)":"rgba(59, 91, 255, 0.06)"} !important;
      transform: translateX(2px);
    }
  `,actionGridTwo:a`
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;

    @media (max-width: 640px) {
      grid-template-columns: minmax(0, 1fr);
    }
  `,renewActionBtn:a`
    height: 54px !important;
    border-radius: 12px !important;
    border: 1px solid
      ${t?"rgba(16, 185, 129, 0.55)":"rgba(5, 150, 105, 0.5)"} !important;
    background: ${t?"rgba(16, 185, 129, 0.08)":"rgba(5, 150, 105, 0.05)"} !important;
    color: ${t?"#34D399":"#059669"} !important;
    font-weight: 600 !important;

    &:hover {
      background: ${t?"rgba(16, 185, 129, 0.16)":"rgba(5, 150, 105, 0.12)"} !important;
      border-color: ${t?"#34D399":"#059669"} !important;
    }
  `,emptyAddBox:a`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 10px;
    padding: 28px 16px;
    border-radius: 14px;
    border: 1px dashed ${e.colorBorder};
    background: ${t?"rgba(255, 255, 255, 0.02)":"rgba(15, 23, 42, 0.015)"};
    transition:
      border-color 0.2s ease,
      background-color 0.2s ease;

    &:hover {
      border-color: ${e.colorPrimary};
      background: ${t?"rgba(79, 110, 247, 0.08)":"rgba(59, 91, 255, 0.04)"};
    }
  `}));e.s(["f",0,({compact:e=!1,compactExtra:l,footer:c})=>{let d=(0,m.R)(),{modal:v}=u.f.useApp(),$=(0,m._)(),{styles:N}=(0,eh.q)(),{styles:E}=eA(),j=(0,s.useRef)(null),[C,M]=(0,s.useState)(!1),[S,I]=(0,s.useState)(),[R,_]=(0,s.useState)(0);(0,s.useEffect)(()=>{let e=!0;return(0,eg.R)().then(({data:t})=>{e&&I(t??{})}).catch(()=>{e&&I(null)}),()=>{e=!1}},[R]);let z=!!(S?.plan_id&&S.plan_status),{remaining:A}=(0,ex.f)(S),B=z&&!!S?.can_renew&&void 0!==A&&A>0,q=z&&Number(S?.plan?.prices?.reset_traffic)>0&&void 0!==A&&A<=0;(0,s.useEffect)(()=>{M(q)},[q]);let T=[{title:d.formatMessage({id:"pages.dashboard.trafficUsageAlert",defaultMessage:"流量耗尽提醒"}),description:d.formatMessage({id:"pages.dashboard.trafficUsageAlertDesc",defaultMessage:"您的流量已耗尽，点击这里可以购买流量包，同时注意流量重置日，如重置日接近，也可等待重置日到来"}),nextButtonProps:{style:{display:"none"}},target:()=>j.current}],P=B||q,L=d.formatMessage({id:"pages.dashboard.viewSubscription",defaultMessage:"查看订阅"});return(0,t.jsxs)(h.f,{variant:"borderless",className:(0,k.q)(e?N.surfaceCard:N.heroCard,"h-full"),styles:{body:{padding:e?"14px 20px":"24px"},header:e?void 0:{borderBottom:"none",padding:"22px 24px 0",minHeight:"auto"}},title:e?void 0:(0,t.jsxs)(b.f,{align:"center",gap:8,wrap:"wrap",children:[(0,t.jsx)(ez,{level:4,className:"!m-0 whitespace-nowrap !text-[18px] !font-bold sm:!text-[20px]",children:d.formatMessage({id:"pages.dashboard.mySubscription",defaultMessage:"我的订阅"})}),S?.plan?.name&&(0,t.jsx)("span",{className:E.planBadge,children:S.plan.name})]}),extra:e?void 0:z&&(0,t.jsxs)(b.f,{align:"center",gap:8,children:[(0,t.jsxs)("span",{className:E.activeBadge,children:[(0,t.jsx)("span",{className:E.liveDot,"aria-hidden":"true"}),(0,t.jsx)("span",{children:d.formatMessage({id:"v2cfw.subscription.active",defaultMessage:"运行中"})})]}),"/dashboard"===$.pathname&&(0,t.jsx)(y.f,{title:L,children:(0,t.jsx)(g.f,{type:"text","aria-label":L,className:E.headerArrowBtn,icon:(0,t.jsx)(a.f,{className:"rtl:rotate-180","aria-hidden":"true"}),onClick:()=>m.c.push("/node")})})]}),children:[void 0===S?(0,t.jsx)(x.f,{active:!0,paragraph:{rows:e?1:2}}):null===S?(0,t.jsx)(f.f,{type:"error",showIcon:!0,title:d.formatMessage({id:"pages.dashboard.subscriptionLoadError",defaultMessage:"无法加载订阅"}),action:(0,t.jsx)(g.f,{size:"small",onClick:()=>{I(void 0),_(e=>e+1)},children:d.formatMessage({id:"v2cfw.retry",defaultMessage:"重试"})})}):S.plan_id?e?(0,t.jsxs)("div",{className:E.compactRow,children:[(0,t.jsxs)("div",{className:E.compactMain,children:[S.plan?.name&&(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)("span",{className:E.compactPlanTitle,children:S.plan.name}),(0,t.jsx)("span",{className:E.compactDivider,"aria-hidden":"true"})]}),(0,t.jsx)("div",{className:"min-w-0 flex-1",children:z?(0,t.jsx)(eb.f,{data:S,compact:!0}):(0,t.jsx)(w.f,{color:"error",variant:"filled",className:"rounded-full",children:d.formatMessage({id:"pages.dashboard.expired",defaultMessage:"已过期"})})})]}),(0,t.jsx)("div",{className:E.compactActions,children:z?(0,t.jsxs)(t.Fragment,{children:[q&&(0,t.jsx)(g.f,{icon:(0,t.jsx)(p,{}),type:"primary",size:"large",ref:j,onClick:()=>m.c.push(`/shop/${S?.plan_id}/?period=reset_price`),children:d.formatMessage({id:"pages.dashboard.resetTraffic",defaultMessage:"重置流量"})}),(0,t.jsx)(e_,{data:S,showMenuIndicator:!0}),void 0!==l?l:(0,t.jsx)(g.f,{size:"large",icon:(0,t.jsx)(o.f,{}),onClick:()=>m.c.push("/user/traffic"),children:d.formatMessage({id:"menu.v2cfwTraffic",defaultMessage:"流量记录"})})]}):(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(g.f,{type:"primary",size:"large",icon:(0,t.jsx)(n.f,{}),onClick:()=>m.c.push("/shop"),children:d.formatMessage({id:"pages.dashboard.buySubscription",defaultMessage:"购买订阅"})}),l]})})]}):(0,t.jsxs)(b.f,{vertical:!0,gap:22,justify:"space-between",className:"h-full",children:[(0,t.jsx)("div",{children:z?(0,t.jsx)(eb.f,{data:S}):(0,t.jsxs)(b.f,{align:"center",gap:10,children:[(0,t.jsx)(ez,{level:5,className:"!m-0",children:S.plan?.name}),(0,t.jsx)(w.f,{color:"error",variant:"filled",className:"rounded-full",children:d.formatMessage({id:"pages.dashboard.expired",defaultMessage:"已过期"})})]})}),z?"/dashboard"===$.pathname?(0,t.jsxs)("div",{className:P?E.actionGridTwo:void 0,children:[(0,t.jsx)(e_,{data:S,showMenuIndicator:!0,hero:!0}),B&&(0,t.jsx)(g.f,{size:"large",block:!0,icon:(0,t.jsx)(r.f,{"aria-hidden":"true"}),className:E.renewActionBtn,onClick:()=>{v.confirm({title:d.formatMessage({id:"pages.shop.renewTip",defaultMessage:"续期提示"}),content:d.formatMessage({id:"pages.dashboard.renewConfirmContent",defaultMessage:"续期不会重置当前流量，如需获得更多流量，请升级套餐或等待流量重置日。"}),okText:d.formatMessage({id:"component.modal.confirmText",defaultMessage:"确认"}),cancelText:d.formatMessage({id:"component.modal.cancelText",defaultMessage:"取消"}),onOk:()=>m.c.push(`/shop/${S?.plan_id}`)})},children:d.formatMessage({id:"pages.dashboard.renew",defaultMessage:"续期"})}),q&&(0,t.jsx)(g.f,{size:"large",block:!0,icon:(0,t.jsx)(p,{}),ref:j,className:E.renewActionBtn,onClick:()=>m.c.push(`/shop/${S?.plan_id}/?period=reset_price`),children:d.formatMessage({id:"pages.dashboard.resetTraffic",defaultMessage:"重置流量"})})]}):(0,t.jsx)(e_,{data:S,showMenuIndicator:!0}):(0,t.jsx)(g.f,{type:"primary",size:"large",icon:(0,t.jsx)(n.f,{}),onClick:()=>m.c.push("/shop"),children:d.formatMessage({id:"pages.dashboard.buySubscription",defaultMessage:"购买订阅"})})]}):(0,t.jsx)(m.L,{to:"/shop",className:"block no-underline",children:(0,t.jsxs)("div",{className:E.emptyAddBox,children:[(0,t.jsx)(i.f,{style:{fontSize:22}}),(0,t.jsx)(ez,{level:5,className:"!m-0",children:d.formatMessage({id:"pages.dashboard.addSubscription",defaultMessage:"添加订阅"})})]})}),c,(0,t.jsx)(em,{open:C,onClose:()=>M(!1),steps:T,placement:"top"})]})}],89221)}]);