(()=>{"use strict";(globalThis.utooChunk_ant_design_pro||(globalThis.utooChunk_ant_design_pro=[])).push(["object"==typeof document?document.currentScript:void 0,41835,e=>{var t=e.i(91788),a={icon:{tag:"svg",attrs:{viewBox:"64 64 896 896",focusable:"false"},children:[{tag:"path",attrs:{d:"M904 160H120c-4.4 0-8 3.6-8 8v64c0 4.4 3.6 8 8 8h784c4.4 0 8-3.6 8-8v-64c0-4.4-3.6-8-8-8zm0 624H120c-4.4 0-8 3.6-8 8v64c0 4.4 3.6 8 8 8h784c4.4 0 8-3.6 8-8v-64c0-4.4-3.6-8-8-8zm0-312H120c-4.4 0-8 3.6-8 8v64c0 4.4 3.6 8 8 8h784c4.4 0 8-3.6 8-8v-64c0-4.4-3.6-8-8-8z"}}]},name:"menu",theme:"outlined"},r=e.i(87027);function n(){return(n=Object.assign.bind()).apply(this,arguments)}let o=t.forwardRef((e,o)=>t.createElement(r.f,n({},e,{ref:o,icon:a})));e.s(["f",0,o],41835)},76820,45538,e=>{var t=e.i(77070),t=t,a=t.f;e.s(["f",0,a],76820);var r=e.i(47699).f;e.s(["f",0,r],45538)},8267,e=>{var t=e.i(91788),a=e.i(838),r=e.i(51304);let n=t.createContext(null),o=t.createContext({});var i=e.i(56206),s=e.i(22105);function l(){return(l=Object.assign.bind()).apply(this,arguments)}var c=e=>{let{prefixCls:a,className:n,containerRef:s,...c}=e,{panel:d}=t.useContext(o),p=(0,r.e)(d,s);return t.createElement("div",l({className:(0,i.q)(`${a}-section`,n),role:"dialog",ref:p},(0,r.h)(e,{aria:!0}),{"aria-modal":"true"},c))};function d(e){if("string"==typeof e){let t=Number(e.replace(/px$/i,""));if(parseFloat(e)===t&&(0,r.O)(!1,"Invalid value type of `width` or `height` which should be number type instead."),!Number.isNaN(t))return t}return e}function p(){return(p=Object.assign.bind()).apply(this,arguments)}let m=t.forwardRef((e,a)=>{let{prefixCls:o,open:l,placement:m,inline:u,push:f,forceRender:g,autoFocus:h,focusTrap:x,classNames:b,rootClassName:v,rootStyle:y,zIndex:$,className:w,id:k,style:E,motion:N,width:C,height:S,size:I,maxSize:z,children:j,mask:M,maskClosable:q,maskMotion:D,maskClassName:P,maskStyle:R,afterOpenChange:T,onClose:L,onMouseEnter:_,onMouseOver:A,onMouseLeave:H,onClick:O,onKeyDown:W,onKeyUp:U,styles:Y,drawerRender:B,resizable:F,defaultSize:G}=e,X=t.useRef(null);t.useImperativeHandle(a,()=>X.current);let V=function(e,a,n,o,i){let[s]=(0,r.j)(a&&(o??!1!==i),e);return t.default.useEffect(()=>{a&&!0===n&&e()?.focus({preventScroll:!0})},[a]),s}(()=>X.current,l,h,x,M),[Q,J]=t.useState(!1),K=t.useContext(n),Z=("boolean"==typeof f?f?{}:{distance:0}:f||{})?.distance??K?.pushDistance??180,ee=t.useMemo(()=>({pushDistance:Z,push:()=>{J(!0)},pull:()=>{J(!1)}}),[Z]);t.useEffect(()=>{l?K?.push?.():K?.pull?.()},[l]),t.useEffect(()=>()=>{K?.pull?.()},[]);let et=t.createElement(s.U,p({key:"mask"},D,{visible:M&&l}),({className:e,style:a},r)=>t.createElement("div",{className:(0,i.q)(`${o}-mask`,e,b?.mask,P),style:{...a,...R,...Y?.mask},onClick:q&&l?L:void 0,ref:r})),ea="function"==typeof N?N(m):N,[er,en]=t.useState(),eo="left"===m||"right"===m,ei=t.useMemo(()=>{let e=eo?C:S;return d(I??e??er??G??(eo?378:void 0))},[I,C,S,G,eo,er]),es=t.useMemo(()=>{let e={};if(Q&&Z)switch(m){case"top":e.transform=`translateY(${Z}px)`;break;case"bottom":e.transform=`translateY(${-Z}px)`;break;case"left":e.transform=`translateX(${Z}px)`;break;default:e.transform=`translateX(${-Z}px)`}return eo?e.width=d(ei):e.height=d(ei),e},[Q,Z,m,eo,ei]),el=t.useRef(null),ec=!!F,ed="object"==typeof F&&F||{},ep=(0,r.f)(e=>{en(e),ed.onResize?.(e)}),{dragElementProps:em,isDragging:eu}=function(e){let{prefixCls:a,direction:n,className:o,style:s,maxSize:l,containerRef:c,currentSize:d,onResize:p,onResizeEnd:m,onResizeStart:u}=e,[f,g]=t.useState(!1),[h,x]=t.useState(0),[b,v]=t.useState(0),y="left"===n||"right"===n,$=(0,r.f)(e=>{let t;if(e.preventDefault(),e.stopPropagation(),g(!0),y?x(e.clientX):x(e.clientY),"number"==typeof d)t=d;else if(c?.current){let e=c.current.getBoundingClientRect();t=y?e.width:e.height}v(t),u?.(t)}),w=(0,r.f)(e=>{if(!f)return;let t=(y?e.clientX:e.clientY)-h;("right"===n||"bottom"===n)&&(t=-t);let a=b+t;a<0&&(a=0),l&&a>l&&(a=l),p?.(a)}),k=t.useCallback(()=>{if(f&&(g(!1),c?.current)){let e=c.current.getBoundingClientRect(),t=y?e.width:e.height;m?.(t)}},[f,c,m,y]);return t.useEffect(()=>{if(f)return document.addEventListener("mousemove",w),document.addEventListener("mouseup",k),()=>{document.removeEventListener("mousemove",w),document.removeEventListener("mouseup",k)}},[f,w,k]),{dragElementProps:{className:(0,i.q)(`${a}-dragger`,`${a}-dragger-${n}`,{[`${a}-dragger-dragging`]:f,[`${a}-dragger-horizontal`]:y,[`${a}-dragger-vertical`]:!y},o),style:s,onMouseDown:$},isDragging:f}}({prefixCls:`${o}-resizable`,direction:m,className:b?.dragger,style:Y?.dragger,maxSize:z,containerRef:el,currentSize:ei,onResize:ep,onResizeStart:ed.onResizeStart,onResizeEnd:ed.onResizeEnd}),ef={onMouseEnter:_,onMouseOver:A,onMouseLeave:H,onClick:O,onKeyDown:W,onKeyUp:U,onFocus:e=>{V(e.target)}},eg=t.createElement(s.U,p({key:"panel"},ea,{visible:l,forceRender:g,onVisibleChanged:T,removeOnLeave:!1,leavedClassName:`${o}-content-wrapper-hidden`}),({className:a,style:n},s)=>{let l=t.createElement(c,p({id:k,prefixCls:o,className:(0,i.q)(w,b?.section),style:{...E,...Y?.section}},(0,r.h)(e,{aria:!0}),ef),j);return t.createElement("div",p({ref:(0,r.U)(el,s),className:(0,i.q)(`${o}-content-wrapper`,eu&&`${o}-content-wrapper-dragging`,b?.wrapper,!eu&&a),style:{...n,...es,...Y?.wrapper}},(0,r.h)(e,{data:!0})),ec&&t.createElement("div",em),B?B(l):l)}),eh={...y};return $&&(eh.zIndex=$),t.createElement(n.Provider,{value:ee},t.createElement("div",{className:(0,i.q)(o,`${o}-${m}`,v,{[`${o}-open`]:l,[`${o}-inline`]:u}),style:eh,tabIndex:-1,ref:X},et,eg))});var u=e=>{let{open:n=!1,prefixCls:i="rc-drawer",placement:s="right",autoFocus:l=!0,keyboard:c=!0,width:d,height:p,size:u,maxSize:f,mask:g=!0,maskClosable:h=!0,getContainer:x,forceRender:b,afterOpenChange:v,destroyOnHidden:y,onMouseEnter:$,onMouseOver:w,onMouseLeave:k,onClick:E,onKeyDown:N,onKeyUp:C,onClose:S,resizable:I,defaultSize:z,focusTriggerAfterClose:j,panelRef:M}=e,[q,D]=t.useState(!1),[P,R]=t.useState(!1);(0,r.v)(()=>{R(!0)},[]);let T=!!P&&n,L=t.useRef(null),_=t.useRef(null);(0,r.v)(()=>{T&&(_.current=document.activeElement)},[T]);let A=t.useMemo(()=>({panel:M}),[M]);if(!b&&!q&&!T&&y)return null;let H={...e,open:T,prefixCls:i,placement:s,autoFocus:l,keyboard:c,width:d,height:p,size:u,maxSize:f,defaultSize:z,mask:g,maskClosable:h,inline:!1===x,afterOpenChange:e=>{D(e),v?.(e),e||!1===j||!_.current||L.current?.contains(_.current)||_.current?.focus({preventScroll:!0})},ref:L,resizable:I,onMouseEnter:$,onMouseOver:w,onMouseLeave:k,onClick:E,onKeyDown:N,onKeyUp:C};return t.createElement(o.Provider,{value:A},t.createElement(a.f,{open:T||b||q,autoDestroy:!1,getContainer:x,autoLock:g&&(T||q),onEsc:({top:e,event:t})=>{e&&c&&(t.stopPropagation(),S?.(t))}},t.createElement(m,H)))},f=e.i(29127),g=e.i(71590),h=e.i(48012),x=e.i(977),b=e.i(34854),v=e.i(47472),y=e.i(83670),$=e.i(93175),w=e.i(24291),k=e.i(18844),E=e.i(63032),N=e.i(6422),C=e=>{let{prefixCls:a,ariaId:n,title:o,footer:s,extra:l,closable:c,loading:d,onClose:p,headerStyle:m,bodyStyle:u,footerStyle:f,children:g,classNames:h,styles:v}=e,y=(0,$.Y)("drawer"),{classNames:w,styles:C,closable:S}=y,[I,z]=(0,x.o)([w,h],[C,v],{props:{...e,closable:c??S}}),j=t.useMemo(()=>{let e=c??S;if(!1!==e)return(0,b.d)(e)&&e?.placement==="end"?"end":"start"},[c,S]),M=t.useCallback(e=>t.createElement("button",{type:"button",onClick:p,className:(0,i.q)(`${a}-close`,{[`${a}-close-${j}`]:"end"===j},I.close),style:z.close},e),[p,a,j,I.close,z.close]),[q,D,P]=(0,k.L)((0,k.s)(e),(0,k.s)(y),{closable:!0,closeIconRender:M}),R=(0,E.o)(D,{disabled:P}),T=(0,r.q)(o),L=(0,r.q)(l);return t.createElement(t.Fragment,null,T||q||L?t.createElement("div",{style:{...z.header,...m},className:(0,i.q)(`${a}-header`,I.header,{[`${a}-header-close-only`]:q&&!T&&!L})},t.createElement("div",{className:`${a}-header-title`},"start"===j&&R,T&&t.createElement("div",{className:(0,i.q)(`${a}-title`,I.title),style:z.title,id:n},o)),L&&t.createElement("div",{className:(0,i.q)(`${a}-extra`,I.extra),style:z.extra},l),"end"===j&&R):null,t.createElement("div",{className:(0,i.q)(`${a}-body`,I.body),style:{...z.body,...u}},d?t.createElement(N.f,{active:!0,title:!1,paragraph:{rows:5},className:`${a}-body-skeleton`}):g),(0,r.q)(s)?t.createElement("div",{className:(0,i.q)(`${a}-footer`,I.footer),style:{...z.footer,...f}},s):null)},S=e.i(65649),I=e.i(7441),z=e.i(52050),j=e.i(8314);let M=(e,t)=>({"&-enter, &-appear":{...e,"&-active":t},"&-leave":{...t,"&-active":e}}),q=(e,t)=>({"&-enter, &-appear, &-leave":{"&-start":{transition:"none"},"&-active":{transition:`all ${t}`}},...M({opacity:e},{opacity:1})});var D=(0,z.A)("Drawer",e=>{let t=(0,j.w)(e,{});return[(e=>{let{borderRadiusSM:t,componentCls:a,zIndexPopup:r,colorBgMask:n,colorBgElevated:o,motionDurationSlow:i,motionDurationMid:s,paddingXS:l,padding:c,paddingLG:d,fontSizeLG:p,lineHeightLG:m,lineWidth:u,lineType:f,colorSplit:g,marginXS:h,colorIcon:x,colorIconHover:b,colorBgTextHover:v,colorBgTextActive:y,colorText:$,fontWeightStrong:w,footerPaddingBlock:k,footerPaddingInline:E,draggerSize:N,calc:C}=e,z=`${a}-content-wrapper`,j=`${a}-resizable-dragger`;return{[a]:{position:"fixed",inset:0,zIndex:r,pointerEvents:"none",color:$,"&-pure":{position:"relative",background:o,display:"flex",flexDirection:"column",pointerEvents:"auto",[`&${a}-left`]:{boxShadow:e.boxShadowDrawerLeft},[`&${a}-right`]:{boxShadow:e.boxShadowDrawerRight},[`&${a}-top`]:{boxShadow:e.boxShadowDrawerUp},[`&${a}-bottom`]:{boxShadow:e.boxShadowDrawerDown}},"&-inline":{position:"absolute"},[`${a}-mask`]:{position:"absolute",inset:0,zIndex:r,background:n,pointerEvents:"auto",[`&${a}-mask-blur`]:{backdropFilter:"blur(4px)"}},[z]:{position:"absolute",zIndex:r,maxWidth:"100vw",transition:`all ${i}`,"&-hidden":{display:"none"}},[`&-left > ${z}`]:{top:0,bottom:0,left:{_skip_check_:!0,value:0},boxShadow:e.boxShadowDrawerLeft},[`&-right > ${z}`]:{top:0,right:{_skip_check_:!0,value:0},bottom:0,boxShadow:e.boxShadowDrawerRight},[`&-top > ${z}`]:{top:0,insetInline:0,boxShadow:e.boxShadowDrawerUp},[`&-bottom > ${z}`]:{bottom:0,insetInline:0,boxShadow:e.boxShadowDrawerDown},[`${a}-section`]:{display:"flex",flexDirection:"column",width:"100%",height:"100%",overflow:"auto",background:o,pointerEvents:"auto"},[`${a}-header`]:{display:"flex",flex:0,alignItems:"center",padding:`${(0,S.S)(c)} ${(0,S.S)(d)}`,fontSize:p,lineHeight:m,borderBottom:`${(0,S.S)(u)} ${f} ${g}`,"&-title":{display:"flex",flex:1,alignItems:"center",minWidth:0,minHeight:0}},[`${a}-extra`]:{flex:"none"},[`${a}-close`]:{display:"inline-flex",width:C(p).add(l).equal(),height:C(p).add(l).equal(),borderRadius:t,justifyContent:"center",alignItems:"center",color:x,fontWeight:w,fontSize:p,fontStyle:"normal",lineHeight:1,textAlign:"center",textTransform:"none",textDecoration:"none",background:"transparent",border:0,cursor:"pointer",transition:`all ${s}`,textRendering:"auto",[`&${a}-close-end`]:{marginInlineStart:h},[`&:not(${a}-close-end)`]:{marginInlineEnd:h},"&:disabled":{pointerEvents:"none"},"&:hover":{color:b,backgroundColor:v,textDecoration:"none"},"&:active":{backgroundColor:y},...(0,I.I)(e)},[`${a}-title`]:{flex:1,margin:0,fontWeight:e.fontWeightStrong,fontSize:p,lineHeight:m},[`${a}-body`]:{flex:1,minWidth:0,minHeight:0,padding:d,overflow:"auto",[`${a}-body-skeleton`]:{width:"100%",height:"100%",display:"flex",justifyContent:"center"}},[`${a}-footer`]:{flexShrink:0,padding:`${(0,S.S)(k)} ${(0,S.S)(E)}`,borderTop:`${(0,S.S)(u)} ${f} ${g}`},[j]:{position:"absolute",zIndex:1,backgroundColor:"transparent",userSelect:"none",pointerEvents:"auto","&:hover":{backgroundColor:e.colorPrimary,opacity:.2},"&-dragging":{backgroundColor:e.colorPrimary,opacity:.3}},[`${j}-left`]:{top:0,bottom:0,right:{_skip_check_:!0,value:0},width:N,cursor:"col-resize"},[`${j}-right`]:{top:0,bottom:0,left:{_skip_check_:!0,value:0},width:N,cursor:"col-resize"},[`${j}-top`]:{insetInline:0,bottom:0,height:N,cursor:"row-resize"},[`${j}-bottom`]:{insetInline:0,top:0,height:N,cursor:"row-resize"},[`${z}-dragging`]:{userSelect:"none",transition:"none",willChange:"width, height",[`${a}-content`]:{pointerEvents:"none"},[`${a}-section`]:{pointerEvents:"none"}},"&-rtl":{direction:"rtl"}}}})(t),(e=>{let{componentCls:t,motionDurationSlow:a}=e;return{[t]:{[`${t}-mask-motion`]:q(0,a),[`${t}-panel-motion`]:["left","right","top","bottom"].reduce((e,t)=>{let r;return{...e,[`&-${t}`]:[q(.7,a),M({transform:(r="100%",({left:`translateX(-${r})`,right:`translateX(${r})`,top:`translateY(-${r})`,bottom:`translateY(${r})`})[t])},{transform:"none"})]}},{})}}})(t)]},e=>({zIndexPopup:e.zIndexPopupBase,footerPaddingBlock:e.paddingXS,footerPaddingInline:e.padding,draggerSize:4})),P=e.i(94330);let R={distance:180},T={motionAppear:!0,motionEnter:!0,motionLeave:!0,motionDeadline:500},L=e=>{let{rootClassName:a,size:n,defaultSize:o=378,height:s,width:l,mask:c,push:d=R,open:p,afterOpenChange:m,onClose:k,prefixCls:E,getContainer:N,panelRef:S=null,style:I,className:z,resizable:j,"aria-labelledby":M,focusable:q,maskClosable:L,maskStyle:_,drawerStyle:A,contentWrapperStyle:H,destroyOnClose:O,destroyOnHidden:W,...U}=e,{placement:Y}=U,B=(0,r.N)(),F=(0,r.q)(U.title)?B:void 0,{getPopupContainer:G,getPrefixCls:X,direction:V,className:Q,style:J,classNames:K,styles:Z,mask:ee,focusable:et}=(0,$.Y)("drawer"),ea=X("drawer",E),[er,en]=D(ea),eo=void 0===N&&G?()=>G(document.body):N,ei=t.useMemo(()=>(0,b.H)(n)?n:"large"===n?736:"default"===n?378:"string"==typeof n?/^\d+(\.\d+)?$/.test(n)?Number(n):n:Y&&"left"!==Y&&"right"!==Y?s:l,[n,Y,l,s]),es={motionName:(0,v.r)(ea,"mask-motion"),...T},el=(0,w.N)(),ec=(0,r.U)(S,el),[ed,ep]=(0,h.j)("Drawer",U.zIndex),[em,eu,ef]=(0,g.S)(c,ee,ea,L),eg=(0,P.f)({...et,...q},!1!==eo&&em),{classNames:eh,styles:ex,rootStyle:eb}=U,ev={...e,zIndex:ed,panelRef:S,mask:em,maskClosable:ef,defaultSize:o,push:d,focusable:eg},ey=(0,x.G)(J,"section"),e$=(0,x.G)(A,"section"),ew=(0,x.G)(I,"section"),[ek,eE]=(0,x.o)([K,eh],[Z,ey,ex,e$,ew],{props:ev}),eN=(0,i.q)({"no-mask":!em,[`${ea}-rtl`]:"rtl"===V},a,er,en,ek.root);return t.createElement(f.f,{form:!0,space:!0},t.createElement(y.f.Provider,{value:ep},t.createElement(u,{prefixCls:ea,onClose:k,maskMotion:es,motion:e=>({motionName:(0,v.r)(ea,`panel-motion-${e}`),...T}),...U,classNames:{mask:(0,i.q)(ek.mask,eu.mask),section:ek.section,wrapper:ek.wrapper,dragger:ek.dragger},styles:{mask:{...eE.mask,..._},section:eE.section,wrapper:{...eE.wrapper,...H},dragger:eE.dragger},open:p,mask:em,maskClosable:ef,push:d,size:ei,defaultSize:o,rootStyle:{...eE.root,...eb},className:(0,i.q)(Q,z),rootClassName:eN,getContainer:eo,afterOpenChange:m,panelRef:ec,zIndex:ed,...j?{resizable:j}:{},"aria-labelledby":M??F,destroyOnHidden:W??O,focusTriggerAfterClose:eg.focusTriggerAfterClose,focusTrap:eg.trap},t.createElement(C,{prefixCls:ea,size:n,...U,ariaId:F,onClose:k}))))};L._InternalPanelDoNotUseOrYouWillBeFired=e=>{let{prefixCls:a,style:r,className:n,placement:o="right",...s}=e,{getPrefixCls:l}=t.useContext($.V),c=l("drawer",a),[d,p]=D(c),m=(0,i.q)(c,`${c}-pure`,`${c}-${o}`,d,p,n);return t.createElement("div",{className:m,style:r},t.createElement(C,{prefixCls:c,...s}))},e.s(["f",0,L],8267)},195,e=>{var t=e.i(40833);e.s(["f",()=>t.f])},83147,e=>{var t=e.i(91788),a=e.i(16941),r=e.i(51304),n=e.i(56206),o=e.i(977),i=e.i(93175),s=e.i(90731),l=e.i(83831),c=e.i(76062),d=e.i(37132),p=e.i(44496),m=e.i(759),u=e.i(37121),f=e.i(82206),g=e.i(21567),h=(0,e.i(52050).A)("Popconfirm",e=>{let{componentCls:t,iconCls:a,antCls:r,zIndexPopup:n,colorText:o,colorWarning:i,marginXXS:s,marginXS:l,fontSize:c,fontWeightStrong:d,colorTextHeading:p}=e;return{[t]:{zIndex:n,[`&${r}-popover`]:{fontSize:c},[`${t}-message`]:{marginBottom:l,display:"flex",flexWrap:"nowrap",alignItems:"start",[`> ${t}-message-icon`]:{color:i},[`> ${t}-message-icon ${a}`]:{fontSize:c,lineHeight:1,marginInlineEnd:l},[`${t}-title`]:{fontWeight:d,color:p,"&:only-child":{fontWeight:400}},[`${t}-description`]:{marginTop:s,color:o}},[`${t}-buttons`]:{textAlign:"end",whiteSpace:"nowrap",button:{marginInlineStart:l}}}}},e=>{let{zIndexPopupBase:t}=e;return{zIndexPopup:t+60}},{resetStyle:!1});let x=e=>{let{prefixCls:o,okButtonProps:s,cancelButtonProps:l,title:g,description:h,cancelText:x,okText:b,okType:v="primary",icon:y=t.createElement(a.f,null),showCancel:$=!0,close:w,onConfirm:k,onCancel:E,onPopupClick:N,classNames:C,styles:S}=e,{getPrefixCls:I}=t.useContext(i.V),[z]=(0,u.f)("Popconfirm",f.f.Popconfirm),j=(0,d.f)(g),M=(0,d.f)(h);return t.createElement("div",{className:`${o}-inner-content`,onClick:N},t.createElement("div",{className:`${o}-message`},y&&t.createElement("span",{className:(0,n.q)(`${o}-message-icon`,C?.icon),style:S?.icon},y),t.createElement("div",{className:`${o}-message-text`},(0,r.q)(j)&&t.createElement("div",{className:(0,n.q)(`${o}-title`,C?.title),style:S?.title},j),(0,r.q)(M)&&t.createElement("div",{className:(0,n.q)(`${o}-description`,C?.content),style:S?.content},M))),t.createElement("div",{className:`${o}-buttons`},$&&t.createElement(p.f,{size:"small",...l,onClick:e=>{E?.(e),l?.onClick?.(e)}},x||z?.cancelText),t.createElement(c.f,{buttonProps:{size:"small",...(0,m.J)(v),...s},actionFn:k,close:w,prefixCls:I("btn"),quitOnNullishReturnValue:!0,emitEvent:!0},b||z?.okText)))},b=t.forwardRef((e,c)=>{let{prefixCls:d,placement:p="top",trigger:m,okType:u="primary",icon:f=t.createElement(a.f,null),children:g,overlayClassName:b,onOpenChange:v,onConfirm:y,onCancel:$,overlayStyle:w,styles:k,arrow:E,classNames:N,disabled:C=!1,mouseEnterDelay:S,mouseLeaveDelay:I,...z}=e,{getPrefixCls:j,className:M,style:q,classNames:D,styles:P,arrow:R,trigger:T,mouseEnterDelay:L,mouseLeaveDelay:_}=(0,i.Y)("popconfirm"),[A,H]=(0,r.J)(e.defaultOpen??!1,e.open),O=(0,l.f)(E,R),W=m||T||"click",U=S??L??.1,Y=I??_??.1,B=e=>{H(e),v?.(e)},F=j("popconfirm",d),G={...e,placement:p,trigger:W,okType:u,overlayStyle:w,styles:k,classNames:N,mouseEnterDelay:U,mouseLeaveDelay:Y},X=(0,o.G)(q),V=(0,o.G)(w),[Q,J]=(0,o.o)([D,N],[P,X,k,V],{props:G}),K=(0,n.q)(F,M,b,Q.root);return h(F),t.createElement(s.f,{arrow:O,...(0,r.i)(z,["title"]),trigger:W,placement:p,onOpenChange:e=>{C||B(e)},open:A,ref:c,mouseEnterDelay:U,mouseLeaveDelay:Y,classNames:{root:K,container:Q.container,arrow:Q.arrow},styles:{root:J.root,container:J.container,arrow:J.arrow},content:t.createElement(x,{okType:u,icon:f,...e,onPopupClick:void 0,prefixCls:F,close:()=>{B(!1)},onConfirm:e=>y?.(e),onCancel:e=>{B(!1),$?.(e)},classNames:Q,styles:J}),"data-popover-inject":!0},g)});b._InternalPanelDoNotUseOrYouWillBeFired=e=>{let{prefixCls:a,placement:r,className:o,style:s,...l}=e,{getPrefixCls:c}=t.useContext(i.V),d=c("popconfirm",a);return h(d),t.createElement(g.U,{placement:r,className:(0,n.q)(d,o),style:s,content:t.createElement(x,{prefixCls:d,...l})})},e.s(["f",0,b],83147)},58219,e=>{var t=e.i(91398),a=e.i(28021),r=e.i(10435),n=e.i(41901),o=e.i(15962),i=e.i(15943),s=e.i(41835),l=e.i(39561),c=e.i(44788),d=e.i(78803),p=e.i(69930),m=e.i(88482),u=e.i(35898),f=e.i(8267),g=e.i(27830),h=e.i(56206),x=e.i(91788),b=e.i(94361),v=e.i(10558);let y=(0,g.o)(({token:e,isDarkMode:t,css:a})=>{let r=t?b.A.border:b.v.border,n=t?b.A.surface1:b.v.surface1;return{shell:a`
      display: grid;
      grid-template-columns: 224px minmax(0, 1fr);
      gap: 24px;
      align-items: start;

      @media (max-width: 991px) {
        grid-template-columns: minmax(0, 1fr);
        gap: 16px;
      }
    `,sidebar:a`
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
    `,groupTitle:a`
      padding-inline: 14px;
      margin-block-end: 8px;
      color: ${e.colorTextTertiary};
      font-size: 12px;
      font-weight: 500;
      letter-spacing: 0.03em;
    `,groupList:a`
      display: flex;
      flex-direction: column;
      gap: 4px;
    `,navItem:a`
      position: relative;
      display: flex;
      align-items: center;
      gap: 11px;
      padding: 10px 14px;
      border-radius: 10px;
      color: ${e.colorTextSecondary};
      font-size: 14px;
      font-weight: 500;
      text-decoration: none;
      transition:
        background-color 0.16s ease,
        color 0.16s ease;

      &:hover {
        color: ${e.colorText};
        background: ${t?"rgba(255, 255, 255, 0.045)":"rgba(15, 23, 42, 0.045)"};
      }
    `,navItemActive:a`
      color: ${e.colorText} !important;
      font-weight: 600;
      background: ${t?"rgba(255, 255, 255, 0.075)":"rgba(59, 91, 255, 0.09)"} !important;
      border: 1px solid
        ${t?"rgba(255, 255, 255, 0.07)":"rgba(59, 91, 255, 0.14)"};

      &::before {
        position: absolute;
        inset-inline-start: -1px;
        inset-block: 6px;
        width: 3px;
        border-radius: 0 3px 3px 0;
        background: ${e.colorPrimary};
        content: '';
      }

      .anticon {
        color: ${t?"#E2E8F0":e.colorPrimary};
      }
    `,mobileTrigger:a`
      display: none;

      @media (max-width: 991px) {
        display: flex;
        align-items: center;
        gap: 10px;
        min-height: 54px;
        width: 100%;
        padding: 8px 12px;
        text-align: start;
        color: ${e.colorText};
        border: 1px solid ${r};
        border-radius: 12px;
        background: ${n};
        cursor: pointer;
        font: inherit;
        font-weight: 600;
      }
    `,triggerIcon:a`
      display: grid;
      flex: 0 0 32px;
      height: 32px;
      place-items: center;
      border-radius: 8px;
      color: ${e.colorPrimary};
      background: ${e.colorPrimaryBg};
      font-size: 16px;
    `,triggerMenuIcon:a`
      margin-inline-start: auto;
      color: ${e.colorTextSecondary};
      font-size: 12px;
    `,sheetNav:a`
      display: grid;
      gap: 16px;
    `,sheetGroupTitle:a`
      margin: 0 0 8px;
      color: ${e.colorTextSecondary};
      font-size: 13px;
      font-weight: 500;
    `,sheetLinks:a`
      display: grid;
      gap: 6px;
    `,sheetLink:a`
      min-height: 48px;
      gap: 8px;
      padding: 8px 10px;
      border: 1px solid transparent;
      background: ${e.colorFillQuaternary};
      overflow-wrap: anywhere;

      &::before {
        display: none;
      }
    `,selectedIcon:a`
      margin-inline-start: auto;
      font-size: 12px;
    `,content:a`
      min-width: 0;
    `}});e.s(["f",0,function({children:e}){let g=(0,u.R)(),{pathname:b}=(0,u._)(),{initialState:$}=(0,u.s)("@@initialState"),{styles:w}=y(),[k,E]=(0,x.useState)(!1),N=(0,v.f)("(max-width: 991px)"),C=g.formatMessage({id:"v2cfw.accountNav.label",defaultMessage:"个人中心导航"}),S=$?.v2cfwUser?.is_admin===!0||$?.v2cfwUser?.is_admin===1,I=[{key:"finance",title:g.formatMessage({id:"v2cfw.accountNav.finance",defaultMessage:"财务与权益"}),items:[{key:"/user/wallet",path:"/user/wallet",icon:(0,t.jsx)(r.f,{}),label:g.formatMessage({id:"menu.account.wallet",defaultMessage:"我的钱包"})},{key:"/user/order",path:"/user/order",matchPrefix:"/user/order",icon:(0,t.jsx)(c.f,{}),label:g.formatMessage({id:"menu.account.subscriptionHistory",defaultMessage:"订阅记录"})},{key:"/user/gift-card",path:"/user/gift-card",icon:(0,t.jsx)(n.f,{}),label:g.formatMessage({id:"menu.account.giftRedemption",defaultMessage:"礼品兑换"})},{key:"/user/invite",path:"/user/invite",icon:(0,t.jsx)(p.f,{}),label:g.formatMessage({id:"menu.v2cfwInvite",defaultMessage:"邀请返利"})}]},{key:"usage",title:g.formatMessage({id:"v2cfw.accountNav.usage",defaultMessage:"用量与支持"}),items:[{key:"/user/traffic",path:"/user/traffic",icon:(0,t.jsx)(i.f,{}),label:g.formatMessage({id:"menu.v2cfwTraffic",defaultMessage:"流量记录"})},{key:"/user/ticket",path:"/user/ticket",matchPrefix:"/user/ticket",icon:(0,t.jsx)(l.f,{}),label:g.formatMessage({id:"menu.account.tickets",defaultMessage:"我的工单"})}]},{key:"security",title:g.formatMessage({id:"v2cfw.accountNav.security",defaultMessage:"账户安全"}),items:[{key:m.Q,path:m.Q,icon:(0,t.jsx)(d.f,{}),label:g.formatMessage({id:"menu.v2cfwAccountSettings",defaultMessage:"账户设置"})},...S?[{key:"/admin/code",path:"/admin/code",icon:(0,t.jsx)(o.f,{}),label:g.formatMessage({id:"menu.v2cfwAdminCode",defaultMessage:"卡密管理"})}]:[]]}],z=e=>e.matchPrefix?b===e.path||b.startsWith(`${e.matchPrefix}/`):b===e.path,j=I.flatMap(e=>e.items).find(z),M=()=>E(!1);return(0,t.jsxs)("div",{className:w.shell,children:[(0,t.jsxs)("button",{type:"button","aria-haspopup":"dialog","aria-expanded":N&&k,className:w.mobileTrigger,onClick:()=>E(!0),children:[j&&(0,t.jsx)("span",{className:w.triggerIcon,"aria-hidden":"true",children:j.icon}),(0,t.jsx)("span",{children:j?.label??C}),(0,t.jsx)(s.f,{className:w.triggerMenuIcon,"aria-hidden":"true"})]}),(0,t.jsx)(f.f,{placement:"left",title:C,size:"min(82vw, 320px)",open:N&&k,onClose:M,closable:{placement:"end"},styles:{section:{borderRadius:"0 20px 20px 0",overflow:"hidden"},body:{padding:"12px 16px calc(16px + env(safe-area-inset-bottom, 0px))"}},children:(0,t.jsx)("nav",{"aria-label":C,className:w.sheetNav,children:I.map(e=>(0,t.jsxs)("div",{children:[(0,t.jsx)("h2",{className:w.sheetGroupTitle,children:e.title}),(0,t.jsx)("div",{className:w.sheetLinks,children:e.items.map(e=>{let r=e===j;return(0,t.jsxs)(u.L,{to:e.path,"aria-current":r?"page":void 0,className:(0,h.q)(w.navItem,w.sheetLink,r&&w.navItemActive),onClick:M,children:[(0,t.jsx)("span",{"aria-hidden":"true",children:e.icon}),(0,t.jsx)("span",{children:e.label}),r&&(0,t.jsx)(a.f,{className:w.selectedIcon,"aria-hidden":"true"})]},e.key)})})]},e.key))})}),(0,t.jsx)("aside",{className:w.sidebar,children:I.map(e=>(0,t.jsxs)("div",{children:[(0,t.jsx)("div",{className:w.groupTitle,children:e.title}),(0,t.jsx)("div",{className:w.groupList,children:e.items.map(e=>(0,t.jsxs)(u.L,{to:e.path,className:(0,h.q)(w.navItem,z(e)&&w.navItemActive),children:[e.icon,(0,t.jsx)("span",{children:e.label})]},e.key))})]},e.key))}),(0,t.jsx)("div",{className:w.content,children:e})]})}])},10558,e=>{var t=e.i(91788);e.s(["f",0,function(e){let a=(0,t.useCallback)(t=>{let a=window.matchMedia(e);return a.addEventListener("change",t),()=>a.removeEventListener("change",t)},[e]);return(0,t.useSyncExternalStore)(a,()=>window.matchMedia(e).matches,()=>!1)}])}])})();