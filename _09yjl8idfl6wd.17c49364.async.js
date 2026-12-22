(()=>{"use strict";(globalThis.utooChunk_ant_design_pro||(globalThis.utooChunk_ant_design_pro=[])).push(["object"==typeof document?document.currentScript:void 0,41835,a=>{var b=a.i(91788),c={icon:{tag:"svg",attrs:{viewBox:"64 64 896 896",focusable:"false"},children:[{tag:"path",attrs:{d:"M904 160H120c-4.4 0-8 3.6-8 8v64c0 4.4 3.6 8 8 8h784c4.4 0 8-3.6 8-8v-64c0-4.4-3.6-8-8-8zm0 624H120c-4.4 0-8 3.6-8 8v64c0 4.4 3.6 8 8 8h784c4.4 0 8-3.6 8-8v-64c0-4.4-3.6-8-8-8zm0-312H120c-4.4 0-8 3.6-8 8v64c0 4.4 3.6 8 8 8h784c4.4 0 8-3.6 8-8v-64c0-4.4-3.6-8-8-8z"}}]},name:"menu",theme:"outlined"},d=a.i(87027);function e(){return(e=Object.assign.bind()).apply(this,arguments)}let f=b.forwardRef((a,f)=>b.createElement(d.f,e({},a,{ref:f,icon:c})));a.s(["f",0,f],41835)},76820,45538,a=>{var b=a.i(77070),b=b,c=b.f;a.s(["f",0,c],76820);var d=a.i(47699).f;a.s(["f",0,d],45538)},8267,a=>{var b=a.i(91788),c=a.i(838),d=a.i(51304);let e=b.createContext(null),f=b.createContext({});var g=a.i(56206),h=a.i(22105);function i(){return(i=Object.assign.bind()).apply(this,arguments)}var j=a=>{let{prefixCls:c,className:e,containerRef:h,...j}=a,{panel:k}=b.useContext(f),l=(0,d.e)(k,h);return b.createElement("div",i({className:(0,g.q)(`${c}-section`,e),role:"dialog",ref:l},(0,d.h)(a,{aria:!0}),{"aria-modal":"true"},j))};function k(a){if("string"==typeof a&&""!==a.trim()){let b=Number(a.replace(/px$/i,""));if(parseFloat(a)===b&&(0,d.O)(!1,"Invalid value type of `width` or `height` which should be number type instead."),!Number.isNaN(b))return b}return a}function l(){return(l=Object.assign.bind()).apply(this,arguments)}let m=b.forwardRef((a,c)=>{let{prefixCls:f,open:i,placement:m,inline:n,push:o,forceRender:p,autoFocus:q,focusTrap:r,classNames:s,rootClassName:t,rootStyle:u,zIndex:v,className:w,id:x,style:y,motion:z,width:A,height:B,size:C,maxSize:D,children:E,mask:F,maskClosable:G,maskMotion:H,maskClassName:I,maskStyle:J,afterOpenChange:K,onClose:L,onMouseEnter:M,onMouseOver:N,onMouseLeave:O,onClick:P,onKeyDown:Q,onKeyUp:R,styles:S,drawerRender:T,resizable:U,defaultSize:V}=a,W=b.useRef(null);b.useImperativeHandle(c,()=>W.current);let X=function(a,c,e,f,g){let[h]=(0,d.j)(c&&(f??!1!==g),a);return b.default.useEffect(()=>{c&&!0===e&&a()?.focus({preventScroll:!0})},[c]),h}(()=>W.current,i,q,r,F),[Y,Z]=b.useState(!1),$=b.useContext(e),_=("boolean"==typeof o?o?{}:{distance:0}:o||{})?.distance??$?.pushDistance??180,aa=b.useMemo(()=>({pushDistance:_,push:()=>{Z(!0)},pull:()=>{Z(!1)}}),[_]);b.useEffect(()=>{i?$?.push?.():$?.pull?.()},[i]),b.useEffect(()=>()=>{$?.pull?.()},[]);let ab=b.createElement(h.U,l({key:"mask"},H,{visible:F&&i}),({className:a,style:c},d)=>b.createElement("div",{className:(0,g.q)(`${f}-mask`,a,s?.mask,I),style:{...c,...J,...S?.mask},onClick:G&&i?L:void 0,ref:d})),ac="function"==typeof z?z(m):z,[ad,ae]=b.useState(),af="left"===m||"right"===m,ag=b.useMemo(()=>{let a=af?A:B;return k(C??a??ad??V??(af?378:void 0))},[C,A,B,V,af,ad]),ah=b.useMemo(()=>{let a={};if(Y&&_)switch(m){case"top":a.transform=`translateY(${_}px)`;break;case"bottom":a.transform=`translateY(${-_}px)`;break;case"left":a.transform=`translateX(${_}px)`;break;default:a.transform=`translateX(${-_}px)`}return af?a.width=k(ag):a.height=k(ag),a},[Y,_,m,af,ag]),ai=b.useRef(null),aj=!!U,ak="object"==typeof U&&U||{},al=(0,d.f)(a=>{ae(a),ak.onResize?.(a)}),{dragElementProps:am,isDragging:an}=function(a){let{prefixCls:c,direction:e,className:f,style:h,maxSize:i,containerRef:j,currentSize:k,onResize:l,onResizeEnd:m,onResizeStart:n}=a,[o,p]=b.useState(!1),[q,r]=b.useState(0),[s,t]=b.useState(0),u="left"===e||"right"===e,v=(0,d.f)(a=>{let b;if(a.preventDefault(),a.stopPropagation(),p(!0),u?r(a.clientX):r(a.clientY),"number"==typeof k)b=k;else if(j?.current){let a=j.current.getBoundingClientRect();b=u?a.width:a.height}t(b),n?.(b)}),w=(0,d.f)(a=>{if(!o)return;let b=(u?a.clientX:a.clientY)-q;("right"===e||"bottom"===e)&&(b=-b);let c=s+b;c<0&&(c=0),i&&c>i&&(c=i),l?.(c)}),x=b.useCallback(()=>{if(o&&(p(!1),j?.current)){let a=j.current.getBoundingClientRect(),b=u?a.width:a.height;m?.(b)}},[o,j,m,u]);return b.useEffect(()=>{if(o)return document.addEventListener("mousemove",w),document.addEventListener("mouseup",x),()=>{document.removeEventListener("mousemove",w),document.removeEventListener("mouseup",x)}},[o,w,x]),{dragElementProps:{className:(0,g.q)(`${c}-dragger`,`${c}-dragger-${e}`,{[`${c}-dragger-dragging`]:o,[`${c}-dragger-horizontal`]:u,[`${c}-dragger-vertical`]:!u},f),style:h,onMouseDown:v},isDragging:o}}({prefixCls:`${f}-resizable`,direction:m,className:s?.dragger,style:S?.dragger,maxSize:D,containerRef:ai,currentSize:ag,onResize:al,onResizeStart:ak.onResizeStart,onResizeEnd:ak.onResizeEnd}),ao={onMouseEnter:M,onMouseOver:N,onMouseLeave:O,onClick:P,onKeyDown:Q,onKeyUp:R,onFocus:a=>{X(a.target)}},ap=b.createElement(h.U,l({key:"panel"},ac,{visible:i,forceRender:p,onVisibleChanged:K,removeOnLeave:!1,leavedClassName:`${f}-content-wrapper-hidden`}),({className:c,style:e},h)=>{let i=b.createElement(j,l({id:x,prefixCls:f,className:(0,g.q)(w,s?.section),style:{...y,...S?.section}},(0,d.h)(a,{aria:!0}),ao),E);return b.createElement("div",l({ref:(0,d.U)(ai,h),className:(0,g.q)(`${f}-content-wrapper`,an&&`${f}-content-wrapper-dragging`,s?.wrapper,!an&&c),style:{...e,...ah,...S?.wrapper}},(0,d.h)(a,{data:!0})),aj&&b.createElement("div",am),T?T(i):i)}),aq={...u};return v&&(aq.zIndex=v),b.createElement(e.Provider,{value:aa},b.createElement("div",{className:(0,g.q)(f,`${f}-${m}`,t,{[`${f}-open`]:i,[`${f}-inline`]:n}),style:aq,tabIndex:-1,ref:W},ab,ap))});var n=a=>{let{open:e=!1,prefixCls:g="rc-drawer",placement:h="right",autoFocus:i=!0,keyboard:j=!0,width:k,height:l,size:n,maxSize:o,mask:p=!0,maskClosable:q=!0,getContainer:r,forceRender:s,afterOpenChange:t,destroyOnHidden:u,onMouseEnter:v,onMouseOver:w,onMouseLeave:x,onClick:y,onKeyDown:z,onKeyUp:A,onClose:B,resizable:C,defaultSize:D,focusTriggerAfterClose:E,panelRef:F}=a,[G,H]=b.useState(!1),[I,J]=b.useState(!1);(0,d.v)(()=>{J(!0)},[]);let K=!!I&&e;(0,d.v)(()=>{K&&H(!0)},[K]);let L=b.useRef(null),M=b.useRef(null);(0,d.v)(()=>{K&&(M.current=document.activeElement)},[K]);let N=b.useMemo(()=>({panel:F}),[F]);if(!s&&!G&&!K&&u)return null;let O={...a,open:K,prefixCls:g,placement:h,autoFocus:i,keyboard:j,width:k,height:l,size:n,maxSize:o,defaultSize:D,mask:p,maskClosable:q,inline:!1===r,afterOpenChange:a=>{H(a),t?.(a),a||!1===E||!M.current||L.current?.contains(M.current)||M.current?.focus({preventScroll:!0})},ref:L,resizable:C,onMouseEnter:v,onMouseOver:w,onMouseLeave:x,onClick:y,onKeyDown:z,onKeyUp:A};return b.createElement(f.Provider,{value:N},b.createElement(c.f,{open:K||s||G,autoDestroy:!1,getContainer:r,autoLock:p&&(K||G),onEsc:({top:a,event:b})=>{a&&j&&(b.stopPropagation(),B?.(b))}},b.createElement(m,O)))},o=a.i(29127),p=a.i(71590),q=a.i(48012),r=a.i(977),s=a.i(34854),t=a.i(47472),u=a.i(83670),v=a.i(93175),w=a.i(24291),x=a.i(18844),y=a.i(63032),z=a.i(6422),A=a=>{let{prefixCls:c,ariaId:e,title:f,footer:h,extra:i,closable:j,loading:k,onClose:l,headerStyle:m,bodyStyle:n,footerStyle:o,children:p,classNames:q,styles:t}=a,u=(0,v.Y)("drawer"),{classNames:w,styles:A,closable:B}=u,[C,D]=(0,r.o)([w,q],[A,t],{props:{...a,closable:j??B}}),E=b.useMemo(()=>{let a=j??B;if(!1!==a)return(0,s.d)(a)&&a?.placement==="end"?"end":"start"},[j,B]),F=b.useCallback(a=>b.createElement("button",{type:"button",onClick:l,className:(0,g.q)(`${c}-close`,{[`${c}-close-${E}`]:"end"===E},C.close),style:D.close},a),[l,c,E,C.close,D.close]),[G,H,I]=(0,x.L)((0,x.s)(a),(0,x.s)(u),{closable:!0,closeIconRender:F}),J=(0,y.o)(H,{disabled:I}),K=(0,d.q)(f),L=(0,d.q)(i);return b.createElement(b.Fragment,null,K||G||L?b.createElement("div",{style:{...D.header,...m},className:(0,g.q)(`${c}-header`,C.header,{[`${c}-header-close-only`]:G&&!K&&!L})},b.createElement("div",{className:`${c}-header-title`},"start"===E&&J,K&&b.createElement("div",{className:(0,g.q)(`${c}-title`,C.title),style:D.title,id:e},f)),L&&b.createElement("div",{className:(0,g.q)(`${c}-extra`,C.extra),style:D.extra},i),"end"===E&&J):null,b.createElement("div",{className:(0,g.q)(`${c}-body`,C.body),style:{...D.body,...n}},k?b.createElement(z.f,{active:!0,title:!1,paragraph:{rows:5},className:`${c}-body-skeleton`}):p),(0,d.q)(h)?b.createElement("div",{className:(0,g.q)(`${c}-footer`,C.footer),style:{...D.footer,...o}},h):null)},B=a.i(65649),C=a.i(7441),D=a.i(52050),E=a.i(8314);let F=(a,b)=>({"&-enter, &-appear":{...a,"&-active":b},"&-leave":{...b,"&-active":a}}),G=(a,b)=>({"&-enter, &-appear, &-leave":{"&-start":{transition:"none"},"&-active":{transition:`all ${b}`}},...F({opacity:a},{opacity:1})});var H=(0,D.A)("Drawer",a=>{let b=(0,E.w)(a,{});return[(a=>{let{borderRadiusSM:b,componentCls:c,zIndexPopup:d,colorBgMask:e,colorBgElevated:f,motionDurationSlow:g,motionDurationMid:h,paddingXS:i,padding:j,paddingLG:k,fontSizeLG:l,lineHeightLG:m,lineWidth:n,lineType:o,colorSplit:p,marginXS:q,colorIcon:r,colorIconHover:s,colorBgTextHover:t,colorBgTextActive:u,colorText:v,fontWeightStrong:w,footerPaddingBlock:x,footerPaddingInline:y,draggerSize:z,calc:A}=a,D=`${c}-content-wrapper`,E=`${c}-resizable-dragger`;return{[c]:{position:"fixed",inset:0,zIndex:d,pointerEvents:"none",color:v,"&-pure":{position:"relative",background:f,display:"flex",flexDirection:"column",pointerEvents:"auto",[`&${c}-left`]:{boxShadow:a.boxShadowDrawerLeft},[`&${c}-right`]:{boxShadow:a.boxShadowDrawerRight},[`&${c}-top`]:{boxShadow:a.boxShadowDrawerUp},[`&${c}-bottom`]:{boxShadow:a.boxShadowDrawerDown}},"&-inline":{position:"absolute"},[`${c}-mask`]:{position:"absolute",inset:0,zIndex:d,background:e,pointerEvents:"auto",[`&${c}-mask-blur`]:{backdropFilter:"blur(4px)"}},[D]:{position:"absolute",zIndex:d,maxWidth:"100vw",transition:`all ${g}`,"&-hidden":{display:"none"}},[`&-left > ${D}`]:{top:0,bottom:0,left:{_skip_check_:!0,value:0},boxShadow:a.boxShadowDrawerLeft},[`&-right > ${D}`]:{top:0,right:{_skip_check_:!0,value:0},bottom:0,boxShadow:a.boxShadowDrawerRight},[`&-top > ${D}`]:{top:0,insetInline:0,boxShadow:a.boxShadowDrawerUp},[`&-bottom > ${D}`]:{bottom:0,insetInline:0,boxShadow:a.boxShadowDrawerDown},[`${c}-section`]:{display:"flex",flexDirection:"column",width:"100%",height:"100%",overflow:"auto",background:f,pointerEvents:"auto"},[`${c}-header`]:{display:"flex",flex:0,alignItems:"center",padding:`${(0,B.S)(j)} ${(0,B.S)(k)}`,fontSize:l,lineHeight:m,borderBottom:`${(0,B.S)(n)} ${o} ${p}`,"&-title":{display:"flex",flex:1,alignItems:"center",minWidth:0,minHeight:0}},[`${c}-extra`]:{flex:"none"},[`${c}-close`]:{display:"inline-flex",width:A(l).add(i).equal(),height:A(l).add(i).equal(),borderRadius:b,justifyContent:"center",alignItems:"center",color:r,fontWeight:w,fontSize:l,fontStyle:"normal",lineHeight:1,textAlign:"center",textTransform:"none",textDecoration:"none",background:"transparent",border:0,cursor:"pointer",transition:`all ${h}`,textRendering:"auto",[`&${c}-close-end`]:{marginInlineStart:q},[`&:not(${c}-close-end)`]:{marginInlineEnd:q},"&:disabled":{pointerEvents:"none"},"&:hover":{color:s,backgroundColor:t,textDecoration:"none"},"&:active":{backgroundColor:u},...(0,C.I)(a)},[`${c}-title`]:{flex:1,margin:0,fontWeight:a.fontWeightStrong,fontSize:l,lineHeight:m},[`${c}-body`]:{flex:1,minWidth:0,minHeight:0,padding:k,overflow:"auto",[`${c}-body-skeleton`]:{width:"100%",height:"100%",display:"flex",justifyContent:"center"}},[`${c}-footer`]:{flexShrink:0,padding:`${(0,B.S)(x)} ${(0,B.S)(y)}`,borderTop:`${(0,B.S)(n)} ${o} ${p}`},[E]:{position:"absolute",zIndex:1,backgroundColor:"transparent",userSelect:"none",pointerEvents:"auto","&:hover":{backgroundColor:a.colorPrimary,opacity:.2},"&-dragging":{backgroundColor:a.colorPrimary,opacity:.3}},[`${E}-left`]:{top:0,bottom:0,right:{_skip_check_:!0,value:0},width:z,cursor:"col-resize"},[`${E}-right`]:{top:0,bottom:0,left:{_skip_check_:!0,value:0},width:z,cursor:"col-resize"},[`${E}-top`]:{insetInline:0,bottom:0,height:z,cursor:"row-resize"},[`${E}-bottom`]:{insetInline:0,top:0,height:z,cursor:"row-resize"},[`${D}-dragging`]:{userSelect:"none",transition:"none",willChange:"width, height",[`${c}-content`]:{pointerEvents:"none"},[`${c}-section`]:{pointerEvents:"none"}},"&-rtl":{direction:"rtl"}}}})(b),(a=>{let{componentCls:b,motionDurationSlow:c}=a;return{[b]:{[`${b}-mask-motion`]:G(0,c),[`${b}-panel-motion`]:["left","right","top","bottom"].reduce((a,b)=>{let d;return{...a,[`&-${b}`]:[G(.7,c),F({transform:(d="100%",({left:`translateX(-${d})`,right:`translateX(${d})`,top:`translateY(-${d})`,bottom:`translateY(${d})`})[b])},{transform:"none"})]}},{})}}})(b)]},a=>({zIndexPopup:a.zIndexPopupBase,footerPaddingBlock:a.paddingXS,footerPaddingInline:a.padding,draggerSize:4})),I=a.i(94330);let J={distance:180},K={motionAppear:!0,motionEnter:!0,motionLeave:!0,motionDeadline:500},L=a=>{let{rootClassName:c,size:e,defaultSize:f=378,height:h,width:i,mask:j,push:k=J,open:l,afterOpenChange:m,onClose:x,prefixCls:y,getContainer:z,panelRef:B=null,style:C,className:D,resizable:E,"aria-labelledby":F,focusable:G,maskClosable:L,maskStyle:M,drawerStyle:N,contentWrapperStyle:O,destroyOnClose:P,destroyOnHidden:Q,...R}=a,{placement:S}=R,T=(0,d.N)(),U=(0,d.q)(R.title)?T:void 0,{getPopupContainer:V,getPrefixCls:W,direction:X,className:Y,style:Z,classNames:$,styles:_,mask:aa,focusable:ab}=(0,v.Y)("drawer"),ac=W("drawer",y),[ad,ae]=H(ac),af=void 0===z&&V?()=>V(document.body):z,ag=b.useMemo(()=>(0,s.H)(e)?e:"large"===e?736:"default"===e?378:"string"==typeof e?/^\d+(\.\d+)?$/.test(e)?Number(e):e:S&&"left"!==S&&"right"!==S?h:i,[e,S,i,h]),ah={motionName:(0,t.r)(ac,"mask-motion"),...K},ai=(0,w.N)(),aj=(0,d.U)(B,ai),[ak,al]=(0,q.j)("Drawer",R.zIndex),[am,an,ao]=(0,p.S)(j,aa,ac,L),ap=(0,I.f)({...ab,...G},!1!==af&&am),{classNames:aq,styles:ar,rootStyle:as}=R,at={...a,zIndex:ak,panelRef:B,mask:am,maskClosable:ao,defaultSize:f,push:k,focusable:ap},au=(0,r.G)(Z,"section"),av=(0,r.G)(N,"section"),aw=(0,r.G)(C,"section"),[ax,ay]=(0,r.o)([$,aq],[_,au,ar,av,aw],{props:at}),az=(0,g.q)({"no-mask":!am,[`${ac}-rtl`]:"rtl"===X},c,ad,ae,ax.root);return b.createElement(o.f,{form:!0,space:!0},b.createElement(u.f.Provider,{value:al},b.createElement(n,{prefixCls:ac,onClose:x,maskMotion:ah,motion:a=>({motionName:(0,t.r)(ac,`panel-motion-${a}`),...K}),...R,classNames:{mask:(0,g.q)(ax.mask,an.mask),section:ax.section,wrapper:ax.wrapper,dragger:ax.dragger},styles:{mask:{...ay.mask,...M},section:ay.section,wrapper:{...ay.wrapper,...O},dragger:ay.dragger},open:l,mask:am,maskClosable:ao,push:k,size:ag,defaultSize:f,rootStyle:{...ay.root,...as},className:(0,g.q)(Y,D),rootClassName:az,getContainer:af,afterOpenChange:m,panelRef:aj,zIndex:ak,...E?{resizable:E}:{},"aria-labelledby":F??U,destroyOnHidden:Q??P,focusTriggerAfterClose:ap.focusTriggerAfterClose,focusTrap:ap.trap},b.createElement(A,{prefixCls:ac,size:e,...R,ariaId:U,onClose:x}))))};L._InternalPanelDoNotUseOrYouWillBeFired=a=>{let{prefixCls:c,style:d,className:e,placement:f="right",...h}=a,{getPrefixCls:i}=b.useContext(v.V),j=i("drawer",c),[k,l]=H(j),m=(0,g.q)(j,`${j}-pure`,`${j}-${f}`,k,l,e);return b.createElement("div",{className:m,style:d},b.createElement(A,{prefixCls:j,...h}))},a.s(["f",0,L],8267)},195,a=>{var b=a.i(40833);a.s(["f",()=>b.f])},83147,a=>{var b=a.i(91788),c=a.i(16941),d=a.i(51304),e=a.i(56206),f=a.i(977),g=a.i(93175),h=a.i(90731),i=a.i(83831),j=a.i(76062),k=a.i(37132),l=a.i(44496),m=a.i(759),n=a.i(37121),o=a.i(82206),p=a.i(21567),q=(0,a.i(52050).A)("Popconfirm",a=>{let{componentCls:b,iconCls:c,antCls:d,zIndexPopup:e,colorText:f,colorWarning:g,marginXXS:h,marginXS:i,fontSize:j,fontWeightStrong:k,colorTextHeading:l}=a;return{[b]:{zIndex:e,[`&${d}-popover`]:{fontSize:j},[`${b}-message`]:{marginBottom:i,display:"flex",flexWrap:"nowrap",alignItems:"start",[`> ${b}-message-icon`]:{color:g},[`> ${b}-message-icon ${c}`]:{fontSize:j,lineHeight:1,marginInlineEnd:i},[`${b}-title`]:{fontWeight:k,color:l,"&:only-child":{fontWeight:400}},[`${b}-description`]:{marginTop:h,color:f}},[`${b}-buttons`]:{textAlign:"end",whiteSpace:"nowrap",button:{marginInlineStart:i}}}}},a=>{let{zIndexPopupBase:b}=a;return{zIndexPopup:b+60}},{resetStyle:!1});let r=a=>{let{prefixCls:f,okButtonProps:h,cancelButtonProps:i,title:p,description:q,cancelText:r,okText:s,okType:t="primary",icon:u=b.createElement(c.f,null),showCancel:v=!0,close:w,onConfirm:x,onCancel:y,onPopupClick:z,classNames:A,styles:B}=a,{getPrefixCls:C}=b.useContext(g.V),[D]=(0,n.f)("Popconfirm",o.f.Popconfirm),E=(0,k.f)(p),F=(0,k.f)(q);return b.createElement("div",{className:`${f}-inner-content`,onClick:z},b.createElement("div",{className:`${f}-message`},u&&b.createElement("span",{className:(0,e.q)(`${f}-message-icon`,A?.icon),style:B?.icon},u),b.createElement("div",{className:`${f}-message-text`},(0,d.q)(E)&&b.createElement("div",{className:(0,e.q)(`${f}-title`,A?.title),style:B?.title},E),(0,d.q)(F)&&b.createElement("div",{className:(0,e.q)(`${f}-description`,A?.content),style:B?.content},F))),b.createElement("div",{className:`${f}-buttons`},v&&b.createElement(l.f,{size:"small",...i,onClick:a=>{y?.(a),i?.onClick?.(a)}},r||D?.cancelText),b.createElement(j.f,{buttonProps:{size:"small",...(0,m.J)(t),...h},actionFn:x,close:w,prefixCls:C("btn"),quitOnNullishReturnValue:!0,emitEvent:!0},s||D?.okText)))},s=b.forwardRef((a,j)=>{let{prefixCls:k,placement:l="top",trigger:m,okType:n="primary",icon:o=b.createElement(c.f,null),children:p,overlayClassName:s,onOpenChange:t,onConfirm:u,onCancel:v,overlayStyle:w,styles:x,arrow:y,classNames:z,disabled:A=!1,mouseEnterDelay:B,mouseLeaveDelay:C,...D}=a,{getPrefixCls:E,className:F,style:G,classNames:H,styles:I,arrow:J,trigger:K,mouseEnterDelay:L,mouseLeaveDelay:M}=(0,g.Y)("popconfirm"),[N,O]=(0,d.J)(a.defaultOpen??!1,a.open),P=(0,i.f)(y,J),Q=m||K||"click",R=B??L??.1,S=C??M??.1,T=a=>{O(a),t?.(a)},U=E("popconfirm",k),V={...a,placement:l,trigger:Q,okType:n,overlayStyle:w,styles:x,classNames:z,mouseEnterDelay:R,mouseLeaveDelay:S},W=(0,f.G)(G),X=(0,f.G)(w),[Y,Z]=(0,f.o)([H,z],[I,W,x,X],{props:V}),$=(0,e.q)(U,F,s,Y.root);return q(U),b.createElement(h.f,{arrow:P,...(0,d.i)(D,["title"]),trigger:Q,placement:l,onOpenChange:a=>{A||T(a)},open:N,ref:j,mouseEnterDelay:R,mouseLeaveDelay:S,classNames:{root:$,container:Y.container,arrow:Y.arrow},styles:{root:Z.root,container:Z.container,arrow:Z.arrow},content:b.createElement(r,{okType:n,icon:o,...a,onPopupClick:void 0,prefixCls:U,close:()=>{T(!1)},onConfirm:a=>u?.(a),onCancel:a=>{T(!1),v?.(a)},classNames:Y,styles:Z}),"data-popover-inject":!0},p)});s._InternalPanelDoNotUseOrYouWillBeFired=a=>{let{prefixCls:c,placement:d,className:f,style:h,...i}=a,{getPrefixCls:j}=b.useContext(g.V),k=j("popconfirm",c);return q(k),b.createElement(p.U,{placement:d,className:(0,e.q)(k,f),style:h,content:b.createElement(r,{prefixCls:k,...i})})},a.s(["f",0,s],83147)},58219,a=>{var b=a.i(91398),c=a.i(28021),d=a.i(10435),e=a.i(41901),f=a.i(15962),g=a.i(15943),h=a.i(41835),i=a.i(39561),j=a.i(44788),k=a.i(78803),l=a.i(69930),m=a.i(88482),n=a.i(35898),o=a.i(8267),p=a.i(27830),q=a.i(56206),r=a.i(91788),s=a.i(94361),t=a.i(10558);let u=(0,p.o)(({token:a,isDarkMode:b,css:c})=>{let d=b?s.A.border:s.v.border,e=b?s.A.surface1:s.v.surface1;return{shell:c`
      display: grid;
      grid-template-columns: 224px minmax(0, 1fr);
      gap: 24px;
      align-items: start;

      @media (max-width: 991px) {
        grid-template-columns: minmax(0, 1fr);
        gap: 16px;
      }
    `,sidebar:c`
      position: sticky;
      top: 84px;
      display: flex;
      flex-direction: column;
      gap: 22px;
      padding: 4px 0;
      background: transparent;
      border: 0;

      @media (max-width: 991px) {
        display: none;
      }
    `,groupTitle:c`
      padding-inline: 14px;
      margin-block-end: 8px;
      color: ${a.colorTextTertiary};
      font-size: 12px;
      font-weight: 500;
      letter-spacing: 0.03em;
    `,groupList:c`
      display: flex;
      flex-direction: column;
      gap: 4px;
    `,navItem:c`
      position: relative;
      display: flex;
      align-items: center;
      gap: 11px;
      padding: 10px 14px;
      border-radius: 10px;
      color: ${a.colorTextSecondary};
      font-size: 14px;
      font-weight: 500;
      text-decoration: none;
      transition:
        background-color 0.16s ease,
        color 0.16s ease;

      &:hover {
        color: ${a.colorText};
        background: ${b?"rgba(255, 255, 255, 0.045)":"rgba(15, 23, 42, 0.045)"};
      }
    `,navItemActive:c`
      color: ${a.colorText} !important;
      font-weight: 600;
      background: ${b?"rgba(255, 255, 255, 0.075)":"rgba(59, 91, 255, 0.09)"} !important;
      border: 1px solid
        ${b?"rgba(255, 255, 255, 0.07)":"rgba(59, 91, 255, 0.14)"};

      &::before {
        position: absolute;
        inset-inline-start: -1px;
        inset-block: 6px;
        width: 3px;
        border-radius: 0 3px 3px 0;
        background: ${a.colorPrimary};
        content: '';
      }

      .anticon {
        color: ${b?"#E2E8F0":a.colorPrimary};
      }
    `,mobileTrigger:c`
      display: none;

      @media (max-width: 991px) {
        display: flex;
        align-items: center;
        gap: 10px;
        min-height: 54px;
        width: 100%;
        padding: 8px 12px;
        text-align: start;
        color: ${a.colorText};
        border: 1px solid ${d};
        border-radius: 12px;
        background: ${e};
        cursor: pointer;
        font: inherit;
        font-weight: 600;
      }
    `,triggerIcon:c`
      display: grid;
      flex: 0 0 32px;
      height: 32px;
      place-items: center;
      border-radius: 8px;
      color: ${a.colorPrimary};
      background: ${a.colorPrimaryBg};
      font-size: 16px;
    `,triggerMenuIcon:c`
      margin-inline-start: auto;
      color: ${a.colorTextSecondary};
      font-size: 12px;
    `,sheetNav:c`
      display: grid;
      gap: 16px;
    `,sheetGroupTitle:c`
      margin: 0 0 8px;
      color: ${a.colorTextSecondary};
      font-size: 13px;
      font-weight: 500;
    `,sheetLinks:c`
      display: grid;
      gap: 6px;
    `,sheetLink:c`
      min-height: 48px;
      gap: 8px;
      padding: 8px 10px;
      border: 1px solid transparent;
      background: ${a.colorFillQuaternary};
      overflow-wrap: anywhere;

      &::before {
        display: none;
      }
    `,selectedIcon:c`
      margin-inline-start: auto;
      font-size: 12px;
    `,content:c`
      min-width: 0;
    `}});a.s(["f",0,function({children:a}){let p=(0,n.R)(),{pathname:s}=(0,n._)(),{initialState:v}=(0,n.s)("@@initialState"),{styles:w}=u(),[x,y]=(0,r.useState)(!1),z=(0,t.f)("(max-width: 991px)"),A=p.formatMessage({id:"v2cfw.accountNav.label",defaultMessage:"个人中心导航"}),B=v?.v2cfwUser?.is_admin===!0||v?.v2cfwUser?.is_admin===1,C=[{key:"finance",title:p.formatMessage({id:"v2cfw.accountNav.finance",defaultMessage:"财务与权益"}),items:[{key:"/user/wallet",path:"/user/wallet",icon:(0,b.jsx)(d.f,{}),label:p.formatMessage({id:"menu.account.wallet",defaultMessage:"我的钱包"})},{key:"/user/order",path:"/user/order",matchPrefix:"/user/order",icon:(0,b.jsx)(j.f,{}),label:p.formatMessage({id:"menu.account.subscriptionHistory",defaultMessage:"订阅记录"})},{key:"/user/gift-card",path:"/user/gift-card",icon:(0,b.jsx)(e.f,{}),label:p.formatMessage({id:"menu.account.giftRedemption",defaultMessage:"礼品兑换"})},{key:"/user/invite",path:"/user/invite",icon:(0,b.jsx)(l.f,{}),label:p.formatMessage({id:"menu.v2cfwInvite",defaultMessage:"邀请返利"})}]},{key:"usage",title:p.formatMessage({id:"v2cfw.accountNav.usage",defaultMessage:"用量与支持"}),items:[{key:"/user/traffic",path:"/user/traffic",icon:(0,b.jsx)(g.f,{}),label:p.formatMessage({id:"menu.v2cfwTraffic",defaultMessage:"流量记录"})},{key:"/user/ticket",path:"/user/ticket",matchPrefix:"/user/ticket",icon:(0,b.jsx)(i.f,{}),label:p.formatMessage({id:"menu.account.tickets",defaultMessage:"我的工单"})}]},{key:"security",title:p.formatMessage({id:"v2cfw.accountNav.security",defaultMessage:"账户安全"}),items:[{key:m.Q,path:m.Q,icon:(0,b.jsx)(k.f,{}),label:p.formatMessage({id:"menu.v2cfwAccountSettings",defaultMessage:"账户设置"})},...B?[{key:"/admin/code",path:"/admin/code",icon:(0,b.jsx)(f.f,{}),label:p.formatMessage({id:"menu.v2cfwAdminCode",defaultMessage:"卡密管理"})}]:[]]}],D=a=>a.matchPrefix?s===a.path||s.startsWith(`${a.matchPrefix}/`):s===a.path,E=C.flatMap(a=>a.items).find(D),F=()=>y(!1);return(0,b.jsxs)("div",{className:w.shell,children:[(0,b.jsxs)("button",{type:"button","aria-haspopup":"dialog","aria-expanded":z&&x,className:w.mobileTrigger,onClick:()=>y(!0),children:[E&&(0,b.jsx)("span",{className:w.triggerIcon,"aria-hidden":"true",children:E.icon}),(0,b.jsx)("span",{children:E?.label??A}),(0,b.jsx)(h.f,{className:w.triggerMenuIcon,"aria-hidden":"true"})]}),(0,b.jsx)(o.f,{placement:"left",title:A,size:"min(82vw, 320px)",open:z&&x,onClose:F,closable:{placement:"end"},styles:{section:{borderRadius:"0 20px 20px 0",overflow:"hidden"},body:{padding:"12px 16px calc(16px + env(safe-area-inset-bottom, 0px))"}},children:(0,b.jsx)("nav",{"aria-label":A,className:w.sheetNav,children:C.map(a=>(0,b.jsxs)("div",{children:[(0,b.jsx)("h2",{className:w.sheetGroupTitle,children:a.title}),(0,b.jsx)("div",{className:w.sheetLinks,children:a.items.map(a=>{let d=a===E;return(0,b.jsxs)(n.L,{to:a.path,"aria-current":d?"page":void 0,className:(0,q.q)(w.navItem,w.sheetLink,d&&w.navItemActive),onClick:F,children:[(0,b.jsx)("span",{"aria-hidden":"true",children:a.icon}),(0,b.jsx)("span",{children:a.label}),d&&(0,b.jsx)(c.f,{className:w.selectedIcon,"aria-hidden":"true"})]},a.key)})})]},a.key))})}),(0,b.jsx)("aside",{className:w.sidebar,children:C.map(a=>(0,b.jsxs)("div",{children:[(0,b.jsx)("div",{className:w.groupTitle,children:a.title}),(0,b.jsx)("div",{className:w.groupList,children:a.items.map(a=>(0,b.jsxs)(n.L,{to:a.path,className:(0,q.q)(w.navItem,D(a)&&w.navItemActive),children:[a.icon,(0,b.jsx)("span",{children:a.label})]},a.key))})]},a.key))}),(0,b.jsx)("div",{className:w.content,children:a})]})}])},10558,a=>{var b=a.i(91788);a.s(["f",0,function(a){let c=(0,b.useCallback)(b=>{let c=window.matchMedia(a);return c.addEventListener("change",b),()=>c.removeEventListener("change",b)},[a]);return(0,b.useSyncExternalStore)(c,()=>window.matchMedia(a).matches,()=>!1)}])}]);})()