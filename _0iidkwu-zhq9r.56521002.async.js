(()=>{"use strict";(globalThis.utooChunk_ant_design_pro||(globalThis.utooChunk_ant_design_pro=[])).push(["object"==typeof document?document.currentScript:void 0,75944,a=>{var b=a.i(91788),c={icon:{tag:"svg",attrs:{viewBox:"64 64 896 896",focusable:"false"},children:[{tag:"path",attrs:{d:"M880 112c-3.8 0-7.7.7-11.6 2.3L292 345.9H128c-8.8 0-16 7.4-16 16.6v299c0 9.2 7.2 16.6 16 16.6h101.7c-3.7 11.6-5.7 23.9-5.7 36.4 0 65.9 53.8 119.5 120 119.5 55.4 0 102.1-37.6 115.9-88.4l408.6 164.2c3.9 1.5 7.8 2.3 11.6 2.3 16.9 0 32-14.2 32-33.2V145.2C912 126.2 897 112 880 112zM344 762.3c-26.5 0-48-21.4-48-47.8 0-11.2 3.9-21.9 11-30.4l84.9 34.1c-2 24.6-22.7 44.1-47.9 44.1zm496 58.4L318.8 611.3l-12.9-5.2H184V417.9h121.9l12.9-5.2L840 203.3v617.4z"}}]},name:"notification",theme:"outlined"},d=a.i(87027);function e(){return(e=Object.assign.bind()).apply(this,arguments)}let f=b.forwardRef((a,f)=>b.createElement(d.f,e({},a,{ref:f,icon:c})));a.s(["f",0,f],75944)},87819,a=>{var b=a.i(91398),c=a.i(3112),d=a.i(76820),e=a.i(45538),f=a.i(91788),g=a.i(89221),h=a.i(12047),i=a.i(69688),j=a.i(35898),k=a.i(79908),l=a.i(195),m=a.i(60370);let{Text:n}=m.f;var o=()=>{let a,c,d,e,g,{initialState:h}=(0,j.s)("@@initialState"),m=(0,j.R)(),o=h?.v2cfwUser?.banDeadline,[p,q]=(0,f.useState)(Date.now),r=o?Math.ceil((o-p)/1e3):0;return((0,f.useEffect)(()=>{if(!o)return;let a=()=>{let a=Date.now();q(a),a>=o&&window.clearInterval(b)},b=window.setInterval(a,1e3);return a(),()=>window.clearInterval(b)},[o]),r<=0)?null:(0,b.jsx)("div",{className:"mb-4",children:(0,b.jsx)(k.f,{type:r<=86400?"error":r<=259200?"warning":"info",icon:(0,b.jsx)(i.f,{}),showIcon:!0,closable:!0,title:(0,b.jsx)(n,{children:m.formatMessage({id:"component.banned.accountWillBeBannedSoon",defaultMessage:"您的账户已长期无充值/使用记录，已被标记为僵尸账户，系统将在 {time} 后进行自动封禁。"},{time:(0,b.jsx)(n,{strong:!0,type:r<=86400?"danger":r<=259200?"warning":"secondary",style:{fontVariantNumeric:"tabular-nums"},children:(a=Math.floor(r/86400),c=Math.floor(r/3600)%24,d=Math.floor(r/60)%60,e=r%60,g=[],a>0&&g.push(`${a}${m.formatMessage({id:"component.banned.day",defaultMessage:"天"})}`),c>0&&g.push(`${c}${m.formatMessage({id:"component.banned.hour",defaultMessage:"小时"})}`),d>0&&g.push(`${d}${m.formatMessage({id:"component.banned.minute",defaultMessage:"分钟"})}`),(e>0||0===g.length)&&g.push(`${e}${m.formatMessage({id:"component.banned.second",defaultMessage:"秒"})}`),g.join(" "))})})}),description:(0,b.jsxs)(l.f,{align:"center",justify:"space-between",gap:12,wrap:"wrap",children:[(0,b.jsx)(n,{type:"secondary",children:m.formatMessage({id:"component.banned.takeActionNow",defaultMessage:"请立即查看 “文档/平台规则/2、僵尸账户清理规则” 以保护您的账户。"})}),(0,b.jsxs)(j.L,{to:"/knowledge",className:"text-xs font-medium",children:[m.formatMessage({id:"menu.v2cfwKnowledge",defaultMessage:"文档"})," ","→"]})]})})})},p=a.i(75944),q=a.i(86111),r=a.i(13367),s=a.i(46077),t=a.i(65372),u=a.i(81867),v=a.i(43330),w=a.i(27830),x=a.i(94834),y=a.i(53600),z=a.i(2078),A=a.i(94361);let{Text:B}=m.f,C={img:y.A},D=(0,w.o)(({token:a,isDarkMode:b,css:c})=>{let d=b?"rgba(255, 255, 255, 0.06)":"rgba(15, 23, 42, 0.06)";return{banner:c`
      background: ${b?"linear-gradient(90deg, rgba(79, 110, 247, 0.14) 0%, rgba(17, 20, 29, 0.96) 40%, rgba(17, 20, 29, 0.96) 100%)":"linear-gradient(90deg, rgba(59, 91, 255, 0.08) 0%, #ffffff 38%, #ffffff 100%)"} !important;
      border: 1px solid
        ${b?A.A.borderStrong:A.v.border} !important;
      border-radius: 14px !important;
    `,pill:c`
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 3px 10px;
      border-radius: 999px;
      background: ${a.colorPrimary};
      color: #ffffff;
      font-size: 12px;
      font-weight: 600;
      white-space: nowrap;
      flex-shrink: 0;
    `,countBadge:c`
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-width: 18px;
      height: 18px;
      padding-inline: 5px;
      border-radius: 999px;
      background: ${b?"rgba(255, 255, 255, 0.08)":"rgba(15, 23, 42, 0.06)"};
      color: ${a.colorTextSecondary};
      font-size: 11px;
      font-weight: 600;
      font-variant-numeric: tabular-nums;
    `,titleBtn:c`
      flex: 1;
      min-width: 0;
      border: 0;
      padding: 0;
      background: transparent;
      color: ${a.colorText};
      text-align: start;
      cursor: pointer;
      transition: color 0.15s ease;

      &:hover {
        color: ${a.colorPrimary};
      }
    `,titleHeading:c`
      margin: 0;
      color: inherit;
      font-size: 14px;
      font-weight: 500;
      line-height: 1.45;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    `,multiHeader:c`
      padding-bottom: 10px;
      border-bottom: 1px solid ${d};
    `,multiList:c`
      display: flex;
      flex-direction: column;
      margin-top: 4px;
    `,multiRow:c`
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
      color: ${a.colorText};
      text-align: start;
      cursor: pointer;
      transition:
        background-color 0.15s ease,
        color 0.15s ease;

      & + & {
        border-top: 1px solid ${d};
        border-top-left-radius: 0;
        border-top-right-radius: 0;
      }

      &:hover {
        background: ${b?"rgba(255, 255, 255, 0.035)":"rgba(59, 91, 255, 0.04)"};
        color: ${a.colorPrimary};
      }
    `,rowDot:c`
      width: 6px;
      height: 6px;
      border-radius: 999px;
      background: ${a.colorPrimary};
      opacity: 0.75;
      flex-shrink: 0;
    `,tagPill:c`
      display: inline-flex;
      align-items: center;
      padding: 2px 8px;
      border-radius: 999px;
      background: ${b?"rgba(34, 211, 238, 0.12)":"rgba(59, 91, 255, 0.08)"};
      border: 1px solid
        ${b?"rgba(34, 211, 238, 0.24)":"rgba(59, 91, 255, 0.18)"};
      color: ${b?"#67E8F9":a.colorPrimary};
      font-size: 11px;
      font-weight: 500;
      line-height: 1.3;
      white-space: nowrap;
      flex-shrink: 0;
    `,allLink:c`
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 4px 10px;
      border-radius: 999px;
      border: 1px solid
        ${b?A.A.border:A.v.border};
      color: ${a.colorTextSecondary};
      font-size: 12px;
      font-weight: 500;
      text-decoration: none;
      white-space: nowrap;
      transition:
        border-color 0.15s ease,
        color 0.15s ease;

      &:hover {
        color: ${a.colorPrimary};
        border-color: ${a.colorPrimary};
      }
    `}});var E=()=>{let[a,c]=(0,f.useState)([]),[d,e]=(0,f.useState)("loading"),[g,i]=(0,f.useState)(0),[m,n]=(0,f.useState)(!1),[o,w]=(0,f.useState)({title:"",content:"",img_url:"",created_at:0}),E=(0,j.R)(),{styles:F}=D(),{styles:G}=(0,A.q)();(0,f.useEffect)(()=>{let a=!0;return(0,h.L)().then(({data:b})=>{a&&(c(Array.isArray(b)?b:[]),e("ready"))}).catch(()=>{a&&e("error")}),()=>{a=!1}},[g]);let H=a.slice(0,3),I=a.length>3,J=a=>{w(a),n(!0)},K=(0,b.jsxs)(j.L,{to:"/announcement",className:F.allLink,children:[(0,b.jsxs)("span",{children:[E.formatMessage({id:"v2cfw.notice.viewAll",defaultMessage:"查看全部"}),I?` (${a.length})`:""]}),(0,b.jsx)(q.f,{className:"text-[10px] rtl:rotate-180","aria-hidden":"true"})]});return(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(s.f,{variant:"borderless",className:a.length>0?F.banner:G.surfaceCard,styles:{body:{padding:H.length>1?"14px 18px 10px":"12px 16px"}},children:"loading"===d?(0,b.jsx)(u.f,{active:!0,title:{width:"45%"},paragraph:!1}):"error"===d?(0,b.jsx)(k.f,{type:"error",showIcon:!0,title:E.formatMessage({id:"pages.announcement.loadError",defaultMessage:"Could not load announcements."}),action:(0,b.jsx)(r.f,{size:"small",onClick:()=>{e("loading"),i(a=>a+1)},children:E.formatMessage({id:"v2cfw.retry",defaultMessage:"Retry"})})}):0===H.length?(0,b.jsx)(l.f,{align:"center",justify:"space-between",gap:12,children:(0,b.jsxs)(l.f,{align:"center",gap:10,children:[(0,b.jsxs)("span",{className:F.pill,children:[(0,b.jsx)(p.f,{"aria-hidden":"true"}),E.formatMessage({id:"pages.dashboard.notices",defaultMessage:"公告"})]}),(0,b.jsx)(B,{type:"secondary",children:E.formatMessage({id:"pages.announcement.noNotices",defaultMessage:"No announcements."})})]})}):1===H.length?(0,b.jsxs)(l.f,{align:"center",justify:"space-between",gap:12,wrap:"wrap",children:[(0,b.jsxs)(l.f,{align:"center",gap:10,className:"min-w-0 flex-1",children:[(0,b.jsxs)("span",{className:F.pill,children:[(0,b.jsx)(p.f,{"aria-hidden":"true"}),E.formatMessage({id:"pages.dashboard.notices",defaultMessage:"公告"})]}),(0,b.jsx)("button",{type:"button",className:F.titleBtn,onClick:()=>J(H[0]),title:H[0].title,children:(0,b.jsx)("h4",{className:F.titleHeading,children:H[0].title})})]}),(0,b.jsxs)(l.f,{align:"center",gap:8,className:"shrink-0",children:[H[0].tags?.slice(0,2).map(a=>(0,b.jsx)("span",{className:`${F.tagPill} hidden sm:inline-flex`,children:a},`tag-${H[0].id}-${a}`)),(0,b.jsx)(B,{type:"secondary",className:"hidden shrink-0 text-xs md:inline",style:{fontVariantNumeric:"tabular-nums"},children:x.default.unix(H[0].created_at).format("ll")})]})]}):(0,b.jsxs)("div",{children:[(0,b.jsxs)(l.f,{align:"center",justify:"space-between",gap:12,className:F.multiHeader,children:[(0,b.jsxs)(l.f,{align:"center",gap:8,children:[(0,b.jsxs)("span",{className:F.pill,children:[(0,b.jsx)(p.f,{"aria-hidden":"true"}),E.formatMessage({id:"pages.dashboard.notices",defaultMessage:"公告"})]}),(0,b.jsx)("span",{className:F.countBadge,children:a.length})]}),K]}),(0,b.jsx)("div",{className:F.multiList,children:H.map((a,c)=>(0,b.jsxs)("button",{type:"button",className:F.multiRow,onClick:()=>J(a),title:a.title,children:[(0,b.jsxs)(l.f,{align:"center",gap:10,className:"min-w-0 flex-1",children:[(0,b.jsx)("span",{className:F.rowDot,"aria-hidden":"true"}),(0,b.jsx)("h4",{className:F.titleHeading,children:a.title})]}),(0,b.jsxs)(l.f,{align:"center",gap:8,className:"shrink-0",children:[a.tags?.slice(0,2).map(d=>(0,b.jsx)("span",{className:`${F.tagPill} hidden sm:inline-flex`,children:d},`tag-${a.id??c}-${d}`)),(0,b.jsx)(B,{type:"secondary",className:"hidden text-xs sm:inline",style:{fontVariantNumeric:"tabular-nums"},children:x.default.unix(a.created_at).format("ll")}),(0,b.jsx)(q.f,{className:"text-[10px] opacity-45 rtl:rotate-180","aria-hidden":"true"})]})]},a.id??`notice-${c}`))})]})}),(0,b.jsxs)(t.f,{title:o.title,style:{top:44},width:680,open:m,onCancel:()=>n(!1),footer:null,focusable:{focusTriggerAfterClose:!1},children:[(0,b.jsxs)("div",{className:"mb-3 flex flex-wrap items-center gap-2",children:[o.tags?.map(a=>(0,b.jsx)(v.f,{color:"processing",variant:"filled",children:a},a)),o.created_at>0&&(0,b.jsx)(B,{type:"secondary",className:"text-xs",children:x.default.unix(o.created_at).format("LLL")})]}),(0,b.jsxs)(y.H,{children:[o.img_url&&(0,b.jsx)(y.j,{src:o.img_url,alt:o.title,className:"mb-4"}),(0,b.jsx)(z.f,{markdown:o.content,components:C,variant:"article"},o.id)]})]})]})},F={icon:{tag:"svg",attrs:{viewBox:"64 64 896 896",focusable:"false"},children:[{tag:"path",attrs:{d:"M888 680h-54V540H546v-92h238c8.8 0 16-7.2 16-16V168c0-8.8-7.2-16-16-16H240c-8.8 0-16 7.2-16 16v264c0 8.8 7.2 16 16 16h238v92H190v140h-54c-4.4 0-8 3.6-8 8v176c0 4.4 3.6 8 8 8h176c4.4 0 8-3.6 8-8V688c0-4.4-3.6-8-8-8h-54v-72h220v72h-54c-4.4 0-8 3.6-8 8v176c0 4.4 3.6 8 8 8h176c4.4 0 8-3.6 8-8V688c0-4.4-3.6-8-8-8h-54v-72h220v72h-54c-4.4 0-8 3.6-8 8v176c0 4.4 3.6 8 8 8h176c4.4 0 8-3.6 8-8V688c0-4.4-3.6-8-8-8zM256 805.3c0 1.5-1.2 2.7-2.7 2.7h-58.7c-1.5 0-2.7-1.2-2.7-2.7v-58.7c0-1.5 1.2-2.7 2.7-2.7h58.7c1.5 0 2.7 1.2 2.7 2.7v58.7zm288 0c0 1.5-1.2 2.7-2.7 2.7h-58.7c-1.5 0-2.7-1.2-2.7-2.7v-58.7c0-1.5 1.2-2.7 2.7-2.7h58.7c1.5 0 2.7 1.2 2.7 2.7v58.7zM288 384V216h448v168H288zm544 421.3c0 1.5-1.2 2.7-2.7 2.7h-58.7c-1.5 0-2.7-1.2-2.7-2.7v-58.7c0-1.5 1.2-2.7 2.7-2.7h58.7c1.5 0 2.7 1.2 2.7 2.7v58.7zM360 300a40 40 0 1080 0 40 40 0 10-80 0z"}}]},name:"cluster",theme:"outlined"},G=a.i(87027);function H(){return(H=Object.assign.bind()).apply(this,arguments)}let I=f.forwardRef((a,b)=>f.createElement(G.f,H({},a,{ref:b,icon:F})));var J=a.i(39561),K=a.i(44788),L=a.i(69930),M=a.i(63382),N=a.i(56206);let{Title:O,Text:P}=m.f,Q=[{code:"HK",pattern:/香港|hong\s*kong|\bhk\b|🇭🇰/i},{code:"JP",pattern:/日本|东京|大阪|japan|tokyo|\bjp\b|🇯🇵/i},{code:"SG",pattern:/新加坡|狮城|singapore|\bsg\b|🇸🇬/i},{code:"US",pattern:/美国|洛杉矶|硅谷|usa|\bus\b|🇺🇸/i},{code:"TW",pattern:/台湾|台北|taiwan|\btw\b|🇹🇼/i},{code:"EU",pattern:/欧洲|德国|英国|法兰克福|伦敦|\beu\b|🇩🇪|🇬🇧/i}],R=(0,w.o)(({token:a,css:b})=>({kpiCard:b`
    display: block;
    height: 100%;
    text-decoration: none;
  `,subtleIcon:b`
    font-size: 17px;
    color: ${a.colorTextTertiary};
  `,value:b`
    margin: 12px 0 8px !important;
    font-size: 32px !important;
    line-height: 1.1 !important;
    font-weight: 700 !important;
    letter-spacing: -0.025em;
    font-variant-numeric: tabular-nums;
  `,regionDot:b`
    display: inline-flex;
    align-items: center;
    gap: 4px;
    font-size: 11px;
    font-weight: 600;
    color: ${a.colorTextSecondary};
  `}));var S=({data:a,onRetry:c})=>{let g=(0,j.R)(),{token:i}=M.f.useToken(),{styles:m}=(0,A.q)(),{styles:n}=R(),[o,p]=(0,f.useState)();(0,f.useEffect)(()=>{let a=!0;return(0,h.s)().then(({data:b})=>{if(!a)return;let c=Array.isArray(b)?b:[],d=c.filter(a=>1===Number(a.is_online)),e=new Set;for(let a of d)for(let b of Q)if(b.pattern.test(a.name??"")){e.add(b.code);break}p({online:d.length,total:c.length,regions:Array.from(e).slice(0,4)})}).catch(()=>{a&&p(null)}),()=>{a=!1}},[]);let q=g.formatMessage({id:"pages.dashboard.overview",defaultMessage:"总览"});if(void 0===a)return(0,b.jsxs)("section",{className:"relative",children:[(0,b.jsx)("h4",{className:"sr-only",children:q}),(0,b.jsx)(e.f,{gutter:[16,16],children:[1,2,3,4].map(a=>(0,b.jsx)(d.f,{xs:12,md:6,children:(0,b.jsx)(s.f,{variant:"borderless",className:m.surfaceCard,children:(0,b.jsx)(u.f,{active:!0,paragraph:{rows:1}})})},a))})]});if(null===a)return(0,b.jsxs)("section",{className:"relative",children:[(0,b.jsx)("h4",{className:"sr-only",children:q}),(0,b.jsx)(s.f,{variant:"borderless",className:m.surfaceCard,children:(0,b.jsx)(k.f,{type:"error",showIcon:!0,title:g.formatMessage({id:"v2cfw.request.failed",defaultMessage:"请求失败，请重试。"}),action:(0,b.jsx)(r.f,{size:"small",onClick:c,children:g.formatMessage({id:"v2cfw.retry",defaultMessage:"重试"})})})})]});let t=Number(a[0]??0),w=Number(a[1]??0),x=Number(a[2]??0);return(0,b.jsxs)("section",{className:"relative",children:[(0,b.jsx)("h4",{className:"sr-only",children:q}),(0,b.jsxs)(e.f,{gutter:[16,16],children:[(0,b.jsx)(d.f,{xs:12,md:6,children:(0,b.jsx)(j.L,{to:"/user/order",className:n.kpiCard,children:(0,b.jsxs)(s.f,{variant:"borderless",className:(0,N.q)(m.interactiveCard,"h-full"),styles:{body:{padding:"20px 22px"}},children:[(0,b.jsxs)(l.f,{align:"center",justify:"space-between",children:[(0,b.jsx)(P,{type:"secondary",className:"text-[13px] font-medium",children:g.formatMessage({id:"pages.dashboard.pendingOrders",defaultMessage:"待付订单"})}),(0,b.jsx)(K.f,{className:n.subtleIcon,"aria-hidden":"true"})]}),(0,b.jsx)(O,{level:2,className:n.value,style:{color:t>0?i.colorError:i.colorText},children:t}),t>0?(0,b.jsx)(v.f,{color:"error",variant:"filled",className:"m-0 rounded-md text-xs",children:g.formatMessage({id:"component.orderList.status.pendingPayment",defaultMessage:"待支付"})}):(0,b.jsx)(P,{type:"secondary",className:"text-xs",children:g.formatMessage({id:"v2cfw.dashboard.allSettled",defaultMessage:"全部结清"})})]})})}),(0,b.jsx)(d.f,{xs:12,md:6,children:(0,b.jsx)(j.L,{to:"/user/ticket",className:n.kpiCard,children:(0,b.jsxs)(s.f,{variant:"borderless",className:(0,N.q)(m.interactiveCard,"h-full"),styles:{body:{padding:"20px 22px"}},children:[(0,b.jsxs)(l.f,{align:"center",justify:"space-between",children:[(0,b.jsx)(P,{type:"secondary",className:"text-[13px] font-medium",children:g.formatMessage({id:"pages.dashboard.pendingTickets",defaultMessage:"待办工单"})}),(0,b.jsx)(J.f,{className:n.subtleIcon,"aria-hidden":"true"})]}),(0,b.jsx)(O,{level:2,className:n.value,style:{color:w>0?i.colorWarning:i.colorText},children:w}),w>0?(0,b.jsx)(v.f,{color:"warning",variant:"filled",className:"m-0 rounded-md text-xs",children:g.formatMessage({id:"component.ticketList.status.opening",defaultMessage:"开启中"})}):(0,b.jsx)(P,{type:"secondary",className:"text-xs",children:g.formatMessage({id:"v2cfw.dashboard.noPendingTickets",defaultMessage:"暂无待办"})})]})})}),(0,b.jsx)(d.f,{xs:12,md:6,children:(0,b.jsx)(j.L,{to:"/user/invite",className:n.kpiCard,children:(0,b.jsxs)(s.f,{variant:"borderless",className:(0,N.q)(m.interactiveCard,"h-full"),styles:{body:{padding:"20px 22px"}},children:[(0,b.jsxs)(l.f,{align:"center",justify:"space-between",children:[(0,b.jsx)(P,{type:"secondary",className:"text-[13px] font-medium",children:g.formatMessage({id:"pages.dashboard.myInvitation",defaultMessage:"我的邀请"})}),(0,b.jsx)(L.f,{className:n.subtleIcon,"aria-hidden":"true"})]}),(0,b.jsx)(O,{level:2,className:n.value,children:x}),(0,b.jsxs)(v.f,{color:"success",variant:"filled",className:"m-0 rounded-md text-xs",children:[g.formatMessage({id:"menu.v2cfwInvite",defaultMessage:"邀请返利"})," ","→"]})]})})}),(0,b.jsx)(d.f,{xs:12,md:6,children:(0,b.jsx)(j.L,{to:"/node",className:n.kpiCard,children:(0,b.jsxs)(s.f,{variant:"borderless",className:(0,N.q)(m.interactiveCard,"h-full"),styles:{body:{padding:"20px 22px"}},children:[(0,b.jsxs)(l.f,{align:"center",justify:"space-between",children:[(0,b.jsx)(P,{type:"secondary",className:"text-[13px] font-medium",children:g.formatMessage({id:"pages.node.nodeStatus",defaultMessage:"节点状态"})}),(0,b.jsx)(I,{style:{fontSize:17,color:i.colorSuccess},"aria-hidden":"true"})]}),(0,b.jsx)(O,{level:2,className:n.value,children:o?(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)("span",{children:o.online}),(0,b.jsxs)(P,{type:"secondary",className:"text-base font-normal",style:{marginInlineStart:5},children:["/ ",o.total," ",g.formatMessage({id:"v2cfw.node.online",defaultMessage:"在线"})]})]}):"—"}),o&&o.regions.length>0?(0,b.jsx)(l.f,{gap:10,wrap:"wrap",children:o.regions.map(a=>(0,b.jsxs)("span",{className:n.regionDot,children:[(0,b.jsx)("span",{className:"inline-block h-1.5 w-1.5 rounded-full",style:{backgroundColor:i.colorInfo},"aria-hidden":"true"}),a]},a))}):(0,b.jsx)(P,{type:"secondary",className:"text-xs",children:g.formatMessage({id:"v2cfw.dashboard.nodesOnline",defaultMessage:"在线可用节点"})})]})})})]})]})},T=a.i(47799),U=a.i(54540);let{Text:V,Title:W}=m.f;function X(){let a=(0,j.R)(),{styles:c}=(0,A.q)(),[d,e]=(0,f.useState)();(0,f.useEffect)(()=>{let a=!0;return(0,h.k)().then(({data:b})=>{a&&e(Array.isArray(b)?b:[])}).catch(()=>{a&&e(null)}),()=>{a=!1}},[]);let g=(0,f.useMemo)(()=>(0,U.$)(d??[],7),[d]),{billed:i}=(0,U.z)(g);return(0,b.jsxs)(s.f,{variant:"borderless",className:`${c.surfaceCard} flex h-full flex-col`,classNames:{body:"flex min-h-0 flex-1 flex-col gap-3"},styles:{body:{padding:"20px 22px"}},children:[(0,b.jsxs)("div",{children:[(0,b.jsxs)(l.f,{align:"center",justify:"space-between",gap:8,children:[(0,b.jsx)(V,{type:"secondary",className:"text-[13px] font-medium",children:a.formatMessage({id:"v2cfw.dashboard.recentTraffic",defaultMessage:"近 7 日计费流量"})}),(0,b.jsxs)(j.L,{to:"/user/traffic",className:"inline-flex items-center gap-1 text-xs font-medium",children:[(0,b.jsx)("span",{children:a.formatMessage({id:"menu.v2cfwTraffic",defaultMessage:"流量记录"})}),(0,b.jsx)(q.f,{className:"text-[10px] rtl:rotate-180","aria-hidden":"true"})]})]}),void 0===d?(0,b.jsx)(u.f,{active:!0,title:{width:120},paragraph:!1,className:"mt-2"}):(0,b.jsx)(W,{level:2,className:`!mb-0 !mt-1.5 ${c.tabular}`,style:{fontSize:28,lineHeight:1.2,fontWeight:700,letterSpacing:"-0.025em"},children:null===d?"—":(0,U.y)(i,a.locale)})]}),(0,b.jsx)("div",{className:"relative aspect-[3/1] min-h-0 min-[992px]:aspect-auto min-[992px]:flex-1",children:(0,b.jsx)("div",{className:"absolute inset-0",children:void 0===d?(0,b.jsx)(u.f.Node,{active:!0,styles:{root:{width:"100%",height:"100%"},content:{width:"100%",height:"100%"}}}):(0,b.jsx)(T.f,{points:g,compact:!0})})})]})}a.s(["default",0,()=>{let[a,i]=(0,f.useState)(),[j,k]=(0,f.useState)(0);return(0,f.useEffect)(()=>{let a=!0;return(0,h.D)().then(({data:b})=>{a&&i(Array.isArray(b)?b:null)}).catch(()=>{a&&i(null)}),()=>{a=!1}},[j]),(0,b.jsxs)(c.f,{header:{title:!1},children:[(0,b.jsx)(o,{}),(0,b.jsx)(E,{}),(0,b.jsxs)(e.f,{gutter:[16,16],className:"mt-4",children:[(0,b.jsx)(d.f,{xs:24,lg:15,children:(0,b.jsx)(g.f,{})}),(0,b.jsx)(d.f,{xs:24,lg:9,className:"min-[992px]:[contain:size]",children:(0,b.jsx)(X,{})})]}),(0,b.jsx)("div",{className:"mt-4",children:(0,b.jsx)(S,{data:a,onRetry:()=>{i(void 0),k(a=>a+1)}})})]})}],87819)}]);})()