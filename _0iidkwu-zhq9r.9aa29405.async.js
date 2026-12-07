(()=>{"use strict";(globalThis.utooChunk_ant_design_pro||(globalThis.utooChunk_ant_design_pro=[])).push(["object"==typeof document?document.currentScript:void 0,75944,e=>{var a=e.i(91788),s={icon:{tag:"svg",attrs:{viewBox:"64 64 896 896",focusable:"false"},children:[{tag:"path",attrs:{d:"M880 112c-3.8 0-7.7.7-11.6 2.3L292 345.9H128c-8.8 0-16 7.4-16 16.6v299c0 9.2 7.2 16.6 16 16.6h101.7c-3.7 11.6-5.7 23.9-5.7 36.4 0 65.9 53.8 119.5 120 119.5 55.4 0 102.1-37.6 115.9-88.4l408.6 164.2c3.9 1.5 7.8 2.3 11.6 2.3 16.9 0 32-14.2 32-33.2V145.2C912 126.2 897 112 880 112zM344 762.3c-26.5 0-48-21.4-48-47.8 0-11.2 3.9-21.9 11-30.4l84.9 34.1c-2 24.6-22.7 44.1-47.9 44.1zm496 58.4L318.8 611.3l-12.9-5.2H184V417.9h121.9l12.9-5.2L840 203.3v617.4z"}}]},name:"notification",theme:"outlined"},t=e.i(87027);function r(){return(r=Object.assign.bind()).apply(this,arguments)}let n=a.forwardRef((e,n)=>a.createElement(t.f,r({},e,{ref:n,icon:s})));e.s(["f",0,n],75944)},87819,e=>{var a=e.i(91398),s=e.i(3112),t=e.i(76820),r=e.i(45538),n=e.i(91788),i=e.i(89221),l=e.i(12047),o=e.i(69688),c=e.i(35898),d=e.i(79908),f=e.i(195),x=e.i(60370);let{Text:m}=x.f;var h=()=>{let e,s,t,r,i,{initialState:l}=(0,c.s)("@@initialState"),x=(0,c.R)(),h=l?.v2cfwUser?.banDeadline,[p,g]=(0,n.useState)(Date.now),u=h?Math.ceil((h-p)/1e3):0;return((0,n.useEffect)(()=>{if(!h)return;let e=()=>{let e=Date.now();g(e),e>=h&&window.clearInterval(a)},a=window.setInterval(e,1e3);return e(),()=>window.clearInterval(a)},[h]),u<=0)?null:(0,a.jsx)("div",{className:"mb-4",children:(0,a.jsx)(d.f,{type:u<=86400?"error":u<=259200?"warning":"info",icon:(0,a.jsx)(o.f,{}),showIcon:!0,closable:!0,title:(0,a.jsx)(m,{children:x.formatMessage({id:"component.banned.accountWillBeBannedSoon",defaultMessage:"您的账户已长期无充值/使用记录，已被标记为僵尸账户，系统将在 {time} 后进行自动封禁。"},{time:(0,a.jsx)(m,{strong:!0,type:u<=86400?"danger":u<=259200?"warning":"secondary",style:{fontVariantNumeric:"tabular-nums"},children:(e=Math.floor(u/86400),s=Math.floor(u/3600)%24,t=Math.floor(u/60)%60,r=u%60,i=[],e>0&&i.push(`${e}${x.formatMessage({id:"component.banned.day",defaultMessage:"天"})}`),s>0&&i.push(`${s}${x.formatMessage({id:"component.banned.hour",defaultMessage:"小时"})}`),t>0&&i.push(`${t}${x.formatMessage({id:"component.banned.minute",defaultMessage:"分钟"})}`),(r>0||0===i.length)&&i.push(`${r}${x.formatMessage({id:"component.banned.second",defaultMessage:"秒"})}`),i.join(" "))})})}),description:(0,a.jsxs)(f.f,{align:"center",justify:"space-between",gap:12,wrap:"wrap",children:[(0,a.jsx)(m,{type:"secondary",children:x.formatMessage({id:"component.banned.takeActionNow",defaultMessage:"请立即查看 “文档/平台规则/2、僵尸账户清理规则” 以保护您的账户。"})}),(0,a.jsxs)(c.L,{to:"/knowledge",className:"text-xs font-medium",children:[x.formatMessage({id:"menu.v2cfwKnowledge",defaultMessage:"文档"})," ","→"]})]})})})},p=e.i(75944),g=e.i(86111),u=e.i(13367),b=e.i(46077),j=e.i(65372),y=e.i(81867),v=e.i(43330),N=e.i(27830),w=e.i(94834),M=e.i(53600),k=e.i(2078),$=e.i(94361);let{Text:S}=x.f,C={img:M.A},z=(0,N.o)(({token:e,isDarkMode:a,css:s})=>{let t=a?"rgba(255, 255, 255, 0.06)":"rgba(15, 23, 42, 0.06)";return{banner:s`
      background: ${a?"linear-gradient(90deg, rgba(79, 110, 247, 0.14) 0%, rgba(17, 20, 29, 0.96) 40%, rgba(17, 20, 29, 0.96) 100%)":"linear-gradient(90deg, rgba(59, 91, 255, 0.08) 0%, #ffffff 38%, #ffffff 100%)"} !important;
      border: 1px solid
        ${a?$.A.borderStrong:$.v.border} !important;
      border-radius: 14px !important;
    `,pill:s`
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 3px 10px;
      border-radius: 999px;
      background: ${e.colorPrimary};
      color: #ffffff;
      font-size: 12px;
      font-weight: 600;
      white-space: nowrap;
      flex-shrink: 0;
    `,countBadge:s`
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-width: 18px;
      height: 18px;
      padding-inline: 5px;
      border-radius: 999px;
      background: ${a?"rgba(255, 255, 255, 0.08)":"rgba(15, 23, 42, 0.06)"};
      color: ${e.colorTextSecondary};
      font-size: 11px;
      font-weight: 600;
      font-variant-numeric: tabular-nums;
    `,titleBtn:s`
      flex: 1;
      min-width: 0;
      border: 0;
      padding: 0;
      background: transparent;
      color: ${e.colorText};
      text-align: start;
      cursor: pointer;
      transition: color 0.15s ease;

      &:hover {
        color: ${e.colorPrimary};
      }
    `,titleHeading:s`
      margin: 0;
      color: inherit;
      font-size: 14px;
      font-weight: 500;
      line-height: 1.45;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    `,multiHeader:s`
      padding-bottom: 10px;
      border-bottom: 1px solid ${t};
    `,multiList:s`
      display: flex;
      flex-direction: column;
      margin-top: 4px;
    `,multiRow:s`
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      width: calc(100% + 20px);
      padding: 8px 10px;
      margin-inline: -10px;
      border: 0;
      border-radius: 10px;
      background: transparent;
      color: ${e.colorText};
      text-align: start;
      cursor: pointer;
      transition:
        background-color 0.15s ease,
        color 0.15s ease;

      & + & {
        border-top: 1px solid ${t};
        border-top-left-radius: 0;
        border-top-right-radius: 0;
      }

      &:hover {
        background: ${a?"rgba(255, 255, 255, 0.035)":"rgba(59, 91, 255, 0.04)"};
        color: ${e.colorPrimary};
      }
    `,rowDot:s`
      width: 6px;
      height: 6px;
      border-radius: 999px;
      background: ${e.colorPrimary};
      opacity: 0.75;
      flex-shrink: 0;
    `,tagPill:s`
      display: inline-flex;
      align-items: center;
      padding: 2px 8px;
      border-radius: 999px;
      background: ${a?"rgba(34, 211, 238, 0.12)":"rgba(59, 91, 255, 0.08)"};
      border: 1px solid
        ${a?"rgba(34, 211, 238, 0.24)":"rgba(59, 91, 255, 0.18)"};
      color: ${a?"#67E8F9":e.colorPrimary};
      font-size: 11px;
      font-weight: 500;
      line-height: 1.3;
      white-space: nowrap;
      flex-shrink: 0;
    `,allLink:s`
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 4px 10px;
      border-radius: 999px;
      border: 1px solid
        ${a?$.A.border:$.v.border};
      color: ${e.colorTextSecondary};
      font-size: 12px;
      font-weight: 500;
      text-decoration: none;
      white-space: nowrap;
      transition:
        border-color 0.15s ease,
        color 0.15s ease;

      &:hover {
        color: ${e.colorPrimary};
        border-color: ${e.colorPrimary};
      }
    `}});var T=()=>{let[e,s]=(0,n.useState)([]),[t,r]=(0,n.useState)("loading"),[i,o]=(0,n.useState)(0),[x,m]=(0,n.useState)(!1),[h,N]=(0,n.useState)({title:"",content:"",img_url:"",created_at:0}),T=(0,c.R)(),{styles:L}=z(),{styles:_}=(0,$.q)();(0,n.useEffect)(()=>{let e=!0;return(0,l.L)().then(({data:a})=>{e&&(s(Array.isArray(a)?a:[]),r("ready"))}).catch(()=>{e&&r("error")}),()=>{e=!1}},[i]);let A=e.slice(0,3),H=e.length>3,I=e=>{N(e),m(!0)},P=(0,a.jsxs)(c.L,{to:"/announcement",className:L.allLink,children:[(0,a.jsxs)("span",{children:[T.formatMessage({id:"v2cfw.notice.viewAll",defaultMessage:"查看全部"}),H?` (${e.length})`:""]}),(0,a.jsx)(g.f,{className:"text-[10px] rtl:rotate-180","aria-hidden":"true"})]});return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(b.f,{variant:"borderless",className:e.length>0?L.banner:_.surfaceCard,styles:{body:{padding:A.length>1?"14px 18px 10px":"12px 16px"}},children:"loading"===t?(0,a.jsx)(y.f,{active:!0,title:{width:"45%"},paragraph:!1}):"error"===t?(0,a.jsx)(d.f,{type:"error",showIcon:!0,title:T.formatMessage({id:"pages.announcement.loadError",defaultMessage:"Could not load announcements."}),action:(0,a.jsx)(u.f,{size:"small",onClick:()=>{r("loading"),o(e=>e+1)},children:T.formatMessage({id:"v2cfw.retry",defaultMessage:"Retry"})})}):0===A.length?(0,a.jsx)(f.f,{align:"center",justify:"space-between",gap:12,children:(0,a.jsxs)(f.f,{align:"center",gap:10,children:[(0,a.jsxs)("span",{className:L.pill,children:[(0,a.jsx)(p.f,{"aria-hidden":"true"}),T.formatMessage({id:"pages.dashboard.notices",defaultMessage:"公告"})]}),(0,a.jsx)(S,{type:"secondary",children:T.formatMessage({id:"pages.announcement.noNotices",defaultMessage:"No announcements."})})]})}):1===A.length?(0,a.jsxs)(f.f,{align:"center",justify:"space-between",gap:12,wrap:"wrap",children:[(0,a.jsxs)(f.f,{align:"center",gap:10,className:"min-w-0 flex-1",children:[(0,a.jsxs)("span",{className:L.pill,children:[(0,a.jsx)(p.f,{"aria-hidden":"true"}),T.formatMessage({id:"pages.dashboard.notices",defaultMessage:"公告"})]}),(0,a.jsx)("button",{type:"button",className:L.titleBtn,onClick:()=>I(A[0]),title:A[0].title,children:(0,a.jsx)("h4",{className:L.titleHeading,children:A[0].title})})]}),(0,a.jsxs)(f.f,{align:"center",gap:8,className:"shrink-0",children:[A[0].tags?.slice(0,2).map(e=>(0,a.jsx)("span",{className:`${L.tagPill} hidden sm:inline-flex`,children:e},`tag-${A[0].id}-${e}`)),(0,a.jsx)(S,{type:"secondary",className:"hidden shrink-0 text-xs md:inline",style:{fontVariantNumeric:"tabular-nums"},children:w.default.unix(A[0].created_at).format("ll")})]})]}):(0,a.jsxs)("div",{children:[(0,a.jsxs)(f.f,{align:"center",justify:"space-between",gap:12,className:L.multiHeader,children:[(0,a.jsxs)(f.f,{align:"center",gap:8,children:[(0,a.jsxs)("span",{className:L.pill,children:[(0,a.jsx)(p.f,{"aria-hidden":"true"}),T.formatMessage({id:"pages.dashboard.notices",defaultMessage:"公告"})]}),(0,a.jsx)("span",{className:L.countBadge,children:e.length})]}),P]}),(0,a.jsx)("div",{className:L.multiList,children:A.map((e,s)=>(0,a.jsxs)("button",{type:"button",className:L.multiRow,onClick:()=>I(e),title:e.title,children:[(0,a.jsxs)(f.f,{align:"center",gap:10,className:"min-w-0 flex-1",children:[(0,a.jsx)("span",{className:L.rowDot,"aria-hidden":"true"}),(0,a.jsx)("h4",{className:L.titleHeading,children:e.title})]}),(0,a.jsxs)(f.f,{align:"center",gap:8,className:"shrink-0",children:[e.tags?.slice(0,2).map(t=>(0,a.jsx)("span",{className:`${L.tagPill} hidden sm:inline-flex`,children:t},`tag-${e.id??s}-${t}`)),(0,a.jsx)(S,{type:"secondary",className:"hidden text-xs sm:inline",style:{fontVariantNumeric:"tabular-nums"},children:w.default.unix(e.created_at).format("ll")}),(0,a.jsx)(g.f,{className:"text-[10px] opacity-45 rtl:rotate-180","aria-hidden":"true"})]})]},e.id??`notice-${s}`))})]})}),(0,a.jsxs)(j.f,{title:h.title,style:{top:44},width:680,open:x,onCancel:()=>m(!1),footer:null,focusable:{focusTriggerAfterClose:!1},children:[(0,a.jsxs)("div",{className:"mb-3 flex flex-wrap items-center gap-2",children:[h.tags?.map(e=>(0,a.jsx)(v.f,{color:"processing",variant:"filled",children:e},e)),h.created_at>0&&(0,a.jsx)(S,{type:"secondary",className:"text-xs",children:w.default.unix(h.created_at).format("LLL")})]}),(0,a.jsxs)(M.H,{children:[h.img_url&&(0,a.jsx)(M.j,{src:h.img_url,alt:h.title,className:"mb-4"}),(0,a.jsx)(k.f,{markdown:h.content,components:C,variant:"article"},h.id)]})]})]})},L={icon:{tag:"svg",attrs:{viewBox:"64 64 896 896",focusable:"false"},children:[{tag:"path",attrs:{d:"M888 680h-54V540H546v-92h238c8.8 0 16-7.2 16-16V168c0-8.8-7.2-16-16-16H240c-8.8 0-16 7.2-16 16v264c0 8.8 7.2 16 16 16h238v92H190v140h-54c-4.4 0-8 3.6-8 8v176c0 4.4 3.6 8 8 8h176c4.4 0 8-3.6 8-8V688c0-4.4-3.6-8-8-8h-54v-72h220v72h-54c-4.4 0-8 3.6-8 8v176c0 4.4 3.6 8 8 8h176c4.4 0 8-3.6 8-8V688c0-4.4-3.6-8-8-8h-54v-72h220v72h-54c-4.4 0-8 3.6-8 8v176c0 4.4 3.6 8 8 8h176c4.4 0 8-3.6 8-8V688c0-4.4-3.6-8-8-8zM256 805.3c0 1.5-1.2 2.7-2.7 2.7h-58.7c-1.5 0-2.7-1.2-2.7-2.7v-58.7c0-1.5 1.2-2.7 2.7-2.7h58.7c1.5 0 2.7 1.2 2.7 2.7v58.7zm288 0c0 1.5-1.2 2.7-2.7 2.7h-58.7c-1.5 0-2.7-1.2-2.7-2.7v-58.7c0-1.5 1.2-2.7 2.7-2.7h58.7c1.5 0 2.7 1.2 2.7 2.7v58.7zM288 384V216h448v168H288zm544 421.3c0 1.5-1.2 2.7-2.7 2.7h-58.7c-1.5 0-2.7-1.2-2.7-2.7v-58.7c0-1.5 1.2-2.7 2.7-2.7h58.7c1.5 0 2.7 1.2 2.7 2.7v58.7zM360 300a40 40 0 1080 0 40 40 0 10-80 0z"}}]},name:"cluster",theme:"outlined"},_=e.i(87027);function A(){return(A=Object.assign.bind()).apply(this,arguments)}let H=n.forwardRef((e,a)=>n.createElement(_.f,A({},e,{ref:a,icon:L})));var I=e.i(39561),P=e.i(44788),E=e.i(69930),V=e.i(63382),R=e.i(56206);let{Title:q,Text:B}=x.f,D=[{code:"HK",pattern:/香港|hong\s*kong|\bhk\b|🇭🇰/i},{code:"JP",pattern:/日本|东京|大阪|japan|tokyo|\bjp\b|🇯🇵/i},{code:"SG",pattern:/新加坡|狮城|singapore|\bsg\b|🇸🇬/i},{code:"US",pattern:/美国|洛杉矶|硅谷|usa|\bus\b|🇺🇸/i},{code:"TW",pattern:/台湾|台北|taiwan|\btw\b|🇹🇼/i},{code:"EU",pattern:/欧洲|德国|英国|法兰克福|伦敦|\beu\b|🇩🇪|🇬🇧/i}],O=(0,N.o)(({token:e,css:a})=>({kpiCard:a`
    display: block;
    height: 100%;
    text-decoration: none;
  `,subtleIcon:a`
    font-size: 17px;
    color: ${e.colorTextTertiary};
  `,value:a`
    margin: 12px 0 8px !important;
    font-size: 32px !important;
    line-height: 1.1 !important;
    font-weight: 700 !important;
    letter-spacing: -0.025em;
    font-variant-numeric: tabular-nums;
  `,regionDot:a`
    display: inline-flex;
    align-items: center;
    gap: 4px;
    font-size: 11px;
    font-weight: 600;
    color: ${e.colorTextSecondary};
  `}));var W=({data:e,onRetry:s})=>{let i=(0,c.R)(),{token:o}=V.f.useToken(),{styles:x}=(0,$.q)(),{styles:m}=O(),[h,p]=(0,n.useState)();(0,n.useEffect)(()=>{let e=!0;return(0,l.s)().then(({data:a})=>{if(!e)return;let s=Array.isArray(a)?a:[],t=s.filter(e=>1===Number(e.is_online)),r=new Set;for(let e of t)for(let a of D)if(a.pattern.test(e.name??"")){r.add(a.code);break}p({online:t.length,total:s.length,regions:Array.from(r).slice(0,4)})}).catch(()=>{e&&p(null)}),()=>{e=!1}},[]);let g=i.formatMessage({id:"pages.dashboard.overview",defaultMessage:"总览"});if(void 0===e)return(0,a.jsxs)("section",{className:"relative",children:[(0,a.jsx)("h4",{className:"sr-only",children:g}),(0,a.jsx)(r.f,{gutter:[16,16],children:[1,2,3,4].map(e=>(0,a.jsx)(t.f,{xs:12,md:6,children:(0,a.jsx)(b.f,{variant:"borderless",className:x.surfaceCard,children:(0,a.jsx)(y.f,{active:!0,paragraph:{rows:1}})})},e))})]});if(null===e)return(0,a.jsxs)("section",{className:"relative",children:[(0,a.jsx)("h4",{className:"sr-only",children:g}),(0,a.jsx)(b.f,{variant:"borderless",className:x.surfaceCard,children:(0,a.jsx)(d.f,{type:"error",showIcon:!0,title:i.formatMessage({id:"v2cfw.request.failed",defaultMessage:"请求失败，请重试。"}),action:(0,a.jsx)(u.f,{size:"small",onClick:s,children:i.formatMessage({id:"v2cfw.retry",defaultMessage:"重试"})})})})]});let j=Number(e[0]??0),N=Number(e[1]??0),w=Number(e[2]??0);return(0,a.jsxs)("section",{className:"relative",children:[(0,a.jsx)("h4",{className:"sr-only",children:g}),(0,a.jsxs)(r.f,{gutter:[16,16],children:[(0,a.jsx)(t.f,{xs:12,md:6,children:(0,a.jsx)(c.L,{to:"/user/order",className:m.kpiCard,children:(0,a.jsxs)(b.f,{variant:"borderless",className:(0,R.q)(x.interactiveCard,"h-full"),styles:{body:{padding:"20px 22px"}},children:[(0,a.jsxs)(f.f,{align:"center",justify:"space-between",children:[(0,a.jsx)(B,{type:"secondary",className:"text-[13px] font-medium",children:i.formatMessage({id:"pages.dashboard.pendingOrders",defaultMessage:"待付订单"})}),(0,a.jsx)(P.f,{className:m.subtleIcon,"aria-hidden":"true"})]}),(0,a.jsx)(q,{level:2,className:m.value,style:{color:j>0?o.colorError:o.colorText},children:j}),j>0?(0,a.jsx)(v.f,{color:"error",variant:"filled",className:"m-0 rounded-md text-xs",children:i.formatMessage({id:"component.orderList.status.pendingPayment",defaultMessage:"待支付"})}):(0,a.jsx)(B,{type:"secondary",className:"text-xs",children:i.formatMessage({id:"v2cfw.dashboard.allSettled",defaultMessage:"全部结清"})})]})})}),(0,a.jsx)(t.f,{xs:12,md:6,children:(0,a.jsx)(c.L,{to:"/user/ticket",className:m.kpiCard,children:(0,a.jsxs)(b.f,{variant:"borderless",className:(0,R.q)(x.interactiveCard,"h-full"),styles:{body:{padding:"20px 22px"}},children:[(0,a.jsxs)(f.f,{align:"center",justify:"space-between",children:[(0,a.jsx)(B,{type:"secondary",className:"text-[13px] font-medium",children:i.formatMessage({id:"pages.dashboard.pendingTickets",defaultMessage:"待办工单"})}),(0,a.jsx)(I.f,{className:m.subtleIcon,"aria-hidden":"true"})]}),(0,a.jsx)(q,{level:2,className:m.value,style:{color:N>0?o.colorWarning:o.colorText},children:N}),N>0?(0,a.jsx)(v.f,{color:"warning",variant:"filled",className:"m-0 rounded-md text-xs",children:i.formatMessage({id:"component.ticketList.status.opening",defaultMessage:"开启中"})}):(0,a.jsx)(B,{type:"secondary",className:"text-xs",children:i.formatMessage({id:"v2cfw.dashboard.noPendingTickets",defaultMessage:"暂无待办"})})]})})}),(0,a.jsx)(t.f,{xs:12,md:6,children:(0,a.jsx)(c.L,{to:"/user/invite",className:m.kpiCard,children:(0,a.jsxs)(b.f,{variant:"borderless",className:(0,R.q)(x.interactiveCard,"h-full"),styles:{body:{padding:"20px 22px"}},children:[(0,a.jsxs)(f.f,{align:"center",justify:"space-between",children:[(0,a.jsx)(B,{type:"secondary",className:"text-[13px] font-medium",children:i.formatMessage({id:"pages.dashboard.myInvitation",defaultMessage:"我的邀请"})}),(0,a.jsx)(E.f,{className:m.subtleIcon,"aria-hidden":"true"})]}),(0,a.jsx)(q,{level:2,className:m.value,children:w}),(0,a.jsxs)(v.f,{color:"success",variant:"filled",className:"m-0 rounded-md text-xs",children:[i.formatMessage({id:"menu.v2cfwInvite",defaultMessage:"邀请返利"})," ","→"]})]})})}),(0,a.jsx)(t.f,{xs:12,md:6,children:(0,a.jsx)(c.L,{to:"/node",className:m.kpiCard,children:(0,a.jsxs)(b.f,{variant:"borderless",className:(0,R.q)(x.interactiveCard,"h-full"),styles:{body:{padding:"20px 22px"}},children:[(0,a.jsxs)(f.f,{align:"center",justify:"space-between",children:[(0,a.jsx)(B,{type:"secondary",className:"text-[13px] font-medium",children:i.formatMessage({id:"pages.node.nodeStatus",defaultMessage:"节点状态"})}),(0,a.jsx)(H,{style:{fontSize:17,color:o.colorSuccess},"aria-hidden":"true"})]}),(0,a.jsx)(q,{level:2,className:m.value,children:h?(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)("span",{children:h.online}),(0,a.jsxs)(B,{type:"secondary",className:"text-base font-normal",style:{marginInlineStart:5},children:["/ ",h.total," ",i.formatMessage({id:"v2cfw.node.online",defaultMessage:"在线"})]})]}):"—"}),h&&h.regions.length>0?(0,a.jsx)(f.f,{gap:10,wrap:"wrap",children:h.regions.map(e=>(0,a.jsxs)("span",{className:m.regionDot,children:[(0,a.jsx)("span",{className:"inline-block h-1.5 w-1.5 rounded-full",style:{backgroundColor:o.colorInfo},"aria-hidden":"true"}),e]},e))}):(0,a.jsx)(B,{type:"secondary",className:"text-xs",children:i.formatMessage({id:"v2cfw.dashboard.nodesOnline",defaultMessage:"在线可用节点"})})]})})})]})]})},F=e.i(44165),U=e.i(47799);let{Text:K,Title:G}=x.f;function J(){let e=(0,c.R)(),{styles:s}=(0,$.q)(),[t,r]=(0,n.useState)();(0,n.useEffect)(()=>{let e=!0;return(0,l.j)().then(({data:a})=>{e&&r(Array.isArray(a)?a:[])}).catch(()=>{e&&r(null)}),()=>{e=!1}},[]);let i=(0,n.useMemo)(()=>t&&0!==t.length?[...t].filter(e=>Number(e.record_at)>0).sort((e,a)=>Number(a.record_at??0)-Number(e.record_at??0)).slice(0,7).reduce((e,a)=>e+(Number(a.u??0)+Number(a.d??0))*(Number(a.server_rate??1)||1),0):0,[t]);return(0,a.jsxs)(b.f,{variant:"borderless",className:`${s.surfaceCard} flex h-full flex-col`,classNames:{body:"flex min-h-0 flex-1 flex-col gap-3"},styles:{body:{padding:"20px 22px"}},children:[(0,a.jsxs)("div",{children:[(0,a.jsxs)(f.f,{align:"center",justify:"space-between",gap:8,children:[(0,a.jsx)(K,{type:"secondary",className:"text-[13px] font-medium",children:e.formatMessage({id:"v2cfw.dashboard.recentTraffic",defaultMessage:"近 7 日流量消耗"})}),(0,a.jsxs)(c.L,{to:"/user/traffic",className:"inline-flex items-center gap-1 text-xs font-medium",children:[(0,a.jsx)("span",{children:e.formatMessage({id:"menu.v2cfwTraffic",defaultMessage:"流量记录"})}),(0,a.jsx)(g.f,{className:"text-[10px] rtl:rotate-180","aria-hidden":"true"})]})]}),void 0===t?(0,a.jsx)(y.f,{active:!0,title:{width:120},paragraph:!1,className:"mt-2"}):(0,a.jsx)(G,{level:2,className:`!mb-0 !mt-1.5 ${s.tabular}`,style:{fontSize:28,lineHeight:1.2,fontWeight:700,letterSpacing:"-0.025em"},children:(0,F.f)(i)})]}),(0,a.jsx)("div",{className:"relative aspect-[3/1] min-h-0 min-[992px]:aspect-auto min-[992px]:flex-1",children:(0,a.jsx)("div",{className:"absolute inset-0",children:void 0===t?(0,a.jsx)(y.f.Node,{active:!0,styles:{root:{width:"100%",height:"100%"},content:{width:"100%",height:"100%"}}}):(0,a.jsx)(U.f,{logs:t??[],days:7,compact:!0})})})]})}e.s(["default",0,()=>{let[e,o]=(0,n.useState)(),[c,d]=(0,n.useState)(0);return(0,n.useEffect)(()=>{let e=!0;return(0,l.D)().then(({data:a})=>{e&&o(Array.isArray(a)?a:null)}).catch(()=>{e&&o(null)}),()=>{e=!1}},[c]),(0,a.jsxs)(s.f,{header:{title:!1},children:[(0,a.jsx)(h,{}),(0,a.jsx)(T,{}),(0,a.jsxs)(r.f,{gutter:[16,16],className:"mt-4",children:[(0,a.jsx)(t.f,{xs:24,lg:15,children:(0,a.jsx)(i.f,{})}),(0,a.jsx)(t.f,{xs:24,lg:9,className:"min-[992px]:[contain:size]",children:(0,a.jsx)(J,{})})]}),(0,a.jsx)("div",{className:"mt-4",children:(0,a.jsx)(W,{data:e,onRetry:()=>{o(void 0),d(e=>e+1)}})})]})}],87819)}])})();