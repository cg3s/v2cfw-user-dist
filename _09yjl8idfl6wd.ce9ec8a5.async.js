(()=>{"use strict";(globalThis.utooChunk_ant_design_pro||(globalThis.utooChunk_ant_design_pro=[])).push(["object"==typeof document?document.currentScript:void 0,41835,e=>{var t=e.i(91788),a={icon:{tag:"svg",attrs:{viewBox:"64 64 896 896",focusable:"false"},children:[{tag:"path",attrs:{d:"M904 160H120c-4.4 0-8 3.6-8 8v64c0 4.4 3.6 8 8 8h784c4.4 0 8-3.6 8-8v-64c0-4.4-3.6-8-8-8zm0 624H120c-4.4 0-8 3.6-8 8v64c0 4.4 3.6 8 8 8h784c4.4 0 8-3.6 8-8v-64c0-4.4-3.6-8-8-8zm0-312H120c-4.4 0-8 3.6-8 8v64c0 4.4 3.6 8 8 8h784c4.4 0 8-3.6 8-8v-64c0-4.4-3.6-8-8-8z"}}]},name:"menu",theme:"outlined"},r=e.i(87027);function n(){return(n=Object.assign.bind()).apply(this,arguments)}let i=t.forwardRef((e,i)=>t.createElement(r.f,n({},e,{ref:i,icon:a})));e.s(["f",0,i],41835)},76820,45538,e=>{var t=e.i(77070),t=t,a=t.f;e.s(["f",0,a],76820);var r=e.i(47699).f;e.s(["f",0,r],45538)},8267,e=>{var t=e.i(91788),a=e.i(838),r=e.i(51212);let n=t.createContext(null),i=t.createContext({});var o=e.i(56206),s=e.i(22105),l=e.i(24200),c=e.i(51581);function d(){return(d=Object.assign.bind()).apply(this,arguments)}var p=e=>{let{prefixCls:a,className:r,containerRef:n,...s}=e,{panel:p}=t.useContext(i),m=(0,c.Y)(p,n);return t.createElement("div",d({className:(0,o.q)(`${a}-section`,r),role:"dialog",ref:m},(0,l.f)(e,{aria:!0}),{"aria-modal":"true"},s))},m=e.i(51304),u=e.i(72694);function f(e){if("string"==typeof e){let t=Number(e.replace(/px$/i,""));if(parseFloat(e)===t&&(0,u.U)(!1,"Invalid value type of `width` or `height` which should be number type instead."),!Number.isNaN(t))return t}return e}var g=e.i(12744);function h(){return(h=Object.assign.bind()).apply(this,arguments)}let x=t.forwardRef((e,a)=>{let{prefixCls:r,open:i,placement:c,inline:d,push:u,forceRender:x,autoFocus:b,focusTrap:v,classNames:y,rootClassName:$,rootStyle:w,zIndex:k,className:E,id:N,style:C,motion:S,width:I,height:z,size:j,maxSize:M,children:q,mask:D,maskClosable:P,maskMotion:R,maskClassName:T,maskStyle:L,afterOpenChange:_,onClose:A,onMouseEnter:H,onMouseOver:U,onMouseLeave:O,onClick:W,onKeyDown:Y,onKeyUp:B,styles:F,drawerRender:G,resizable:X,defaultSize:V}=e,Q=t.useRef(null);t.useImperativeHandle(a,()=>Q.current);let J=function(e,a,r,n,i){let[o]=(0,g.h)(a&&(n??!1!==i),e);return t.default.useEffect(()=>{a&&!0===r&&e()?.focus({preventScroll:!0})},[a]),o}(()=>Q.current,i,b,v,D),[K,Z]=t.useState(!1),ee=t.useContext(n),et=("boolean"==typeof u?u?{}:{distance:0}:u||{})?.distance??ee?.pushDistance??180,ea=t.useMemo(()=>({pushDistance:et,push:()=>{Z(!0)},pull:()=>{Z(!1)}}),[et]);t.useEffect(()=>{i?ee?.push?.():ee?.pull?.()},[i]),t.useEffect(()=>()=>{ee?.pull?.()},[]);let er=t.createElement(s.U,h({key:"mask"},R,{visible:D&&i}),({className:e,style:a},n)=>t.createElement("div",{className:(0,o.q)(`${r}-mask`,e,y?.mask,T),style:{...a,...L,...F?.mask},onClick:P&&i?A:void 0,ref:n})),en="function"==typeof S?S(c):S,[ei,eo]=t.useState(),es="left"===c||"right"===c,el=t.useMemo(()=>{let e=es?I:z;return f(j??e??ei??V??(es?378:void 0))},[j,I,z,V,es,ei]),ec=t.useMemo(()=>{let e={};if(K&&et)switch(c){case"top":e.transform=`translateY(${et}px)`;break;case"bottom":e.transform=`translateY(${-et}px)`;break;case"left":e.transform=`translateX(${et}px)`;break;default:e.transform=`translateX(${-et}px)`}return es?e.width=f(el):e.height=f(el),e},[K,et,c,es,el]),ed=t.useRef(null),ep=!!X,em="object"==typeof X&&X||{},eu=(0,m.e)(e=>{eo(e),em.onResize?.(e)}),{dragElementProps:ef,isDragging:eg}=function(e){let{prefixCls:a,direction:r,className:n,style:i,maxSize:s,containerRef:l,currentSize:c,onResize:d,onResizeEnd:p,onResizeStart:u}=e,[f,g]=t.useState(!1),[h,x]=t.useState(0),[b,v]=t.useState(0),y="left"===r||"right"===r,$=(0,m.e)(e=>{let t;if(e.preventDefault(),e.stopPropagation(),g(!0),y?x(e.clientX):x(e.clientY),"number"==typeof c)t=c;else if(l?.current){let e=l.current.getBoundingClientRect();t=y?e.width:e.height}v(t),u?.(t)}),w=(0,m.e)(e=>{if(!f)return;let t=(y?e.clientX:e.clientY)-h;("right"===r||"bottom"===r)&&(t=-t);let a=b+t;a<0&&(a=0),s&&a>s&&(a=s),d?.(a)}),k=t.useCallback(()=>{if(f&&(g(!1),l?.current)){let e=l.current.getBoundingClientRect(),t=y?e.width:e.height;p?.(t)}},[f,l,p,y]);return t.useEffect(()=>{if(f)return document.addEventListener("mousemove",w),document.addEventListener("mouseup",k),()=>{document.removeEventListener("mousemove",w),document.removeEventListener("mouseup",k)}},[f,w,k]),{dragElementProps:{className:(0,o.q)(`${a}-dragger`,`${a}-dragger-${r}`,{[`${a}-dragger-dragging`]:f,[`${a}-dragger-horizontal`]:y,[`${a}-dragger-vertical`]:!y},n),style:i,onMouseDown:$},isDragging:f}}({prefixCls:`${r}-resizable`,direction:c,className:y?.dragger,style:F?.dragger,maxSize:M,containerRef:ed,currentSize:el,onResize:eu,onResizeStart:em.onResizeStart,onResizeEnd:em.onResizeEnd}),eh={onMouseEnter:H,onMouseOver:U,onMouseLeave:O,onClick:W,onKeyDown:Y,onKeyUp:B,onFocus:e=>{J(e.target)}},ex=t.createElement(s.U,h({key:"panel"},en,{visible:i,forceRender:x,onVisibleChanged:_,removeOnLeave:!1,leavedClassName:`${r}-content-wrapper-hidden`}),({className:a,style:n},i)=>{let s=t.createElement(p,h({id:N,containerRef:i,prefixCls:r,className:(0,o.q)(E,y?.section),style:{...C,...F?.section}},(0,l.f)(e,{aria:!0}),eh),q);return t.createElement("div",h({ref:ed,className:(0,o.q)(`${r}-content-wrapper`,eg&&`${r}-content-wrapper-dragging`,y?.wrapper,!eg&&a),style:{...n,...ec,...F?.wrapper}},(0,l.f)(e,{data:!0})),ep&&t.createElement("div",ef),G?G(s):s)}),eb={...w};return k&&(eb.zIndex=k),t.createElement(n.Provider,{value:ea},t.createElement("div",{className:(0,o.q)(r,`${r}-${c}`,$,{[`${r}-open`]:i,[`${r}-inline`]:d}),style:eb,tabIndex:-1,ref:Q},er,ex))});var b=e=>{let{open:n=!1,prefixCls:o="rc-drawer",placement:s="right",autoFocus:l=!0,keyboard:c=!0,width:d,height:p,size:m,maxSize:u,mask:f=!0,maskClosable:g=!0,getContainer:h,forceRender:b,afterOpenChange:v,destroyOnHidden:y,onMouseEnter:$,onMouseOver:w,onMouseLeave:k,onClick:E,onKeyDown:N,onKeyUp:C,onClose:S,resizable:I,defaultSize:z,focusTriggerAfterClose:j,panelRef:M}=e,[q,D]=t.useState(!1),[P,R]=t.useState(!1);(0,r.U)(()=>{R(!0)},[]);let T=!!P&&n,L=t.useRef(null),_=t.useRef(null);(0,r.U)(()=>{T&&(_.current=document.activeElement)},[T]);let A=t.useMemo(()=>({panel:M}),[M]);if(!b&&!q&&!T&&y)return null;let H={...e,open:T,prefixCls:o,placement:s,autoFocus:l,keyboard:c,width:d,height:p,size:m,maxSize:u,defaultSize:z,mask:f,maskClosable:g,inline:!1===h,afterOpenChange:e=>{D(e),v?.(e),e||!1===j||!_.current||L.current?.contains(_.current)||_.current?.focus({preventScroll:!0})},ref:L,resizable:I,onMouseEnter:$,onMouseOver:w,onMouseLeave:k,onClick:E,onKeyDown:N,onKeyUp:C};return t.createElement(i.Provider,{value:A},t.createElement(a.f,{open:T||b||q,autoDestroy:!1,getContainer:h,autoLock:f&&(T||q),onEsc:({top:e,event:t})=>{e&&c&&(t.stopPropagation(),S?.(t))}},t.createElement(x,H)))},v=e.i(29127),y=e.i(71590),$=e.i(48012),w=e.i(977),k=e.i(34854),E=e.i(47472),N=e.i(83670),C=e.i(93175),S=e.i(24291),I=e.i(18844),z=e.i(63032),j=e.i(6422),M=e=>{let{prefixCls:a,ariaId:r,title:n,footer:i,extra:s,closable:l,loading:c,onClose:d,headerStyle:p,bodyStyle:u,footerStyle:f,children:g,classNames:h,styles:x}=e,b=(0,C.Y)("drawer"),{classNames:v,styles:y,closable:$}=b,[E,N]=(0,w.o)([v,h],[y,x],{props:{...e,closable:l??$}}),S=t.useMemo(()=>{let e=l??$;if(!1!==e)return(0,k.d)(e)&&e?.placement==="end"?"end":"start"},[l,$]),M=t.useCallback(e=>t.createElement("button",{type:"button",onClick:d,className:(0,o.q)(`${a}-close`,{[`${a}-close-${S}`]:"end"===S},E.close),style:N.close},e),[d,a,S,E.close,N.close]),[q,D,P]=(0,I.L)((0,I.s)(e),(0,I.s)(b),{closable:!0,closeIconRender:M}),R=(0,z.o)(D,{disabled:P}),T=(0,m.q)(n),L=(0,m.q)(s);return t.createElement(t.Fragment,null,T||q||L?t.createElement("div",{style:{...N.header,...p},className:(0,o.q)(`${a}-header`,E.header,{[`${a}-header-close-only`]:q&&!T&&!L})},t.createElement("div",{className:`${a}-header-title`},"start"===S&&R,T&&t.createElement("div",{className:(0,o.q)(`${a}-title`,E.title),style:N.title,id:r},n)),L&&t.createElement("div",{className:(0,o.q)(`${a}-extra`,E.extra),style:N.extra},s),"end"===S&&R):null,t.createElement("div",{className:(0,o.q)(`${a}-body`,E.body),style:{...N.body,...u}},c?t.createElement(j.f,{active:!0,title:!1,paragraph:{rows:5},className:`${a}-body-skeleton`}):g),(0,m.q)(i)?t.createElement("div",{className:(0,o.q)(`${a}-footer`,E.footer),style:{...N.footer,...f}},i):null)},q=e.i(80646),D=e.i(7441),P=e.i(52050),R=e.i(8314);let T=(e,t)=>({"&-enter, &-appear":{...e,"&-active":t},"&-leave":{...t,"&-active":e}}),L=(e,t)=>({"&-enter, &-appear, &-leave":{"&-start":{transition:"none"},"&-active":{transition:`all ${t}`}},...T({opacity:e},{opacity:1})});var _=(0,P.A)("Drawer",e=>{let t=(0,R.w)(e,{});return[(e=>{let{borderRadiusSM:t,componentCls:a,zIndexPopup:r,colorBgMask:n,colorBgElevated:i,motionDurationSlow:o,motionDurationMid:s,paddingXS:l,padding:c,paddingLG:d,fontSizeLG:p,lineHeightLG:m,lineWidth:u,lineType:f,colorSplit:g,marginXS:h,colorIcon:x,colorIconHover:b,colorBgTextHover:v,colorBgTextActive:y,colorText:$,fontWeightStrong:w,footerPaddingBlock:k,footerPaddingInline:E,draggerSize:N,calc:C}=e,S=`${a}-content-wrapper`,I=`${a}-resizable-dragger`;return{[a]:{position:"fixed",inset:0,zIndex:r,pointerEvents:"none",color:$,"&-pure":{position:"relative",background:i,display:"flex",flexDirection:"column",pointerEvents:"auto",[`&${a}-left`]:{boxShadow:e.boxShadowDrawerLeft},[`&${a}-right`]:{boxShadow:e.boxShadowDrawerRight},[`&${a}-top`]:{boxShadow:e.boxShadowDrawerUp},[`&${a}-bottom`]:{boxShadow:e.boxShadowDrawerDown}},"&-inline":{position:"absolute"},[`${a}-mask`]:{position:"absolute",inset:0,zIndex:r,background:n,pointerEvents:"auto",[`&${a}-mask-blur`]:{backdropFilter:"blur(4px)"}},[S]:{position:"absolute",zIndex:r,maxWidth:"100vw",transition:`all ${o}`,"&-hidden":{display:"none"}},[`&-left > ${S}`]:{top:0,bottom:0,left:{_skip_check_:!0,value:0},boxShadow:e.boxShadowDrawerLeft},[`&-right > ${S}`]:{top:0,right:{_skip_check_:!0,value:0},bottom:0,boxShadow:e.boxShadowDrawerRight},[`&-top > ${S}`]:{top:0,insetInline:0,boxShadow:e.boxShadowDrawerUp},[`&-bottom > ${S}`]:{bottom:0,insetInline:0,boxShadow:e.boxShadowDrawerDown},[`${a}-section`]:{display:"flex",flexDirection:"column",width:"100%",height:"100%",overflow:"auto",background:i,pointerEvents:"auto"},[`${a}-header`]:{display:"flex",flex:0,alignItems:"center",padding:`${(0,q.S)(c)} ${(0,q.S)(d)}`,fontSize:p,lineHeight:m,borderBottom:`${(0,q.S)(u)} ${f} ${g}`,"&-title":{display:"flex",flex:1,alignItems:"center",minWidth:0,minHeight:0}},[`${a}-extra`]:{flex:"none"},[`${a}-close`]:{display:"inline-flex",width:C(p).add(l).equal(),height:C(p).add(l).equal(),borderRadius:t,justifyContent:"center",alignItems:"center",color:x,fontWeight:w,fontSize:p,fontStyle:"normal",lineHeight:1,textAlign:"center",textTransform:"none",textDecoration:"none",background:"transparent",border:0,cursor:"pointer",transition:`all ${s}`,textRendering:"auto",[`&${a}-close-end`]:{marginInlineStart:h},[`&:not(${a}-close-end)`]:{marginInlineEnd:h},"&:disabled":{pointerEvents:"none"},"&:hover":{color:b,backgroundColor:v,textDecoration:"none"},"&:active":{backgroundColor:y},...(0,D.I)(e)},[`${a}-title`]:{flex:1,margin:0,fontWeight:e.fontWeightStrong,fontSize:p,lineHeight:m},[`${a}-body`]:{flex:1,minWidth:0,minHeight:0,padding:d,overflow:"auto",[`${a}-body-skeleton`]:{width:"100%",height:"100%",display:"flex",justifyContent:"center"}},[`${a}-footer`]:{flexShrink:0,padding:`${(0,q.S)(k)} ${(0,q.S)(E)}`,borderTop:`${(0,q.S)(u)} ${f} ${g}`},[I]:{position:"absolute",zIndex:1,backgroundColor:"transparent",userSelect:"none",pointerEvents:"auto","&:hover":{backgroundColor:e.colorPrimary,opacity:.2},"&-dragging":{backgroundColor:e.colorPrimary,opacity:.3}},[`${I}-left`]:{top:0,bottom:0,right:{_skip_check_:!0,value:0},width:N,cursor:"col-resize"},[`${I}-right`]:{top:0,bottom:0,left:{_skip_check_:!0,value:0},width:N,cursor:"col-resize"},[`${I}-top`]:{insetInline:0,bottom:0,height:N,cursor:"row-resize"},[`${I}-bottom`]:{insetInline:0,top:0,height:N,cursor:"row-resize"},[`${S}-dragging`]:{userSelect:"none",transition:"none",willChange:"width, height",[`${a}-content`]:{pointerEvents:"none"},[`${a}-section`]:{pointerEvents:"none"}},"&-rtl":{direction:"rtl"}}}})(t),(e=>{let{componentCls:t,motionDurationSlow:a}=e;return{[t]:{[`${t}-mask-motion`]:L(0,a),[`${t}-panel-motion`]:["left","right","top","bottom"].reduce((e,t)=>{let r;return{...e,[`&-${t}`]:[L(.7,a),T({transform:(r="100%",({left:`translateX(-${r})`,right:`translateX(${r})`,top:`translateY(-${r})`,bottom:`translateY(${r})`})[t])},{transform:"none"})]}},{})}}})(t)]},e=>({zIndexPopup:e.zIndexPopupBase,footerPaddingBlock:e.paddingXS,footerPaddingInline:e.padding,draggerSize:4})),A=e.i(94330);let H={distance:180},U={motionAppear:!0,motionEnter:!0,motionLeave:!0,motionDeadline:500},O=e=>{let{rootClassName:a,size:r,defaultSize:n=378,height:i,width:s,mask:l,push:c=H,open:d,afterOpenChange:p,onClose:u,prefixCls:f,getContainer:g,panelRef:h=null,style:x,className:I,resizable:z,"aria-labelledby":j,focusable:q,maskClosable:D,maskStyle:P,drawerStyle:R,contentWrapperStyle:T,destroyOnClose:L,destroyOnHidden:O,...W}=e,{placement:Y}=W,B=(0,m.J)(),F=(0,m.q)(W.title)?B:void 0,{getPopupContainer:G,getPrefixCls:X,direction:V,className:Q,style:J,classNames:K,styles:Z,mask:ee,focusable:et}=(0,C.Y)("drawer"),ea=X("drawer",f),[er,en]=_(ea),ei=void 0===g&&G?()=>G(document.body):g,eo=t.useMemo(()=>(0,k.H)(r)?r:"large"===r?736:"default"===r?378:"string"==typeof r?/^\d+(\.\d+)?$/.test(r)?Number(r):r:Y&&"left"!==Y&&"right"!==Y?i:s,[r,Y,s,i]),es={motionName:(0,E.r)(ea,"mask-motion"),...U},el=(0,S.N)(),ec=(0,m.U)(h,el),[ed,ep]=(0,$.j)("Drawer",W.zIndex),[em,eu,ef]=(0,y.S)(l,ee,ea,D),eg=(0,A.f)({...et,...q},!1!==ei&&em),{classNames:eh,styles:ex,rootStyle:eb}=W,ev={...e,zIndex:ed,panelRef:h,mask:em,maskClosable:ef,defaultSize:n,push:c,focusable:eg},ey=(0,w.G)(J,"section"),e$=(0,w.G)(R,"section"),ew=(0,w.G)(x,"section"),[ek,eE]=(0,w.o)([K,eh],[Z,ey,ex,e$,ew],{props:ev}),eN=(0,o.q)({"no-mask":!em,[`${ea}-rtl`]:"rtl"===V},a,er,en,ek.root);return t.createElement(v.f,{form:!0,space:!0},t.createElement(N.f.Provider,{value:ep},t.createElement(b,{prefixCls:ea,onClose:u,maskMotion:es,motion:e=>({motionName:(0,E.r)(ea,`panel-motion-${e}`),...U}),...W,classNames:{mask:(0,o.q)(ek.mask,eu.mask),section:ek.section,wrapper:ek.wrapper,dragger:ek.dragger},styles:{mask:{...eE.mask,...P},section:eE.section,wrapper:{...eE.wrapper,...T},dragger:eE.dragger},open:d,mask:em,maskClosable:ef,push:c,size:eo,defaultSize:n,rootStyle:{...eE.root,...eb},className:(0,o.q)(Q,I),rootClassName:eN,getContainer:ei,afterOpenChange:p,panelRef:ec,zIndex:ed,...z?{resizable:z}:{},"aria-labelledby":j??F,destroyOnHidden:O??L,focusTriggerAfterClose:eg.focusTriggerAfterClose,focusTrap:eg.trap},t.createElement(M,{prefixCls:ea,size:r,...W,ariaId:F,onClose:u}))))};O._InternalPanelDoNotUseOrYouWillBeFired=e=>{let{prefixCls:a,style:r,className:n,placement:i="right",...s}=e,{getPrefixCls:l}=t.useContext(C.V),c=l("drawer",a),[d,p]=_(c),m=(0,o.q)(c,`${c}-pure`,`${c}-${i}`,d,p,n);return t.createElement("div",{className:m,style:r},t.createElement(M,{prefixCls:c,...s}))},e.s(["f",0,O],8267)},195,e=>{var t=e.i(40833);e.s(["f",()=>t.f])},83147,e=>{var t=e.i(91788),a=e.i(16941),r=e.i(51304),n=e.i(56206),i=e.i(977),o=e.i(93175),s=e.i(90731),l=e.i(83831),c=e.i(76062),d=e.i(37132),p=e.i(44496),m=e.i(759),u=e.i(37121),f=e.i(82206),g=e.i(21567),h=(0,e.i(52050).A)("Popconfirm",e=>{let{componentCls:t,iconCls:a,antCls:r,zIndexPopup:n,colorText:i,colorWarning:o,marginXXS:s,marginXS:l,fontSize:c,fontWeightStrong:d,colorTextHeading:p}=e;return{[t]:{zIndex:n,[`&${r}-popover`]:{fontSize:c},[`${t}-message`]:{marginBottom:l,display:"flex",flexWrap:"nowrap",alignItems:"start",[`> ${t}-message-icon`]:{color:o},[`> ${t}-message-icon ${a}`]:{fontSize:c,lineHeight:1,marginInlineEnd:l},[`${t}-title`]:{fontWeight:d,color:p,"&:only-child":{fontWeight:400}},[`${t}-description`]:{marginTop:s,color:i}},[`${t}-buttons`]:{textAlign:"end",whiteSpace:"nowrap",button:{marginInlineStart:l}}}}},e=>{let{zIndexPopupBase:t}=e;return{zIndexPopup:t+60}},{resetStyle:!1});let x=e=>{let{prefixCls:i,okButtonProps:s,cancelButtonProps:l,title:g,description:h,cancelText:x,okText:b,okType:v="primary",icon:y=t.createElement(a.f,null),showCancel:$=!0,close:w,onConfirm:k,onCancel:E,onPopupClick:N,classNames:C,styles:S}=e,{getPrefixCls:I}=t.useContext(o.V),[z]=(0,u.f)("Popconfirm",f.f.Popconfirm),j=(0,d.f)(g),M=(0,d.f)(h);return t.createElement("div",{className:`${i}-inner-content`,onClick:N},t.createElement("div",{className:`${i}-message`},y&&t.createElement("span",{className:(0,n.q)(`${i}-message-icon`,C?.icon),style:S?.icon},y),t.createElement("div",{className:`${i}-message-text`},(0,r.q)(j)&&t.createElement("div",{className:(0,n.q)(`${i}-title`,C?.title),style:S?.title},j),(0,r.q)(M)&&t.createElement("div",{className:(0,n.q)(`${i}-description`,C?.content),style:S?.content},M))),t.createElement("div",{className:`${i}-buttons`},$&&t.createElement(p.f,{onClick:E,size:"small",...l},x||z?.cancelText),t.createElement(c.f,{buttonProps:{size:"small",...(0,m.J)(v),...s},actionFn:k,close:w,prefixCls:I("btn"),quitOnNullishReturnValue:!0,emitEvent:!0},b||z?.okText)))},b=t.forwardRef((e,c)=>{let{prefixCls:d,placement:p="top",trigger:m,okType:u="primary",icon:f=t.createElement(a.f,null),children:g,overlayClassName:b,onOpenChange:v,overlayStyle:y,styles:$,arrow:w,classNames:k,disabled:E=!1,mouseEnterDelay:N,mouseLeaveDelay:C,...S}=e,{getPrefixCls:I,className:z,style:j,classNames:M,styles:q,arrow:D,trigger:P,mouseEnterDelay:R,mouseLeaveDelay:T}=(0,o.Y)("popconfirm"),[L,_]=(0,r.H)(e.defaultOpen??!1,e.open),A=(0,l.f)(w,D),H=m||P||"click",U=N??R??.1,O=C??T??.1,W=e=>{_(e),v?.(e)},Y=I("popconfirm",d),B={...e,placement:p,trigger:H,okType:u,overlayStyle:y,styles:$,classNames:k,mouseEnterDelay:U,mouseLeaveDelay:O},F=(0,i.G)(j),G=(0,i.G)(y),[X,V]=(0,i.o)([M,k],[q,F,$,G],{props:B}),Q=(0,n.q)(Y,z,b,X.root);return h(Y),t.createElement(s.f,{arrow:A,...(0,r.i)(S,["title"]),trigger:H,placement:p,onOpenChange:e=>{E||W(e)},open:L,ref:c,mouseEnterDelay:U,mouseLeaveDelay:O,classNames:{root:Q,container:X.container,arrow:X.arrow},styles:{root:V.root,container:V.container,arrow:V.arrow},content:t.createElement(x,{okType:u,icon:f,...e,onPopupClick:void 0,prefixCls:Y,close:()=>{W(!1)},onConfirm:t=>e.onConfirm?.call(void 0,t),onCancel:t=>{W(!1),e.onCancel?.call(void 0,t)},classNames:X,styles:V}),"data-popover-inject":!0},g)});b._InternalPanelDoNotUseOrYouWillBeFired=e=>{let{prefixCls:a,placement:r,className:i,style:s,...l}=e,{getPrefixCls:c}=t.useContext(o.V),d=c("popconfirm",a);return h(d),t.createElement(g.U,{placement:r,className:(0,n.q)(d,i),style:s,content:t.createElement(x,{prefixCls:d,...l})})},e.s(["f",0,b],83147)},58219,e=>{var t=e.i(91398),a=e.i(28021),r=e.i(10435),n=e.i(41901),i=e.i(15962),o=e.i(15943),s=e.i(41835),l=e.i(39561),c=e.i(44788),d=e.i(78803),p=e.i(69930),m=e.i(88482),u=e.i(35898),f=e.i(8267),g=e.i(27830),h=e.i(56206),x=e.i(91788),b=e.i(94361),v=e.i(10558);let y=(0,g.o)(({token:e,isDarkMode:t,css:a})=>{let r=t?b.A.border:b.v.border,n=t?b.A.surface1:b.v.surface1;return{shell:a`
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
    `}});e.s(["f",0,function({children:e}){let g=(0,u.R)(),{pathname:b}=(0,u._)(),{initialState:$}=(0,u.s)("@@initialState"),{styles:w}=y(),[k,E]=(0,x.useState)(!1),N=(0,v.f)("(max-width: 991px)"),C=g.formatMessage({id:"v2cfw.accountNav.label",defaultMessage:"个人中心导航"}),S=$?.v2cfwUser?.is_admin===!0||$?.v2cfwUser?.is_admin===1,I=[{key:"finance",title:g.formatMessage({id:"v2cfw.accountNav.finance",defaultMessage:"财务与权益"}),items:[{key:"/user/wallet",path:"/user/wallet",icon:(0,t.jsx)(r.f,{}),label:g.formatMessage({id:"menu.account.wallet",defaultMessage:"我的钱包"})},{key:"/user/order",path:"/user/order",matchPrefix:"/user/order",icon:(0,t.jsx)(c.f,{}),label:g.formatMessage({id:"menu.account.subscriptionHistory",defaultMessage:"订阅记录"})},{key:"/user/gift-card",path:"/user/gift-card",icon:(0,t.jsx)(n.f,{}),label:g.formatMessage({id:"menu.account.giftRedemption",defaultMessage:"礼品兑换"})},{key:"/user/invite",path:"/user/invite",icon:(0,t.jsx)(p.f,{}),label:g.formatMessage({id:"menu.v2cfwInvite",defaultMessage:"邀请返利"})}]},{key:"usage",title:g.formatMessage({id:"v2cfw.accountNav.usage",defaultMessage:"用量与支持"}),items:[{key:"/user/traffic",path:"/user/traffic",icon:(0,t.jsx)(o.f,{}),label:g.formatMessage({id:"menu.v2cfwTraffic",defaultMessage:"流量记录"})},{key:"/user/ticket",path:"/user/ticket",matchPrefix:"/user/ticket",icon:(0,t.jsx)(l.f,{}),label:g.formatMessage({id:"menu.account.tickets",defaultMessage:"我的工单"})}]},{key:"security",title:g.formatMessage({id:"v2cfw.accountNav.security",defaultMessage:"账户安全"}),items:[{key:m.Q,path:m.Q,icon:(0,t.jsx)(d.f,{}),label:g.formatMessage({id:"menu.v2cfwAccountSettings",defaultMessage:"账户设置"})},...S?[{key:"/admin/code",path:"/admin/code",icon:(0,t.jsx)(i.f,{}),label:g.formatMessage({id:"menu.v2cfwAdminCode",defaultMessage:"卡密管理"})}]:[]]}],z=e=>e.matchPrefix?b===e.path||b.startsWith(`${e.matchPrefix}/`):b===e.path,j=I.flatMap(e=>e.items).find(z),M=()=>E(!1);return(0,t.jsxs)("div",{className:w.shell,children:[(0,t.jsxs)("button",{type:"button","aria-haspopup":"dialog","aria-expanded":N&&k,className:w.mobileTrigger,onClick:()=>E(!0),children:[j&&(0,t.jsx)("span",{className:w.triggerIcon,"aria-hidden":"true",children:j.icon}),(0,t.jsx)("span",{children:j?.label??C}),(0,t.jsx)(s.f,{className:w.triggerMenuIcon,"aria-hidden":"true"})]}),(0,t.jsx)(f.f,{placement:"left",title:C,size:"min(82vw, 320px)",open:N&&k,onClose:M,closable:{placement:"end"},styles:{section:{borderRadius:"0 20px 20px 0",overflow:"hidden"},body:{padding:"12px 16px calc(16px + env(safe-area-inset-bottom, 0px))"}},children:(0,t.jsx)("nav",{"aria-label":C,className:w.sheetNav,children:I.map(e=>(0,t.jsxs)("div",{children:[(0,t.jsx)("h2",{className:w.sheetGroupTitle,children:e.title}),(0,t.jsx)("div",{className:w.sheetLinks,children:e.items.map(e=>{let r=e===j;return(0,t.jsxs)(u.L,{to:e.path,"aria-current":r?"page":void 0,className:(0,h.q)(w.navItem,w.sheetLink,r&&w.navItemActive),onClick:M,children:[(0,t.jsx)("span",{"aria-hidden":"true",children:e.icon}),(0,t.jsx)("span",{children:e.label}),r&&(0,t.jsx)(a.f,{className:w.selectedIcon,"aria-hidden":"true"})]},e.key)})})]},e.key))})}),(0,t.jsx)("aside",{className:w.sidebar,children:I.map(e=>(0,t.jsxs)("div",{children:[(0,t.jsx)("div",{className:w.groupTitle,children:e.title}),(0,t.jsx)("div",{className:w.groupList,children:e.items.map(e=>(0,t.jsxs)(u.L,{to:e.path,className:(0,h.q)(w.navItem,z(e)&&w.navItemActive),children:[e.icon,(0,t.jsx)("span",{children:e.label})]},e.key))})]},e.key))}),(0,t.jsx)("div",{className:w.content,children:e})]})}])},10558,e=>{var t=e.i(91788);e.s(["f",0,function(e){let a=(0,t.useCallback)(t=>{let a=window.matchMedia(e);return a.addEventListener("change",t),()=>a.removeEventListener("change",t)},[e]);return(0,t.useSyncExternalStore)(a,()=>window.matchMedia(e).matches,()=>!1)}])}])})();