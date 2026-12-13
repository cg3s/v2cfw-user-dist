(()=>{"use strict";(globalThis.utooChunk_ant_design_pro||(globalThis.utooChunk_ant_design_pro=[])).push(["object"==typeof document?document.currentScript:void 0,41835,e=>{var t=e.i(91788),a={icon:{tag:"svg",attrs:{viewBox:"64 64 896 896",focusable:"false"},children:[{tag:"path",attrs:{d:"M904 160H120c-4.4 0-8 3.6-8 8v64c0 4.4 3.6 8 8 8h784c4.4 0 8-3.6 8-8v-64c0-4.4-3.6-8-8-8zm0 624H120c-4.4 0-8 3.6-8 8v64c0 4.4 3.6 8 8 8h784c4.4 0 8-3.6 8-8v-64c0-4.4-3.6-8-8-8zm0-312H120c-4.4 0-8 3.6-8 8v64c0 4.4 3.6 8 8 8h784c4.4 0 8-3.6 8-8v-64c0-4.4-3.6-8-8-8z"}}]},name:"menu",theme:"outlined"},r=e.i(87027);function n(){return(n=Object.assign.bind()).apply(this,arguments)}let i=t.forwardRef((e,i)=>t.createElement(r.f,n({},e,{ref:i,icon:a})));e.s(["f",0,i],41835)},76820,45538,e=>{var t=e.i(77070),t=t,a=t.f;e.s(["f",0,a],76820);var r=e.i(47699).f;e.s(["f",0,r],45538)},8267,e=>{var t=e.i(91788),a=e.i(838),r=e.i(51304);let n=t.createContext(null),i=t.createContext({});var o=e.i(56206),s=e.i(22105);function l(){return(l=Object.assign.bind()).apply(this,arguments)}var c=e=>{let{prefixCls:a,className:n,containerRef:s,...c}=e,{panel:d}=t.useContext(i),p=(0,r.e)(d,s);return t.createElement("div",l({className:(0,o.q)(`${a}-section`,n),role:"dialog",ref:p},(0,r.h)(e,{aria:!0}),{"aria-modal":"true"},c))};function d(e){if("string"==typeof e){let t=Number(e.replace(/px$/i,""));if(parseFloat(e)===t&&(0,r.O)(!1,"Invalid value type of `width` or `height` which should be number type instead."),!Number.isNaN(t))return t}return e}function p(){return(p=Object.assign.bind()).apply(this,arguments)}let u=t.forwardRef((e,a)=>{let{prefixCls:i,open:l,placement:u,inline:m,push:f,forceRender:g,autoFocus:h,focusTrap:x,classNames:b,rootClassName:v,rootStyle:y,zIndex:$,className:w,id:k,style:N,motion:S,width:E,height:C,size:z,maxSize:I,children:j,mask:M,maskClosable:R,maskMotion:q,maskClassName:D,maskStyle:T,afterOpenChange:_,onClose:P,onMouseEnter:L,onMouseOver:A,onMouseLeave:H,onClick:O,onKeyDown:U,onKeyUp:Y,styles:B,drawerRender:W,resizable:F,defaultSize:X}=e,G=t.useRef(null);t.useImperativeHandle(a,()=>G.current);let Q=function(e,a,n,i,o){let[s]=(0,r.j)(a&&(i??!1!==o),e);return t.default.useEffect(()=>{a&&!0===n&&e()?.focus({preventScroll:!0})},[a]),s}(()=>G.current,l,h,x,M),[V,J]=t.useState(!1),K=t.useContext(n),Z=("boolean"==typeof f?f?{}:{distance:0}:f||{})?.distance??K?.pushDistance??180,ee=t.useMemo(()=>({pushDistance:Z,push:()=>{J(!0)},pull:()=>{J(!1)}}),[Z]);t.useEffect(()=>{l?K?.push?.():K?.pull?.()},[l]),t.useEffect(()=>()=>{K?.pull?.()},[]);let et=t.createElement(s.U,p({key:"mask"},q,{visible:M&&l}),({className:e,style:a},r)=>t.createElement("div",{className:(0,o.q)(`${i}-mask`,e,b?.mask,D),style:{...a,...T,...B?.mask},onClick:R&&l?P:void 0,ref:r})),ea="function"==typeof S?S(u):S,[er,en]=t.useState(),ei="left"===u||"right"===u,eo=t.useMemo(()=>{let e=ei?E:C;return d(z??e??er??X??(ei?378:void 0))},[z,E,C,X,ei,er]),es=t.useMemo(()=>{let e={};if(V&&Z)switch(u){case"top":e.transform=`translateY(${Z}px)`;break;case"bottom":e.transform=`translateY(${-Z}px)`;break;case"left":e.transform=`translateX(${Z}px)`;break;default:e.transform=`translateX(${-Z}px)`}return ei?e.width=d(eo):e.height=d(eo),e},[V,Z,u,ei,eo]),el=t.useRef(null),ec=!!F,ed="object"==typeof F&&F||{},ep=(0,r.f)(e=>{en(e),ed.onResize?.(e)}),{dragElementProps:eu,isDragging:em}=function(e){let{prefixCls:a,direction:n,className:i,style:s,maxSize:l,containerRef:c,currentSize:d,onResize:p,onResizeEnd:u,onResizeStart:m}=e,[f,g]=t.useState(!1),[h,x]=t.useState(0),[b,v]=t.useState(0),y="left"===n||"right"===n,$=(0,r.f)(e=>{let t;if(e.preventDefault(),e.stopPropagation(),g(!0),y?x(e.clientX):x(e.clientY),"number"==typeof d)t=d;else if(c?.current){let e=c.current.getBoundingClientRect();t=y?e.width:e.height}v(t),m?.(t)}),w=(0,r.f)(e=>{if(!f)return;let t=(y?e.clientX:e.clientY)-h;("right"===n||"bottom"===n)&&(t=-t);let a=b+t;a<0&&(a=0),l&&a>l&&(a=l),p?.(a)}),k=t.useCallback(()=>{if(f&&(g(!1),c?.current)){let e=c.current.getBoundingClientRect(),t=y?e.width:e.height;u?.(t)}},[f,c,u,y]);return t.useEffect(()=>{if(f)return document.addEventListener("mousemove",w),document.addEventListener("mouseup",k),()=>{document.removeEventListener("mousemove",w),document.removeEventListener("mouseup",k)}},[f,w,k]),{dragElementProps:{className:(0,o.q)(`${a}-dragger`,`${a}-dragger-${n}`,{[`${a}-dragger-dragging`]:f,[`${a}-dragger-horizontal`]:y,[`${a}-dragger-vertical`]:!y},i),style:s,onMouseDown:$},isDragging:f}}({prefixCls:`${i}-resizable`,direction:u,className:b?.dragger,style:B?.dragger,maxSize:I,containerRef:el,currentSize:eo,onResize:ep,onResizeStart:ed.onResizeStart,onResizeEnd:ed.onResizeEnd}),ef={onMouseEnter:L,onMouseOver:A,onMouseLeave:H,onClick:O,onKeyDown:U,onKeyUp:Y,onFocus:e=>{Q(e.target)}},eg=t.createElement(s.U,p({key:"panel"},ea,{visible:l,forceRender:g,onVisibleChanged:_,removeOnLeave:!1,leavedClassName:`${i}-content-wrapper-hidden`}),({className:a,style:n},s)=>{let l=t.createElement(c,p({id:k,prefixCls:i,className:(0,o.q)(w,b?.section),style:{...N,...B?.section}},(0,r.h)(e,{aria:!0}),ef),j);return t.createElement("div",p({ref:(0,r.U)(el,s),className:(0,o.q)(`${i}-content-wrapper`,em&&`${i}-content-wrapper-dragging`,b?.wrapper,!em&&a),style:{...n,...es,...B?.wrapper}},(0,r.h)(e,{data:!0})),ec&&t.createElement("div",eu),W?W(l):l)}),eh={...y};return $&&(eh.zIndex=$),t.createElement(n.Provider,{value:ee},t.createElement("div",{className:(0,o.q)(i,`${i}-${u}`,v,{[`${i}-open`]:l,[`${i}-inline`]:m}),style:eh,tabIndex:-1,ref:G},et,eg))});var m=e=>{let{open:n=!1,prefixCls:o="rc-drawer",placement:s="right",autoFocus:l=!0,keyboard:c=!0,width:d,height:p,size:m,maxSize:f,mask:g=!0,maskClosable:h=!0,getContainer:x,forceRender:b,afterOpenChange:v,destroyOnHidden:y,onMouseEnter:$,onMouseOver:w,onMouseLeave:k,onClick:N,onKeyDown:S,onKeyUp:E,onClose:C,resizable:z,defaultSize:I,focusTriggerAfterClose:j,panelRef:M}=e,[R,q]=t.useState(!1),[D,T]=t.useState(!1);(0,r.v)(()=>{T(!0)},[]);let _=!!D&&n,P=t.useRef(null),L=t.useRef(null);(0,r.v)(()=>{_&&(L.current=document.activeElement)},[_]);let A=t.useMemo(()=>({panel:M}),[M]);if(!b&&!R&&!_&&y)return null;let H={...e,open:_,prefixCls:o,placement:s,autoFocus:l,keyboard:c,width:d,height:p,size:m,maxSize:f,defaultSize:I,mask:g,maskClosable:h,inline:!1===x,afterOpenChange:e=>{q(e),v?.(e),e||!1===j||!L.current||P.current?.contains(L.current)||L.current?.focus({preventScroll:!0})},ref:P,resizable:z,onMouseEnter:$,onMouseOver:w,onMouseLeave:k,onClick:N,onKeyDown:S,onKeyUp:E};return t.createElement(i.Provider,{value:A},t.createElement(a.f,{open:_||b||R,autoDestroy:!1,getContainer:x,autoLock:g&&(_||R),onEsc:({top:e,event:t})=>{e&&c&&(t.stopPropagation(),C?.(t))}},t.createElement(u,H)))},f=e.i(29127),g=e.i(71590),h=e.i(48012),x=e.i(977),b=e.i(34854),v=e.i(47472),y=e.i(83670),$=e.i(93175),w=e.i(24291),k=e.i(18844),N=e.i(63032),S=e.i(6422),E=e=>{let{prefixCls:a,ariaId:n,title:i,footer:s,extra:l,closable:c,loading:d,onClose:p,headerStyle:u,bodyStyle:m,footerStyle:f,children:g,classNames:h,styles:v}=e,y=(0,$.Y)("drawer"),{classNames:w,styles:E,closable:C}=y,[z,I]=(0,x.o)([w,h],[E,v],{props:{...e,closable:c??C}}),j=t.useMemo(()=>{let e=c??C;if(!1!==e)return(0,b.d)(e)&&e?.placement==="end"?"end":"start"},[c,C]),M=t.useCallback(e=>t.createElement("button",{type:"button",onClick:p,className:(0,o.q)(`${a}-close`,{[`${a}-close-${j}`]:"end"===j},z.close),style:I.close},e),[p,a,j,z.close,I.close]),[R,q,D]=(0,k.L)((0,k.s)(e),(0,k.s)(y),{closable:!0,closeIconRender:M}),T=(0,N.o)(q,{disabled:D}),_=(0,r.q)(i),P=(0,r.q)(l);return t.createElement(t.Fragment,null,_||R||P?t.createElement("div",{style:{...I.header,...u},className:(0,o.q)(`${a}-header`,z.header,{[`${a}-header-close-only`]:R&&!_&&!P})},t.createElement("div",{className:`${a}-header-title`},"start"===j&&T,_&&t.createElement("div",{className:(0,o.q)(`${a}-title`,z.title),style:I.title,id:n},i)),P&&t.createElement("div",{className:(0,o.q)(`${a}-extra`,z.extra),style:I.extra},l),"end"===j&&T):null,t.createElement("div",{className:(0,o.q)(`${a}-body`,z.body),style:{...I.body,...m}},d?t.createElement(S.f,{active:!0,title:!1,paragraph:{rows:5},className:`${a}-body-skeleton`}):g),(0,r.q)(s)?t.createElement("div",{className:(0,o.q)(`${a}-footer`,z.footer),style:{...I.footer,...f}},s):null)},C=e.i(65649),z=e.i(7441),I=e.i(52050),j=e.i(8314);let M=(e,t)=>({"&-enter, &-appear":{...e,"&-active":t},"&-leave":{...t,"&-active":e}}),R=(e,t)=>({"&-enter, &-appear, &-leave":{"&-start":{transition:"none"},"&-active":{transition:`all ${t}`}},...M({opacity:e},{opacity:1})});var q=(0,I.A)("Drawer",e=>{let t=(0,j.w)(e,{});return[(e=>{let{borderRadiusSM:t,componentCls:a,zIndexPopup:r,colorBgMask:n,colorBgElevated:i,motionDurationSlow:o,motionDurationMid:s,paddingXS:l,padding:c,paddingLG:d,fontSizeLG:p,lineHeightLG:u,lineWidth:m,lineType:f,colorSplit:g,marginXS:h,colorIcon:x,colorIconHover:b,colorBgTextHover:v,colorBgTextActive:y,colorText:$,fontWeightStrong:w,footerPaddingBlock:k,footerPaddingInline:N,draggerSize:S,calc:E}=e,I=`${a}-content-wrapper`,j=`${a}-resizable-dragger`;return{[a]:{position:"fixed",inset:0,zIndex:r,pointerEvents:"none",color:$,"&-pure":{position:"relative",background:i,display:"flex",flexDirection:"column",pointerEvents:"auto",[`&${a}-left`]:{boxShadow:e.boxShadowDrawerLeft},[`&${a}-right`]:{boxShadow:e.boxShadowDrawerRight},[`&${a}-top`]:{boxShadow:e.boxShadowDrawerUp},[`&${a}-bottom`]:{boxShadow:e.boxShadowDrawerDown}},"&-inline":{position:"absolute"},[`${a}-mask`]:{position:"absolute",inset:0,zIndex:r,background:n,pointerEvents:"auto",[`&${a}-mask-blur`]:{backdropFilter:"blur(4px)"}},[I]:{position:"absolute",zIndex:r,maxWidth:"100vw",transition:`all ${o}`,"&-hidden":{display:"none"}},[`&-left > ${I}`]:{top:0,bottom:0,left:{_skip_check_:!0,value:0},boxShadow:e.boxShadowDrawerLeft},[`&-right > ${I}`]:{top:0,right:{_skip_check_:!0,value:0},bottom:0,boxShadow:e.boxShadowDrawerRight},[`&-top > ${I}`]:{top:0,insetInline:0,boxShadow:e.boxShadowDrawerUp},[`&-bottom > ${I}`]:{bottom:0,insetInline:0,boxShadow:e.boxShadowDrawerDown},[`${a}-section`]:{display:"flex",flexDirection:"column",width:"100%",height:"100%",overflow:"auto",background:i,pointerEvents:"auto"},[`${a}-header`]:{display:"flex",flex:0,alignItems:"center",padding:`${(0,C.S)(c)} ${(0,C.S)(d)}`,fontSize:p,lineHeight:u,borderBottom:`${(0,C.S)(m)} ${f} ${g}`,"&-title":{display:"flex",flex:1,alignItems:"center",minWidth:0,minHeight:0}},[`${a}-extra`]:{flex:"none"},[`${a}-close`]:{display:"inline-flex",width:E(p).add(l).equal(),height:E(p).add(l).equal(),borderRadius:t,justifyContent:"center",alignItems:"center",color:x,fontWeight:w,fontSize:p,fontStyle:"normal",lineHeight:1,textAlign:"center",textTransform:"none",textDecoration:"none",background:"transparent",border:0,cursor:"pointer",transition:`all ${s}`,textRendering:"auto",[`&${a}-close-end`]:{marginInlineStart:h},[`&:not(${a}-close-end)`]:{marginInlineEnd:h},"&:disabled":{pointerEvents:"none"},"&:hover":{color:b,backgroundColor:v,textDecoration:"none"},"&:active":{backgroundColor:y},...(0,z.I)(e)},[`${a}-title`]:{flex:1,margin:0,fontWeight:e.fontWeightStrong,fontSize:p,lineHeight:u},[`${a}-body`]:{flex:1,minWidth:0,minHeight:0,padding:d,overflow:"auto",[`${a}-body-skeleton`]:{width:"100%",height:"100%",display:"flex",justifyContent:"center"}},[`${a}-footer`]:{flexShrink:0,padding:`${(0,C.S)(k)} ${(0,C.S)(N)}`,borderTop:`${(0,C.S)(m)} ${f} ${g}`},[j]:{position:"absolute",zIndex:1,backgroundColor:"transparent",userSelect:"none",pointerEvents:"auto","&:hover":{backgroundColor:e.colorPrimary,opacity:.2},"&-dragging":{backgroundColor:e.colorPrimary,opacity:.3}},[`${j}-left`]:{top:0,bottom:0,right:{_skip_check_:!0,value:0},width:S,cursor:"col-resize"},[`${j}-right`]:{top:0,bottom:0,left:{_skip_check_:!0,value:0},width:S,cursor:"col-resize"},[`${j}-top`]:{insetInline:0,bottom:0,height:S,cursor:"row-resize"},[`${j}-bottom`]:{insetInline:0,top:0,height:S,cursor:"row-resize"},[`${I}-dragging`]:{userSelect:"none",transition:"none",willChange:"width, height",[`${a}-content`]:{pointerEvents:"none"},[`${a}-section`]:{pointerEvents:"none"}},"&-rtl":{direction:"rtl"}}}})(t),(e=>{let{componentCls:t,motionDurationSlow:a}=e;return{[t]:{[`${t}-mask-motion`]:R(0,a),[`${t}-panel-motion`]:["left","right","top","bottom"].reduce((e,t)=>{let r;return{...e,[`&-${t}`]:[R(.7,a),M({transform:(r="100%",({left:`translateX(-${r})`,right:`translateX(${r})`,top:`translateY(-${r})`,bottom:`translateY(${r})`})[t])},{transform:"none"})]}},{})}}})(t)]},e=>({zIndexPopup:e.zIndexPopupBase,footerPaddingBlock:e.paddingXS,footerPaddingInline:e.padding,draggerSize:4})),D=e.i(94330);let T={distance:180},_={motionAppear:!0,motionEnter:!0,motionLeave:!0,motionDeadline:500},P=e=>{let{rootClassName:a,size:n,defaultSize:i=378,height:s,width:l,mask:c,push:d=T,open:p,afterOpenChange:u,onClose:k,prefixCls:N,getContainer:S,panelRef:C=null,style:z,className:I,resizable:j,"aria-labelledby":M,focusable:R,maskClosable:P,maskStyle:L,drawerStyle:A,contentWrapperStyle:H,destroyOnClose:O,destroyOnHidden:U,...Y}=e,{placement:B}=Y,W=(0,r.N)(),F=(0,r.q)(Y.title)?W:void 0,{getPopupContainer:X,getPrefixCls:G,direction:Q,className:V,style:J,classNames:K,styles:Z,mask:ee,focusable:et}=(0,$.Y)("drawer"),ea=G("drawer",N),[er,en]=q(ea),ei=void 0===S&&X?()=>X(document.body):S,eo=t.useMemo(()=>(0,b.H)(n)?n:"large"===n?736:"default"===n?378:"string"==typeof n?/^\d+(\.\d+)?$/.test(n)?Number(n):n:B&&"left"!==B&&"right"!==B?s:l,[n,B,l,s]),es={motionName:(0,v.r)(ea,"mask-motion"),..._},el=(0,w.N)(),ec=(0,r.U)(C,el),[ed,ep]=(0,h.j)("Drawer",Y.zIndex),[eu,em,ef]=(0,g.S)(c,ee,ea,P),eg=(0,D.f)({...et,...R},!1!==ei&&eu),{classNames:eh,styles:ex,rootStyle:eb}=Y,ev={...e,zIndex:ed,panelRef:C,mask:eu,maskClosable:ef,defaultSize:i,push:d,focusable:eg},ey=(0,x.G)(J,"section"),e$=(0,x.G)(A,"section"),ew=(0,x.G)(z,"section"),[ek,eN]=(0,x.o)([K,eh],[Z,ey,ex,e$,ew],{props:ev}),eS=(0,o.q)({"no-mask":!eu,[`${ea}-rtl`]:"rtl"===Q},a,er,en,ek.root);return t.createElement(f.f,{form:!0,space:!0},t.createElement(y.f.Provider,{value:ep},t.createElement(m,{prefixCls:ea,onClose:k,maskMotion:es,motion:e=>({motionName:(0,v.r)(ea,`panel-motion-${e}`),..._}),...Y,classNames:{mask:(0,o.q)(ek.mask,em.mask),section:ek.section,wrapper:ek.wrapper,dragger:ek.dragger},styles:{mask:{...eN.mask,...L},section:eN.section,wrapper:{...eN.wrapper,...H},dragger:eN.dragger},open:p,mask:eu,maskClosable:ef,push:d,size:eo,defaultSize:i,rootStyle:{...eN.root,...eb},className:(0,o.q)(V,I),rootClassName:eS,getContainer:ei,afterOpenChange:u,panelRef:ec,zIndex:ed,...j?{resizable:j}:{},"aria-labelledby":M??F,destroyOnHidden:U??O,focusTriggerAfterClose:eg.focusTriggerAfterClose,focusTrap:eg.trap},t.createElement(E,{prefixCls:ea,size:n,...Y,ariaId:F,onClose:k}))))};P._InternalPanelDoNotUseOrYouWillBeFired=e=>{let{prefixCls:a,style:r,className:n,placement:i="right",...s}=e,{getPrefixCls:l}=t.useContext($.V),c=l("drawer",a),[d,p]=q(c),u=(0,o.q)(c,`${c}-pure`,`${c}-${i}`,d,p,n);return t.createElement("div",{className:u,style:r},t.createElement(E,{prefixCls:c,...s}))},e.s(["f",0,P],8267)},195,e=>{var t=e.i(40833);e.s(["f",()=>t.f])},58219,e=>{var t=e.i(91398),a=e.i(28021),r=e.i(10435),n=e.i(41901),i=e.i(15962),o=e.i(15943),s=e.i(41835),l=e.i(39561),c=e.i(44788),d=e.i(78803),p=e.i(69930),u=e.i(88482),m=e.i(35898),f=e.i(8267),g=e.i(27830),h=e.i(56206),x=e.i(91788),b=e.i(94361);let v=(0,g.o)(({token:e,isDarkMode:t,css:a})=>{let r=t?b.A.border:b.v.border,n=t?b.A.surface1:b.v.surface1;return{shell:a`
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
    `}});e.s(["f",0,function({children:e}){var g;let b,y=(0,m.R)(),{pathname:$}=(0,m._)(),{initialState:w}=(0,m.s)("@@initialState"),{styles:k}=v(),[N,S]=(0,x.useState)(!1),E=(g="(max-width: 991px)",b=(0,x.useCallback)(e=>{let t=window.matchMedia(g);return t.addEventListener("change",e),()=>t.removeEventListener("change",e)},[g]),(0,x.useSyncExternalStore)(b,()=>window.matchMedia(g).matches,()=>!1)),C=y.formatMessage({id:"v2cfw.accountNav.label",defaultMessage:"个人中心导航"}),z=w?.v2cfwUser?.is_admin===!0||w?.v2cfwUser?.is_admin===1,I=[{key:"finance",title:y.formatMessage({id:"v2cfw.accountNav.finance",defaultMessage:"财务与权益"}),items:[{key:"/user/wallet",path:"/user/wallet",icon:(0,t.jsx)(r.f,{}),label:y.formatMessage({id:"menu.account.wallet",defaultMessage:"我的钱包"})},{key:"/user/order",path:"/user/order",matchPrefix:"/user/order",icon:(0,t.jsx)(c.f,{}),label:y.formatMessage({id:"menu.account.subscriptionHistory",defaultMessage:"订阅记录"})},{key:"/user/gift-card",path:"/user/gift-card",icon:(0,t.jsx)(n.f,{}),label:y.formatMessage({id:"menu.account.giftRedemption",defaultMessage:"礼品兑换"})},{key:"/user/invite",path:"/user/invite",icon:(0,t.jsx)(p.f,{}),label:y.formatMessage({id:"menu.v2cfwInvite",defaultMessage:"邀请返利"})}]},{key:"usage",title:y.formatMessage({id:"v2cfw.accountNav.usage",defaultMessage:"用量与支持"}),items:[{key:"/user/traffic",path:"/user/traffic",icon:(0,t.jsx)(o.f,{}),label:y.formatMessage({id:"menu.v2cfwTraffic",defaultMessage:"流量记录"})},{key:"/user/ticket",path:"/user/ticket",matchPrefix:"/user/ticket",icon:(0,t.jsx)(l.f,{}),label:y.formatMessage({id:"menu.account.tickets",defaultMessage:"我的工单"})}]},{key:"security",title:y.formatMessage({id:"v2cfw.accountNav.security",defaultMessage:"账户安全"}),items:[{key:u.Q,path:u.Q,icon:(0,t.jsx)(d.f,{}),label:y.formatMessage({id:"menu.v2cfwAccountSettings",defaultMessage:"账户设置"})},...z?[{key:"/admin/code",path:"/admin/code",icon:(0,t.jsx)(i.f,{}),label:y.formatMessage({id:"menu.v2cfwAdminCode",defaultMessage:"卡密管理"})}]:[]]}],j=e=>e.matchPrefix?$===e.path||$.startsWith(`${e.matchPrefix}/`):$===e.path,M=I.flatMap(e=>e.items).find(j),R=()=>S(!1);return(0,t.jsxs)("div",{className:k.shell,children:[(0,t.jsxs)("button",{type:"button","aria-haspopup":"dialog","aria-expanded":E&&N,className:k.mobileTrigger,onClick:()=>S(!0),children:[M&&(0,t.jsx)("span",{className:k.triggerIcon,"aria-hidden":"true",children:M.icon}),(0,t.jsx)("span",{children:M?.label??C}),(0,t.jsx)(s.f,{className:k.triggerMenuIcon,"aria-hidden":"true"})]}),(0,t.jsx)(f.f,{placement:"left",title:C,size:"min(82vw, 320px)",open:E&&N,onClose:R,closable:{placement:"end"},styles:{section:{borderRadius:"0 20px 20px 0",overflow:"hidden"},body:{padding:"12px 16px calc(16px + env(safe-area-inset-bottom, 0px))"}},children:(0,t.jsx)("nav",{"aria-label":C,className:k.sheetNav,children:I.map(e=>(0,t.jsxs)("div",{children:[(0,t.jsx)("h2",{className:k.sheetGroupTitle,children:e.title}),(0,t.jsx)("div",{className:k.sheetLinks,children:e.items.map(e=>{let r=e===M;return(0,t.jsxs)(m.L,{to:e.path,"aria-current":r?"page":void 0,className:(0,h.q)(k.navItem,k.sheetLink,r&&k.navItemActive),onClick:R,children:[(0,t.jsx)("span",{"aria-hidden":"true",children:e.icon}),(0,t.jsx)("span",{children:e.label}),r&&(0,t.jsx)(a.f,{className:k.selectedIcon,"aria-hidden":"true"})]},e.key)})})]},e.key))})}),(0,t.jsx)("aside",{className:k.sidebar,children:I.map(e=>(0,t.jsxs)("div",{children:[(0,t.jsx)("div",{className:k.groupTitle,children:e.title}),(0,t.jsx)("div",{className:k.groupList,children:e.items.map(e=>(0,t.jsxs)(m.L,{to:e.path,className:(0,h.q)(k.navItem,j(e)&&k.navItemActive),children:[e.icon,(0,t.jsx)("span",{children:e.label})]},e.key))})]},e.key))}),(0,t.jsx)("div",{className:k.content,children:e})]})}],58219)}])})();