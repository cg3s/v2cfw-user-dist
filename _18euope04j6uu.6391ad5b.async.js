(()=>{"use strict";(globalThis.utooChunk_ant_design_pro||(globalThis.utooChunk_ant_design_pro=[])).push(["object"==typeof document?document.currentScript:void 0,83376,e=>{var a=e.i(13875);e.s(["f",()=>a.f])},31372,e=>{var a=e.i(90417);e.s(["f",()=>a.f])},63737,e=>{var a=e.i(91788),t=e.i(77057),n=e.i(56206),i=e.i(56926),s=e.i(36343);function r(){return(r=Object.assign.bind()).apply(this,arguments)}let l=a.forwardRef(({prefixCls:e="rc-switch",className:t,checked:l,defaultChecked:o,disabled:d,loadingIcon:c,checkedChildren:u,unCheckedChildren:g,onClick:m,onChange:p,onKeyDown:h,styles:x,classNames:f,...b},w)=>{let[y,$]=(0,i.f)(o??!1,l);function j(e,a){let t=y;return d||($(t=e),p?.(t,a)),t}let v=(0,n.q)(e,t,{[`${e}-checked`]:y,[`${e}-disabled`]:d});return a.createElement("button",r({},b,{type:"button",role:"switch","aria-checked":y,disabled:d,className:v,ref:w,onKeyDown:function(e){e.which===s.f.LEFT?j(!1,e):e.which===s.f.RIGHT&&j(!0,e),h?.(e)},onClick:function(e){let a=j(!y,e);m?.(a,e)}}),c,a.createElement("span",{className:`${e}-inner`},a.createElement("span",{className:(0,n.q)(`${e}-inner-checked`,f?.content),style:x?.content},u),a.createElement("span",{className:(0,n.q)(`${e}-inner-unchecked`,f?.content),style:x?.content},g)))});l.displayName="Switch";var o=e.i(51304),d=e.i(977),c=e.i(98324),u=e.i(93175),g=e.i(82038),m=e.i(25263),p=e.i(65649),h=e.i(18589),x=e.i(7441),f=e.i(98567),b=e.i(52050),w=e.i(8314),y=(0,b.A)("Switch",e=>{let a=(0,w.w)(e,{switchDuration:e.motionDurationMid,switchColor:e.colorPrimary,switchDisabledOpacity:e.opacityLoading,switchLoadingIconSize:e.calc(e.fontSizeIcon).mul(.75).equal(),switchLoadingIconColor:`rgba(0, 0, 0, ${e.opacityLoading})`,switchHandleActiveInset:"-30%"});return[(e=>{let{componentCls:a,trackHeight:t,trackMinWidth:n}=e;return{[a]:{...(0,x.n)(e),position:"relative",display:"inline-block",boxSizing:"border-box",minWidth:n,height:t,lineHeight:(0,p.S)(t),verticalAlign:"middle",background:e.colorTextQuaternary,border:"0",borderRadius:100,cursor:"pointer",transition:`all ${e.motionDurationMid}`,userSelect:"none",...(0,f.k)(),[`&:hover:not(${a}-disabled)`]:{background:e.colorTextTertiary},...(0,x.I)(e),[`&${a}-checked`]:{background:e.switchColor,[`&:hover:not(${a}-disabled)`]:{background:e.colorPrimaryHover}},[`&${a}-loading, &${a}-disabled`]:{cursor:"not-allowed",opacity:e.switchDisabledOpacity,"*":{boxShadow:"none",cursor:"not-allowed"}},[`&${a}-rtl`]:{direction:"rtl"}}}})(a),(e=>{let{componentCls:a,trackHeight:t,trackPadding:n,innerMinMargin:i,innerMaxMargin:s,handleSize:r,switchDuration:l,calc:o}=e,d=`${a}-inner`,c=(0,p.S)(o(r).add(o(n).mul(2)).equal()),u=(0,p.S)(o(s).mul(2).equal());return{[a]:{[d]:{display:"block",overflow:"hidden",borderRadius:100,height:"100%",paddingInlineStart:s,paddingInlineEnd:i,transition:["padding-inline-start","padding-inline-end"].map(e=>`${e} ${l} ease-in-out`).join(", "),...(0,f.k)(),[`${d}-checked, ${d}-unchecked`]:{display:"flex",alignItems:"center",justifyContent:"center",color:e.colorTextLightSolid,fontSize:e.fontSizeSM,pointerEvents:"none",minHeight:t,transition:["margin-inline-start","margin-inline-end"].map(e=>`${e} ${l} ease-in-out`).join(", "),...(0,f.k)()},[`${d}-checked`]:{marginInlineStart:`calc(-100% + ${c} - ${u})`,marginInlineEnd:`calc(100% - ${c} + ${u})`},[`${d}-unchecked`]:{marginTop:o(t).mul(-1).equal(),marginInlineStart:0,marginInlineEnd:0}},[`&${a}-checked ${d}`]:{paddingInlineStart:i,paddingInlineEnd:s,[`${d}-checked`]:{marginInlineStart:0,marginInlineEnd:0},[`${d}-unchecked`]:{marginInlineStart:`calc(100% - ${c} + ${u})`,marginInlineEnd:`calc(-100% + ${c} - ${u})`}},[`&:not(${a}-disabled):active`]:{[`&:not(${a}-checked) ${d}`]:{[`${d}-unchecked`]:{marginInlineStart:o(n).mul(2).equal(),marginInlineEnd:o(n).mul(-1).mul(2).equal()}},[`&${a}-checked ${d}`]:{[`${d}-checked`]:{marginInlineStart:o(n).mul(-1).mul(2).equal(),marginInlineEnd:o(n).mul(2).equal()}}}}}})(a),(e=>{let{componentCls:a,trackPadding:t,handleBg:n,handleShadow:i,handleSize:s,calc:r}=e,l=`${a}-handle`;return{[a]:{[l]:{position:"absolute",top:t,insetInlineStart:t,width:s,height:s,transition:`all ${e.switchDuration} ease-in-out`,...(0,f.k)(),"&::before":{position:"absolute",top:0,insetInlineEnd:0,bottom:0,insetInlineStart:0,backgroundColor:n,borderRadius:r(s).div(2).equal(),boxShadow:i,transition:`all ${e.switchDuration} ease-in-out`,content:'""',...(0,f.W)()}},[`&${a}-checked ${l}`]:{insetInlineStart:`calc(100% - ${(0,p.S)(r(s).add(t).equal())})`},[`&:not(${a}-disabled):active`]:{[`${l}::before`]:{insetInlineEnd:e.switchHandleActiveInset,insetInlineStart:0},[`&${a}-checked ${l}::before`]:{insetInlineEnd:0,insetInlineStart:e.switchHandleActiveInset}}}}})(a),(e=>{let{componentCls:a,handleSize:t,calc:n}=e;return{[a]:{[`${a}-loading-icon${e.iconCls}`]:{position:"relative",top:n(n(t).sub(e.fontSize)).div(2).equal(),color:e.switchLoadingIconColor,verticalAlign:"top"},[`&${a}-checked ${a}-loading-icon`]:{color:e.switchColor}}}})(a),(e=>{let{componentCls:a,trackHeightSM:t,trackPadding:n,trackMinWidthSM:i,innerMinMarginSM:s,innerMaxMarginSM:r,handleSizeSM:l,calc:o}=e,d=`${a}-inner`,c=(0,p.S)(o(l).add(o(n).mul(2)).equal()),u=(0,p.S)(o(r).mul(2).equal());return{[a]:{[`&${a}-small`]:{minWidth:i,height:t,lineHeight:(0,p.S)(t),[`${a}-inner`]:{paddingInlineStart:r,paddingInlineEnd:s,[`${d}-checked, ${d}-unchecked`]:{minHeight:t},[`${d}-checked`]:{marginInlineStart:`calc(-100% + ${c} - ${u})`,marginInlineEnd:`calc(100% - ${c} + ${u})`},[`${d}-unchecked`]:{marginTop:o(t).mul(-1).equal(),marginInlineStart:0,marginInlineEnd:0}},[`${a}-handle`]:{width:l,height:l},[`${a}-loading-icon`]:{top:o(o(l).sub(e.switchLoadingIconSize)).div(2).equal(),fontSize:e.switchLoadingIconSize},[`&${a}-checked`]:{[`${a}-inner`]:{paddingInlineStart:s,paddingInlineEnd:r,[`${d}-checked`]:{marginInlineStart:0,marginInlineEnd:0},[`${d}-unchecked`]:{marginInlineStart:`calc(100% - ${c} + ${u})`,marginInlineEnd:`calc(-100% + ${c} - ${u})`}},[`${a}-handle`]:{insetInlineStart:`calc(100% - ${(0,p.S)(o(l).add(n).equal())})`}},[`&:not(${a}-disabled):active`]:{[`&:not(${a}-checked) ${d}`]:{[`${d}-unchecked`]:{marginInlineStart:o(e.marginXXS).div(2).equal(),marginInlineEnd:o(e.marginXXS).mul(-1).div(2).equal()}},[`&${a}-checked ${d}`]:{[`${d}-checked`]:{marginInlineStart:o(e.marginXXS).mul(-1).div(2).equal(),marginInlineEnd:o(e.marginXXS).div(2).equal()}}}}}}})(a)]},e=>{let{fontSize:a,lineHeight:t,controlHeight:n,colorWhite:i}=e,s=a*t,r=n/2,l=s-4,o=r-4;return{trackHeight:s,trackHeightSM:r,trackMinWidth:2*l+8,trackMinWidthSM:2*o+4,trackPadding:2,handleBg:i,handleSize:l,handleSizeSM:o,handleShadow:`0 2px 4px 0 ${new h.f("#00230b").setA(.2).toRgbString()}`,innerMinMargin:l/2,innerMaxMargin:l+2+4,innerMinMarginSM:o/2,innerMaxMarginSM:o+2+4}});let $=a.forwardRef((e,i)=>{let{prefixCls:s,size:r,disabled:p,loading:h,className:x,rootClassName:f,style:b,checked:w,value:$,defaultChecked:j,defaultValue:v,onChange:k,styles:N,classNames:S,...M}=e,[I,C]=(0,o.J)(j??v??!1,w??$),{getPrefixCls:q,direction:T,className:L,style:E,classNames:A,styles:D}=(0,u.Y)("switch"),z=a.useContext(g.U),B=(p??z)||h,P=q("switch",s),[H,R]=y(P),O=(0,m.f)(r),W={...e,size:O,disabled:B},_=(0,d.G)(E),F=(0,d.G)(b),[X,G]=(0,d.o)([A,S],[D,_,N,F],{props:W}),K=a.createElement("div",{className:(0,n.q)(`${P}-handle`,X.indicator),style:G.indicator},h&&a.createElement(t.f,{className:`${P}-loading-icon`})),U=(0,n.q)(L,{[`${P}-small`]:"small"===O,[`${P}-loading`]:h,[`${P}-rtl`]:"rtl"===T},x,f,X.root,H,R);return a.createElement(c.f,{component:"Switch",disabled:B},a.createElement(l,{...M,classNames:X,styles:G,checked:I,onChange:(...e)=>{C(e[0]),k?.(...e)},prefixCls:P,className:U,style:G.root,disabled:B,ref:i,loadingIcon:K}))});$.__ANT_SWITCH=!0,e.s(["f",0,$],63737)},61820,e=>{var a=e.i(91398),t=e.i(46077),n=e.i(94361);e.s(["f",0,()=>{let{styles:e}=(0,n.q)();return(0,a.jsx)(t.f,{variant:"borderless",className:e.surfaceCard,"aria-busy":"true",loading:!0})}])},48490,e=>{var a=e.i(91398),t=e.i(54942),n=e.i(15943),i=e.i(86111),s=e.i(3112),r=e.i(35898),l=e.i(79908),o=e.i(13367),d=e.i(76820),c=e.i(195),u=e.i(45538),g=e.i(81867),m=e.i(32259),p=e.i(60370),h=e.i(63382),x=e.i(27830),f=e.i(56206),b=e.i(91788),w=e.i(61820),y=e.i(89221),$=e.i(47799),j=e.i(12047),v=e.i(94361),k=e.i(54540),N=e.i(83376),S=e.i(31372),M=e.i(46077),I=e.i(46601),C=e.i(63737),q=e.i(1923),T=e.i(3287);let{Text:L}=p.f,E=[{code:"HK",pattern:/香港|hong\s*kong|\bhk\b|🇭🇰/i},{code:"JP",pattern:/日本|东京|大阪|japan|tokyo|\bjp\b|🇯🇵/i},{code:"SG",pattern:/新加坡|狮城|singapore|\bsg\b|🇸🇬/i},{code:"TW",pattern:/台湾|台北|taiwan|\btw\b|🇹🇼/i},{code:"US",pattern:/美国|洛杉矶|硅谷|圣何塞|usa|united\s*states|\bus\b|🇺🇸/i},{code:"EU",pattern:/欧洲|德国|法兰克福|英国|伦敦|法国|荷兰|germany|uk|london|europe|\beu\b|🇩🇪|🇬🇧|🇫🇷|🇳🇱/i},{code:"KR",pattern:/韩国|首尔|korea|\bkr\b|🇰🇷/i}],A=(0,x.o)(({token:e,isDarkMode:a,css:t})=>{let n=a?v.A.border:v.v.border;return{tabStrip:t`
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 4px 12px;
      padding: 0 20px;
      border-bottom: 1px solid ${n};

      @media (max-width: 639px) {
        padding: 0 12px;
      }
    `,tabRow:t`
      display: flex;
      align-items: center;
      gap: 6px;
      overflow-x: auto;
      max-width: 100%;
      scrollbar-width: none;

      &::-webkit-scrollbar {
        display: none;
      }

      @media (max-width: 639px) {
        flex-wrap: wrap;
        gap: 0 2px;
        overflow: visible;
      }
    `,tabBtn:t`
      position: relative;
      display: inline-flex;
      flex-shrink: 0;
      align-items: center;
      gap: 7px;
      padding: 14px 12px;
      border: 0;
      background: transparent;
      color: ${e.colorTextSecondary};
      font-size: 13px;
      font-weight: 500;
      font-variant-numeric: tabular-nums;
      white-space: nowrap;
      cursor: pointer;
      transition: color 0.16s ease;

      &:hover {
        color: ${e.colorText};
      }

      @media (max-width: 639px) {
        gap: 5px;
        padding: 11px 8px;
        font-size: 12px;
      }
    `,tabBtnActive:t`
      color: ${e.colorText} !important;
      font-weight: 600;

      &::after {
        position: absolute;
        inset-inline: 8px;
        inset-block-end: 0;
        height: 2px;
        border-radius: 2px 2px 0 0;
        background: ${e.colorPrimary};
        content: '';
      }
    `,filterToolbar:t`
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      margin-bottom: 16px;

      @media (max-width: 639px) {
        flex-direction: column;
        align-items: stretch;
        gap: 10px;
      }
    `,regionBar:t`
      display: flex;
      flex: 1;
      min-width: 0;
      flex-wrap: wrap;
      align-items: center;
      gap: 6px;

    `,searchInput:t`
      width: 240px;
      flex-shrink: 0;

      @media (max-width: 639px) {
        width: 100%;
      }
    `,filterPill:t`
      flex-shrink: 0;
      padding: 5px 12px;
      border-radius: 999px;
      border: 1px solid ${n};
      background: transparent;
      color: ${e.colorTextSecondary};
      font-size: 12px;
      font-weight: 500;
      white-space: nowrap;
      cursor: pointer;
      transition:
        border-color 0.15s ease,
        background-color 0.15s ease,
        color 0.15s ease;

      &:hover {
        color: ${e.colorText};
        border-color: ${e.colorPrimary};
      }
    `,filterPillActive:t`
      color: ${e.colorPrimary} !important;
      border-color: ${e.colorPrimary} !important;
      background: ${a?"rgba(79, 110, 247, 0.18)":"rgba(59, 91, 255, 0.09)"} !important;
      font-weight: 600;
    `,nodeTable:t`
      .ant-table-tbody > tr.ant-table-row {
        content-visibility: auto;
        contain-intrinsic-size: auto 48px;
      }
    `,nameCell:t`
      display: flex;
      align-items: center;
      gap: 8px;
      min-width: 0;

      @media (max-width: 639px) {
        max-width: 180px;
      }
    `,regionDot:t`
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 30px;
      height: 22px;
      border-radius: 6px;
      border: 1px solid ${n};
      background: ${a?"rgba(79, 110, 247, 0.14)":"rgba(59, 91, 255, 0.08)"};
      color: ${a?"#A5B4FC":e.colorPrimary};
      font-size: 11px;
      font-weight: 700;
      font-family: ${e.fontFamilyCode};
      flex-shrink: 0;
    `,nodeName:t`
      min-width: 0;
      overflow: hidden;
      color: ${e.colorText};
      font-weight: 600;
      text-overflow: ellipsis;
      white-space: nowrap;
    `,statusCell:t`
      display: inline-flex;
      align-items: center;
      gap: 8px;
    `,statusDot:t`
      display: inline-block;
      flex-shrink: 0;
      width: 8px;
      height: 8px;
      border-radius: 999px;
    `,statusDotOnline:t`
      background-color: ${e.colorSuccess};
      outline: 3px solid rgba(16, 185, 129, 0.22);
    `,statusDotDegraded:t`
      background-color: ${e.colorWarning};
      outline: 3px solid rgba(245, 158, 11, 0.22);
    `,statusDotOffline:t`
      background-color: ${e.colorError};
      outline: 3px solid rgba(244, 63, 94, 0.2);
    `,onlineCount:t`
      color: ${e.colorTextSecondary};
      font-size: 12px;
      font-weight: 500;
      font-variant-numeric: tabular-nums;
    `,rateBadge:t`
      display: inline-flex;
      align-items: center;
      padding: 1px 7px;
      border-radius: 6px;
      font-family: ${e.fontFamilyCode};
      font-size: 12px;
      line-height: 20px;
      font-variant-numeric: tabular-nums;
      background: ${a?"rgba(255, 255, 255, 0.08)":"rgba(15, 23, 42, 0.06)"};
      color: ${e.colorText};
    `,rateBadgeCyan:t`
      background: ${a?"rgba(34, 211, 238, 0.14)":"rgba(8, 145, 178, 0.1)"};
      color: ${a?"#22D3EE":"#0891B2"};
    `,rateBadgeWarning:t`
      background: ${a?"rgba(245, 158, 11, 0.16)":"rgba(217, 119, 6, 0.1)"};
      color: ${a?"#FBBF24":"#D97706"};
    `,tagList:t`
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    `,nodeTag:t`
      display: inline-flex;
      align-items: center;
      padding: 1px 7px;
      border-radius: 6px;
      font-size: 12px;
      line-height: 20px;
      white-space: nowrap;
      background: ${a?"rgba(255, 255, 255, 0.07)":"rgba(15, 23, 42, 0.055)"};
      color: ${e.colorTextSecondary};
    `,emptyDash:t`
      color: ${e.colorTextDisabled};
    `,loadMoreSentinel:t`
      height: 1px;
      width: 100%;
    `,mobileNodeList:t`
      display: flex;
      flex-direction: column;
      gap: 8px;
    `,mobileNodeCard:t`
      padding: 12px 14px;
      border-radius: 12px;
      border: 1px solid ${n};
      background: ${a?"rgba(255, 255, 255, 0.025)":"rgba(15, 23, 42, 0.015)"};
      content-visibility: auto;
      contain-intrinsic-size: auto 76px;
    `,mobileEmpty:t`
      padding: 32px 16px;
      text-align: center;
      color: ${e.colorTextSecondary};
      font-size: 13px;
    `}});var D=({data:e})=>{let t=(0,r.R)(),{token:n}=h.f.useToken(),{styles:i}=(0,v.q)(),{styles:s}=A(),[l,o]=(0,b.useState)(""),[d,c]=(0,b.useState)("ALL"),[u,g]=(0,b.useState)("all"),[p,x]=(0,b.useState)(!1),[w,y]=(0,b.useState)(30),$=(0,b.useRef)(null),j=(0,b.useMemo)(()=>e.map(e=>{let a=e.name??"",t=Number(e.is_online),n=Number(e.online??0),i=Number(e.rate),s=Array.isArray(e.tags)?e.tags.map(String):[];return{raw:e,id:e.id,name:a,nameLower:a.toLowerCase(),region:function(e){for(let a of E)if(a.pattern.test(e))return a.code;return"GL"}(a),status:1===t?1:2*(2===t),onlineCount:Number.isFinite(n)?n:0,rateText:`${e.rate}x`,rateTone:i>0&&i<1?"cyan":i>1?"warning":"default",tags:s,tagsLower:s.map(e=>e.toLowerCase())}}),[e]),k=(0,b.useMemo)(()=>{let e=0,a=0,t=0;for(let n of j)1===n.status?e+=1:2===n.status?a+=1:t+=1;return{total:j.length,online:e,degraded:a,offline:t}},[j]),D=(0,b.useMemo)(()=>j.filter(e=>(!p||1===e.status)&&("online"!==u||1===e.status)&&("degraded"!==u||2===e.status)&&("offline"!==u||0===e.status)),[j,u,p]),z=(0,b.useMemo)(()=>{let e=new Set;for(let a of D)e.add(a.region);return Array.from(e).sort((e,a)=>"GL"===e?1:"GL"===a?-1:0)},[D]),B="ALL"===d||z.includes(d)?d:"ALL",P=(0,b.useDeferredValue)(l),H=(0,b.useDeferredValue)(B),R=(0,b.useDeferredValue)(D),O=(0,b.useMemo)(()=>{let e=P.trim().toLowerCase();return R.filter(a=>("ALL"===H||a.region===H)&&(!e||a.nameLower.includes(e)||a.tagsLower.some(a=>a.includes(e))))},[R,P,H]),W=`${u}:${p}:${B}:${P}`,_=(0,b.useRef)(W);_.current!==W&&(_.current=W,30!==w&&y(30));let F=w<O.length,X=(0,b.useMemo)(()=>F?O.slice(0,w):O,[O,F,w]);(0,b.useEffect)(()=>{if(!F)return;let e=$.current;if(!e||"u"<typeof IntersectionObserver)return;let a=new IntersectionObserver(e=>{e.some(e=>e.isIntersecting)&&y(e=>Math.min(O.length,e+30))},{rootMargin:"420px 0px"});return a.observe(e),()=>a.disconnect()},[F,O.length]);let G=t.formatMessage({id:"component.nodeList.name",defaultMessage:"名称"}),K=t.formatMessage({id:"component.nodeList.status",defaultMessage:"状态"}),U=t.formatMessage({id:"component.nodeList.statusTip",defaultMessage:"五分钟内节点在线状态，可用：绿色且人数长期>2，不可用：红色/橙色/绿色且人数长期<=2"}),V=t.formatMessage({id:"component.nodeList.rate",defaultMessage:"倍率"}),J=t.formatMessage({id:"component.nodeList.rateTip",defaultMessage:"扣除流量 = 使用流量 x 倍率"}),Q=t.formatMessage({id:"component.nodeList.tag",defaultMessage:"标签"}),Y=t.formatMessage({id:"v2cfw.node.online",defaultMessage:"在线"}),Z=t.formatMessage({id:"v2cfw.node.highLoad",defaultMessage:"高负载"}),ee=t.formatMessage({id:"v2cfw.node.offline",defaultMessage:"离线"}),ea=t.formatMessage({id:"pages.node.empty",defaultMessage:"暂无节点。"}),et=(0,b.useMemo)(()=>[{title:G,dataIndex:"name",key:"name",align:"left",render:(e,t)=>(0,a.jsxs)("div",{className:s.nameCell,children:[(0,a.jsx)("span",{className:s.regionDot,"aria-hidden":"true",children:t.region}),(0,a.jsx)("span",{className:s.nodeName,children:t.name})]})},{title:(0,a.jsx)(T.f,{title:U,children:(0,a.jsxs)(m.f,{size:4,children:[(0,a.jsx)("span",{children:K}),(0,a.jsx)(N.f,{})]})}),width:96,dataIndex:"status",key:"status",render:(e,t)=>{if(1===t.status||2===t.status){let e=1===t.status,n=e?Y:Z;return(0,a.jsxs)("div",{className:s.statusCell,children:[(0,a.jsx)("span",{role:"img","aria-label":n,title:n,className:(0,f.q)(s.statusDot,e?s.statusDotOnline:s.statusDotDegraded)}),(0,a.jsx)("span",{className:s.onlineCount,children:t.onlineCount})]})}return(0,a.jsx)("div",{className:s.statusCell,children:(0,a.jsx)("span",{role:"img","aria-label":ee,title:ee,className:(0,f.q)(s.statusDot,s.statusDotOffline)})})}},{title:(0,a.jsx)(T.f,{title:J,children:(0,a.jsxs)(m.f,{size:4,children:[(0,a.jsx)("span",{children:V}),(0,a.jsx)(N.f,{})]})}),width:96,dataIndex:"rateText",key:"rate",render:(e,t)=>(0,a.jsx)("span",{className:(0,f.q)(s.rateBadge,"cyan"===t.rateTone&&s.rateBadgeCyan,"warning"===t.rateTone&&s.rateBadgeWarning),children:t.rateText})},{title:Q,dataIndex:"tags",key:"tags",render:e=>e.length?(0,a.jsx)("div",{className:s.tagList,children:e.map(e=>(0,a.jsx)("span",{className:s.nodeTag,children:e},e))}):(0,a.jsx)("span",{className:s.emptyDash,children:"–"})}],[G,K,U,V,J,Q,Y,Z,ee,s]),en=(0,b.useMemo)(()=>({emptyText:ea}),[ea]);return(0,a.jsxs)(M.f,{variant:"borderless",className:(0,f.q)(i.surfaceCard,"h-full"),styles:{body:{padding:0}},children:[(0,a.jsxs)("div",{className:s.tabStrip,children:[(0,a.jsxs)("div",{className:s.tabRow,children:[(0,a.jsxs)("button",{type:"button",className:(0,f.q)(s.tabBtn,"all"===u&&s.tabBtnActive),"aria-pressed":"all"===u,onClick:()=>g("all"),children:[(0,a.jsx)("span",{children:t.formatMessage({id:"v2cfw.node.allNodes",defaultMessage:"全部节点"})}),(0,a.jsx)(L,{type:"secondary",children:k.total})]}),(0,a.jsxs)("button",{type:"button",className:(0,f.q)(s.tabBtn,"online"===u&&s.tabBtnActive),"aria-pressed":"online"===u,onClick:()=>g("online"),children:[(0,a.jsx)("span",{className:"inline-block h-2 w-2 rounded-full",style:{backgroundColor:n.colorSuccess},"aria-hidden":"true"}),(0,a.jsx)("span",{children:Y}),(0,a.jsx)(L,{type:"secondary",children:k.online})]}),(0,a.jsxs)("button",{type:"button",className:(0,f.q)(s.tabBtn,"degraded"===u&&s.tabBtnActive),"aria-pressed":"degraded"===u,onClick:()=>g("degraded"),children:[(0,a.jsx)("span",{className:"inline-block h-2 w-2 rounded-full",style:{backgroundColor:n.colorWarning},"aria-hidden":"true"}),(0,a.jsx)("span",{children:Z}),(0,a.jsx)(L,{type:"secondary",children:k.degraded})]}),(0,a.jsxs)("button",{type:"button",className:(0,f.q)(s.tabBtn,"offline"===u&&s.tabBtnActive),"aria-pressed":"offline"===u,onClick:()=>g("offline"),children:[(0,a.jsx)("span",{className:"inline-block h-2 w-2 rounded-full",style:{backgroundColor:n.colorError},"aria-hidden":"true"}),(0,a.jsx)("span",{children:ee}),(0,a.jsx)(L,{type:"secondary",children:k.offline})]})]}),e.length>0&&(0,a.jsxs)(m.f,{size:8,className:"ms-auto py-2",children:[(0,a.jsx)(L,{type:"secondary",className:"text-xs",children:t.formatMessage({id:"v2cfw.node.onlyAvailable",defaultMessage:"仅看可用"})}),(0,a.jsx)(C.f,{size:"small",checked:p,onChange:x})]})]}),(0,a.jsxs)("div",{className:"p-3 sm:px-5 sm:py-4",children:[e.length>0&&(0,a.jsxs)("div",{className:s.filterToolbar,children:[(0,a.jsx)("div",{className:s.regionBar,children:z.length>0&&(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)("button",{type:"button",className:(0,f.q)(s.filterPill,"ALL"===B&&s.filterPillActive),"aria-pressed":"ALL"===B,onClick:()=>c("ALL"),children:t.formatMessage({id:"v2cfw.common.all",defaultMessage:"全部"})}),z.map(e=>(0,a.jsx)("button",{type:"button",className:(0,f.q)(s.filterPill,B===e&&s.filterPillActive),"aria-pressed":B===e,onClick:()=>c(e),children:e},e))]})}),(0,a.jsx)(I.f,{allowClear:!0,className:s.searchInput,value:l,onChange:e=>o(e.target.value),prefix:(0,a.jsx)(S.f,{}),placeholder:t.formatMessage({id:"v2cfw.node.searchPlaceholder",defaultMessage:"搜索节点名称或标签…"})})]}),(0,a.jsx)("div",{className:"hidden sm:block",children:(0,a.jsx)(q.f,{className:s.nodeTable,columns:et,dataSource:X,locale:en,scroll:{x:!0},rowKey:"id",pagination:!1})}),(0,a.jsx)("div",{className:"sm:hidden",children:0===X.length?(0,a.jsx)("div",{className:s.mobileEmpty,children:ea}):(0,a.jsx)("div",{className:s.mobileNodeList,children:X.map(e=>{let n=1===e.status,i=1===e.status?Y:2===e.status?Z:ee;return(0,a.jsxs)("div",{className:s.mobileNodeCard,children:[(0,a.jsxs)("div",{className:"flex items-center justify-between gap-2",children:[(0,a.jsxs)("div",{className:"flex min-w-0 flex-1 items-center gap-2",children:[(0,a.jsx)("span",{className:s.regionDot,"aria-hidden":"true",children:e.region}),(0,a.jsx)("span",{className:s.nodeName,children:e.name})]}),(0,a.jsxs)("div",{className:"flex shrink-0 items-center gap-2",children:[(0,a.jsxs)("div",{className:s.statusCell,children:[(0,a.jsx)("span",{role:"img","aria-label":i,title:i,className:(0,f.q)(s.statusDot,1===e.status?s.statusDotOnline:2===e.status?s.statusDotDegraded:s.statusDotOffline)}),(n||2===e.status)&&(0,a.jsx)("span",{className:s.onlineCount,children:t.formatMessage({id:"v2cfw.nodes.onlineCount",defaultMessage:"{count} 人在线"},{count:e.onlineCount})})]}),(0,a.jsx)("span",{className:(0,f.q)(s.rateBadge,"cyan"===e.rateTone&&s.rateBadgeCyan,"warning"===e.rateTone&&s.rateBadgeWarning),children:e.rateText})]})]}),e.tags.length>0&&(0,a.jsxs)("div",{className:(0,f.q)(s.tagList,"mt-2"),children:[e.tags.slice(0,2).map(e=>(0,a.jsx)("span",{className:s.nodeTag,children:e},e)),e.tags.length>2&&(0,a.jsxs)("details",{className:"min-w-0",children:[(0,a.jsxs)("summary",{className:`${s.nodeTag} cursor-pointer`,children:[(0,a.jsxs)("span",{"aria-hidden":"true",children:["+",e.tags.length-2]}),(0,a.jsx)("span",{className:"sr-only",children:t.formatMessage({id:"v2cfw.nodes.moreTags",defaultMessage:"更多标签"})})]}),(0,a.jsx)("div",{className:(0,f.q)(s.tagList,"mt-2"),children:e.tags.slice(2).map(e=>(0,a.jsx)("span",{className:s.nodeTag,children:e},e))})]})]})]},e.id)})})}),F&&(0,a.jsx)("div",{ref:$,className:s.loadMoreSentinel,"aria-hidden":"true"})]})]})};let{Title:z,Text:B}=p.f,P="v2cfw.nodeTrafficExpanded";function H(){try{return"1"===localStorage.getItem(P)}catch{return!1}}let R=(0,x.o)(({token:e,isDarkMode:a,css:t})=>{let n=a?v.A.border:v.v.border;return{drawerSection:t`
      margin-top: 16px;
      padding-top: 16px;
      border-top: 1px solid ${n};
    `,drawerHeader:t`
      margin-bottom: 16px !important;
    `,toggleBtnActive:t`
      border-color: ${e.colorPrimary} !important;
      color: ${e.colorPrimary} !important;
      background: ${a?"rgba(79, 110, 247, 0.12)":"rgba(59, 91, 255, 0.06)"} !important;
    `,chevron:t`
      font-size: 10px;
      transition: transform 0.2s ease;
    `,chevronOpen:t`
      transform: rotate(180deg);
    `}});function O({logs:e}){let t=(0,r.R)(),{token:n}=h.f.useToken(),{styles:s}=(0,v.q)(),{styles:l}=R(),o=(0,b.useMemo)(()=>(0,k.$)(e??[],30),[e]),m=(0,k.z)(o);return(0,a.jsxs)("div",{className:l.drawerSection,children:[(0,a.jsxs)(c.f,{align:"center",justify:"space-between",gap:12,className:l.drawerHeader,wrap:"wrap",children:[(0,a.jsx)(B,{type:"secondary",className:"text-[13px] font-medium",children:t.formatMessage({id:"v2cfw.traffic.trendTitle",defaultMessage:"流量趋势（近 30 日）"})}),(0,a.jsxs)(r.L,{to:"/user/traffic",className:"inline-flex items-center gap-1 text-xs font-medium",children:[(0,a.jsx)("span",{children:t.formatMessage({id:"menu.v2cfwTraffic",defaultMessage:"流量记录"})}),(0,a.jsx)(i.f,{className:"text-[10px] rtl:rotate-180","aria-hidden":"true"})]})]}),void 0===e?(0,a.jsx)(g.f,{active:!0,paragraph:{rows:3}}):(0,a.jsxs)(u.f,{gutter:[20,16],align:"middle",children:[(0,a.jsx)(d.f,{xs:24,lg:9,children:(0,a.jsxs)(u.f,{gutter:[12,12],children:[(0,a.jsx)(d.f,{span:12,children:(0,a.jsxs)("div",{className:(0,f.q)(s.subtlePanel,"p-3.5"),children:[(0,a.jsxs)(c.f,{align:"center",gap:6,children:[(0,a.jsx)("span",{className:"inline-block h-2 w-2 rounded-full",style:{backgroundColor:n.colorPrimary},"aria-hidden":"true"}),(0,a.jsx)(B,{type:"secondary",className:"text-xs",children:t.formatMessage({id:"component.trafficList.actualUpload",defaultMessage:"实际上行"})})]}),(0,a.jsx)(z,{level:4,className:(0,f.q)(s.tabular,"!mb-0 !mt-1"),children:(0,k.y)(m.upload,t.locale)})]})}),(0,a.jsx)(d.f,{span:12,children:(0,a.jsxs)("div",{className:(0,f.q)(s.subtlePanel,"p-3.5"),children:[(0,a.jsxs)(c.f,{align:"center",gap:6,children:[(0,a.jsx)("span",{className:"inline-block h-2 w-2 rounded-full",style:{backgroundColor:n.colorInfo},"aria-hidden":"true"}),(0,a.jsx)(B,{type:"secondary",className:"text-xs",children:t.formatMessage({id:"component.trafficList.actualDownload",defaultMessage:"实际下行"})})]}),(0,a.jsx)(z,{level:4,className:(0,f.q)(s.tabular,"!mb-0 !mt-1"),children:(0,k.y)(m.download,t.locale)})]})}),(0,a.jsx)(d.f,{span:12,children:(0,a.jsxs)("div",{className:(0,f.q)(s.subtlePanel,"p-3.5"),children:[(0,a.jsx)(B,{type:"secondary",className:"block text-xs",children:t.formatMessage({id:"v2cfw.traffic.dailyAvg",defaultMessage:"日均消耗"})}),(0,a.jsx)(B,{strong:!0,className:(0,f.q)(s.tabular,"mt-1 block text-base"),children:(0,k.y)(m.dailyAvg,t.locale)})]})}),(0,a.jsx)(d.f,{span:12,children:(0,a.jsxs)("div",{className:(0,f.q)(s.subtlePanel,"p-3.5"),children:[(0,a.jsx)(B,{type:"secondary",className:"block text-xs",children:t.formatMessage({id:"v2cfw.traffic.latestDay",defaultMessage:"今日计费流量"})}),(0,a.jsx)(B,{strong:!0,className:(0,f.q)(s.tabular,"mt-1 block text-base"),children:(0,k.y)(m.latestBilled,t.locale)})]})})]})}),(0,a.jsx)(d.f,{xs:24,lg:15,children:(0,a.jsx)($.f,{points:o,height:176})})]})]})}e.s(["default",0,()=>{let[e,i]=(0,b.useState)(),[d,c]=(0,b.useState)(),[u,g]=(0,b.useState)(0),[p,h]=(0,b.useState)(H),x=(0,r.R)(),{styles:$}=R();return(0,b.useEffect)(()=>{let e=!0;return i(void 0),(0,j.s)().then(({data:a})=>{e&&i(Array.isArray(a)?a:[])}).catch(()=>{e&&i(null)}),()=>{e=!1}},[u]),(0,b.useEffect)(()=>{if(!p||void 0!==d)return;let e=!0;return(0,j.j)().then(({data:a})=>{e&&c(Array.isArray(a)?a:[])}).catch(()=>{e&&c(null)}),()=>{e=!1}},[p,d]),(0,a.jsxs)(s.f,{header:{title:!1},children:[(0,a.jsx)(y.f,{compact:!0,compactExtra:(0,a.jsx)(o.f,{size:"large","aria-expanded":p,className:(0,f.q)(p&&$.toggleBtnActive),onClick:()=>{h(e=>{let a=!e;try{localStorage.setItem(P,a?"1":"0")}catch{}return a})},children:(0,a.jsxs)(m.f,{size:6,children:[(0,a.jsx)(n.f,{"aria-hidden":"true"}),(0,a.jsx)("span",{children:x.formatMessage({id:"v2cfw.traffic.trendShort",defaultMessage:"流量趋势"})}),(0,a.jsx)(t.f,{className:(0,f.q)($.chevron,p&&$.chevronOpen),"aria-hidden":"true"})]})}),footer:p?(0,a.jsx)(O,{logs:d}):void 0}),(0,a.jsx)("div",{className:"mt-4",children:void 0===e?(0,a.jsx)(w.f,{}):null===e?(0,a.jsx)(l.f,{type:"error",showIcon:!0,title:x.formatMessage({id:"pages.node.loadError",defaultMessage:"无法加载节点。"}),action:(0,a.jsx)(o.f,{size:"small",onClick:()=>g(e=>e+1),children:x.formatMessage({id:"v2cfw.retry",defaultMessage:"重试"})})}):(0,a.jsx)(D,{data:e})})]})}],48490)}])})();