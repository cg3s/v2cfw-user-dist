(()=>{"use strict";(globalThis.utooChunk_ant_design_pro||(globalThis.utooChunk_ant_design_pro=[])).push(["object"==typeof document?document.currentScript:void 0,85968,e=>{var t=e.i(91788),a={icon:{tag:"svg",attrs:{viewBox:"64 64 896 896",focusable:"false"},children:[{tag:"path",attrs:{d:"M854.6 288.6L639.4 73.4c-6-6-14.1-9.4-22.6-9.4H192c-17.7 0-32 14.3-32 32v832c0 17.7 14.3 32 32 32h640c17.7 0 32-14.3 32-32V311.3c0-8.5-3.4-16.7-9.4-22.7zM790.2 326H602V137.8L790.2 326zm1.8 562H232V136h302v216a42 42 0 0042 42h216v494z"}}]},name:"file",theme:"outlined"},i=e.i(87027);function s(){return(s=Object.assign.bind()).apply(this,arguments)}let r=t.forwardRef((e,r)=>t.createElement(i.f,s({},e,{ref:r,icon:a})));e.s(["f",0,r],85968)},6555,e=>{var t=e.i(79049),a=e.i(56206),i=e.i(91788),s=e.i(14432),r=e.i(89590),n=e.i(91398);e.s(["f",0,e=>{let l=(0,i.useContext)(s.f),{children:o,contentWidth:c,className:d,style:f}=e,{getPrefixCls:u}=(0,i.useContext)(t.f.ConfigContext),p=e.prefixCls||u("pro"),g=c||l.contentWidth,x=`${p}-grid-content`,{wrapSSR:m,hashId:h}=(0,r.o)("ProLayoutGridContent",e=>[{[({...e,componentCls:`.${x}`}).componentCls]:{boxSizing:"border-box",width:"100%","&-wide":{maxWidth:1152,margin:"0 auto"}}}]),b="Fixed"===g&&"top"===l.layout;return m((0,n.jsx)("div",{className:(0,a.q)(x,h,d,{[`${x}-wide`]:b}),style:f,"data-testid":"pro-grid-content",children:(0,n.jsx)("div",{className:(0,a.q)(`${p}-grid-content-children`,h),children:o})}))}],6555)},14432,e=>{let t=(0,e.i(91788).createContext)({});e.s(["f",0,t])},68074,e=>{var t=e.i(18406);e.s(["f",()=>t.f])},195,e=>{var t=e.i(40833);e.s(["f",()=>t.f])},87870,e=>{var t=e.i(91398),a=e.i(6555),i=e.i(44670),s=e.i(93481),s=s,r=e.i(91788),n={icon:{tag:"svg",attrs:{viewBox:"64 64 896 896",focusable:"false"},children:[{tag:"path",attrs:{d:"M931.4 498.9L94.9 79.5c-3.4-1.7-7.3-2.1-11-1.2a15.99 15.99 0 00-11.7 19.3l86.2 352.2c1.3 5.3 5.2 9.6 10.4 11.3l147.7 50.7-147.6 50.7c-5.2 1.8-9.1 6-10.3 11.3L72.2 926.5c-.9 3.7-.5 7.6 1.2 10.9 3.9 7.9 13.5 11.1 21.5 7.2l836.5-417c3.1-1.5 5.6-4.1 7.2-7.1 3.9-8 .7-17.6-7.2-21.6zM170.8 826.3l50.3-205.6 295.2-101.3c2.3-.8 4.2-2.6 5-5 1.4-4.2-.8-8.7-5-10.2L221.1 403 171 198.2l628 314.9-628.2 313.2z"}}]},name:"send",theme:"outlined"},l=e.i(87027);function o(){return(o=Object.assign.bind()).apply(this,arguments)}let c=r.forwardRef((e,t)=>r.createElement(l.f,o({},e,{ref:t,icon:n})));var d=e.i(51985),f=e.i(35898),u=e.i(79908),p=e.i(96643),g=e.i(97591),x=e.i(68074),m=e.i(13367),h=e.i(8267),b=e.i(195),v=e.i(46601),j=e.i(53944),y=e.i(43330),k=e.i(60370),w=e.i(27170),M=e.i(94834),N=e.i(90015),C=e.i(2078),z=e.i(12047),$=e.i(82094),T=e.i(9670),A=e.i(27830),_=e.i(94361);let L=(0,A.o)(({token:e,isDarkMode:t,css:a})=>{let i=t?_.A.border:_.v.border,s=t?_.A.surface1:_.v.surface1;return{shell:a`
      display: flex;
      flex-direction: column;
      height: 100dvh;
      max-width: 960px;
      margin-inline: auto;
      background: ${t?_.A.canvas:_.v.canvas};
    `,header:a`
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      padding: 14px 20px;
      background: linear-gradient(
        135deg,
        #1e3a8a 0%,
        #3b5bff 60%,
        #4f46e5 100%
      );
      color: #f8f9fa;
      flex-shrink: 0;

      .ant-typography {
        color: #f8f9fa;
      }
    `,headerTipBtn:a`
      color: #f8f9fa !important;
      border-color: rgba(255, 255, 255, 0.28) !important;
      background: rgba(255, 255, 255, 0.12) !important;

      &:hover {
        background: rgba(255, 255, 255, 0.22) !important;
      }
    `,chatArea:a`
      flex: 1;
      min-height: 0;
      overflow-y: auto;
      padding: 20px 20px 24px;
      background: ${t?"radial-gradient(65% 45% at 20% 0%, rgba(79, 110, 247, 0.08), transparent 70%)":"radial-gradient(65% 45% at 20% 0%, rgba(59, 91, 255, 0.045), transparent 70%)"};
    `,chatItemRight:a`
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      margin-block: 12px;
    `,chatItemLeft:a`
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      margin-block: 12px;
    `,timestamp:a`
      margin-bottom: 5px;
      font-size: 11px;
      font-variant-numeric: tabular-nums;
      color: ${e.colorTextTertiary};
    `,bubbleLeft:a`
      max-width: min(82%, 560px);
      padding: 10px 15px;
      border-radius: 16px 16px 16px 4px;
      border: 1px solid ${i};
      background: ${s};
      color: ${e.colorText};
      font-size: 14px;
      line-height: 1.6;
      overflow-wrap: anywhere;
      box-shadow: ${t?"0 4px 16px rgba(0, 0, 0, 0.35)":"0 2px 10px rgba(15, 23, 42, 0.05)"};

      a {
        color: ${e.colorPrimary};
        text-decoration: underline;
      }
    `,bubbleRight:a`
      max-width: min(82%, 560px);
      padding: 10px 15px;
      border-radius: 16px 16px 4px 16px;
      background: linear-gradient(135deg, #3b5bff 0%, #4f6ef7 100%);
      color: #ffffff;
      font-size: 14px;
      line-height: 1.6;
      overflow-wrap: anywhere;
      box-shadow: 0 6px 18px -6px rgba(59, 91, 255, 0.45);

      a {
        color: #e0e7ff;
        text-decoration: underline;
      }
    `,composer:a`
      flex-shrink: 0;
      padding: 12px 16px 14px;
      border-top: 1px solid ${i};
      background: ${s};
    `,attachmentTray:a`
      margin-bottom: 10px;
      padding: 10px 12px;
      border-radius: 12px;
      border: 1px solid ${i};
      background: ${t?_.A.surface2:_.v.surface2};
    `}}),{Text:R}=k.f,S=/^https:\/\/ibb\.co\/[A-Za-z0-9]+(?:,https:\/\/ibb\.co\/[A-Za-z0-9]+){1,2}$/,I=({ticketId:e})=>{let[a,n]=(0,r.useState)(),[l,o]=(0,r.useState)(0),k=(0,r.useRef)(0),A=(0,r.useRef)(void 0),_=(0,r.useRef)(!1),[I,D]=(0,r.useState)(""),[E,H]=(0,r.useState)(!1),V=(0,r.useRef)(!1),[B,F]=(0,r.useState)([]),[W,Y]=(0,r.useState)(!1),[P,U]=(0,r.useState)(!1),{initialState:q}=(0,f.s)("@@initialState"),{styles:G}=L(),O=(0,f.R)(),{message:Z}=p.f.useApp(),J=(0,$.G)(O.locale),K=(0,N.z)(B),Q=Number.isSafeInteger(e)&&e>0,X=a?.revision===l?a:void 0,ee=Q?X?.status??"loading":"missing",et=a?.snapshot?.ticket,ea=Array.isArray(et?.message)?et.message:[],ei=X?.status==="ready"&&X.snapshot?.open===!0,es=()=>{k.current+=1,o(k.current)},er=(0,N.v)(B,F,3,"picture-card"),en=er.disabled||!ei||E;(0,r.useEffect)(()=>(_.current=!0,()=>{_.current=!1}),[]),(0,r.useEffect)(()=>{let t;if(!Q)return;let a=!0,i=()=>a&&k.current===l,s=async()=>{if(i())try{let{data:t}=await (0,z.A)({id:e});if(!i())return;let a=(0,T.f)(t?.status);if(!t||void 0!==t.id&&Number(t.id)!==e||void 0===a){A.current=void 0,n({revision:l,status:"missing"});return}let s=A.current,r=s?.open===!1&&0===a?s:{ticket:t,open:0===a};A.current=r,n({revision:l,status:"ready",snapshot:r})}catch(t){if(!i())return;let e=t?.response?.status;void 0===e||408===e||429===e||e>=500||(A.current=void 0),n({revision:l,status:404===e?"missing":"error",snapshot:A.current})}finally{i()&&A.current?.open&&(t=window.setTimeout(s,5e3))}};return s(),()=>{a=!1,window.clearTimeout(t)}},[l,e,Q]),(0,r.useEffect)(()=>{let e;(e=document.getElementById("chat"))&&(e.scrollTop=e.scrollHeight)},[ea.length]);let el=async()=>{if(V.current||!ei||!K)return;let t=(0,N.V)(B),a=(I.trim()?[I,...t]:t).join(" ");if(a){V.current=!0,H(!0);try{let t=await (0,z.J)({id:e,message:a});if(!_.current)return;if(!t.data)return void Z.error(O.formatMessage({id:"v2cfw.ticket.replyFailed",defaultMessage:"回复发送失败，请重试。"}));D(""),F([]),Y(!1),A.current&&es()}catch{}finally{V.current=!1,_.current&&H(!1)}}};return(0,t.jsxs)("div",{className:G.shell,children:[(0,t.jsxs)("header",{className:G.header,children:[(0,t.jsxs)(b.f,{align:"center",gap:12,className:"min-w-0",children:[(0,t.jsx)(g.f,{src:window?.settings?.avatar_url,size:38,className:"shrink-0",children:(window?.settings?.title||"V")[0]}),(0,t.jsxs)("div",{className:"min-w-0",children:[(0,t.jsxs)(b.f,{align:"center",gap:8,wrap:"wrap",children:[(0,t.jsx)(R,{strong:!0,className:"truncate text-[15px]",children:et?.subject||window?.settings?.title||"V2CFW"}),(0,t.jsx)(R,{className:"text-xs opacity-90",children:O.formatMessage({id:"pages.ticketDetail.support",defaultMessage:"Support"})}),et&&(0,t.jsx)(y.f,{color:ei?"success":"default",variant:"filled",className:"m-0 rounded-full text-[11px]",children:ei?O.formatMessage({id:"component.ticketList.status.opening",defaultMessage:"开启中"}):O.formatMessage({id:"component.ticketList.status.closed",defaultMessage:"已关闭"})})]}),q?.userCommConfig?.app_description&&(0,t.jsx)(R,{className:"block truncate text-xs opacity-80",children:q.userCommConfig.app_description})]})]}),(0,t.jsx)(m.f,{size:"small",shape:"round",className:G.headerTipBtn,icon:(0,t.jsx)(i.f,{}),onClick:()=>U(!0),children:O.formatMessage({id:"pages.ticketDetail.ticketUseTip",defaultMessage:"工单使用须知"})})]}),(0,t.jsxs)("section",{id:"chat",className:G.chatArea,"aria-busy":"loading"===ee,children:[("error"===ee||"missing"===ee)&&(0,t.jsx)(u.f,{className:"sticky top-0 z-10 mb-4",type:"error"===ee?"error":"warning",showIcon:!0,title:O.formatMessage("error"===ee?{id:"pages.ticketDetail.loadError",defaultMessage:"Could not load this ticket."}:{id:"pages.ticketDetail.notFound",defaultMessage:"Ticket not found."}),action:Q&&(0,t.jsx)(m.f,{size:"small",onClick:es,children:O.formatMessage({id:"v2cfw.retry",defaultMessage:"Retry"})})}),"loading"!==ee||et?et&&ea.map(e=>{var a;let i;return(0,t.jsxs)("div",{className:e.is_me?G.chatItemRight:G.chatItemLeft,children:[(0,t.jsx)("time",{className:G.timestamp,children:M.default.unix(e.created_at).format("YYYY/MM/DD HH:mm:ss")}),(0,t.jsx)("div",{className:e.is_me?G.bubbleRight:G.bubbleLeft,children:(a=e.message,i=0,[...Array.from(a.matchAll(/https?:\/\/[^\s<>"']+/g),e=>{let[s]=e,r=a.slice(i,e.index);i=e.index+s.length;let n=S.test(s)?s.split(","):[s],l=e.index;return[r,...n.flatMap(a=>{let i=(0,t.jsx)("a",{href:a,target:"_blank",rel:"noreferrer",children:a},l),s=l===e.index?[i]:[",",i];return l+=a.length+1,s})]}).flat(),a.slice(i)])})]},e.id)}):(0,t.jsx)("div",{className:"flex h-full items-center justify-center",children:(0,t.jsx)(j.f,{})})]}),(0,t.jsxs)("footer",{className:G.composer,children:[W&&(0,t.jsxs)("div",{className:G.attachmentTray,children:[(0,t.jsx)(w.f,{...er,disabled:en,children:(0,t.jsx)(m.f,{icon:(0,t.jsx)(d.f,{}),disabled:en||B.length>=3,children:O.formatMessage({id:"pages.ticket.upload",defaultMessage:"上传"})})}),er.disabled&&(0,t.jsx)(R,{className:"mt-2 block text-xs",type:"secondary",children:O.formatMessage({id:"pages.ticket.uploadUnavailable",defaultMessage:"站点尚未配置图片上传，您仍可提交文字内容。"})})]}),(0,t.jsxs)(b.f,{gap:8,align:"center",children:[(0,t.jsx)(x.f,{count:B.length,size:"small",children:(0,t.jsx)(m.f,{size:"large",icon:(0,t.jsx)(s.f,{}),disabled:!ei||E,"aria-label":O.formatMessage({id:"pages.ticket.attachedImages",defaultMessage:"附图（限3张）"}),onClick:()=>Y(e=>!e)})}),(0,t.jsx)(v.f,{size:"large",maxLength:156,disabled:!ei||E||!K,placeholder:O.formatMessage({id:"pages.ticketDetail.reply.placeholder",defaultMessage:"仅可发送一条信息，请完整描述后再点发送"}),onChange:e=>{D(e.target.value)},onPressEnter:()=>void el(),value:I}),(0,t.jsx)(m.f,{type:"primary",size:"large",icon:(0,t.jsx)(c,{}),loading:E,disabled:!ei||E||!K,onClick:()=>void el(),children:O.formatMessage({id:"pages.ticket.send",defaultMessage:"发送"})})]})]}),(0,t.jsx)(h.f,{title:O.formatMessage({id:"pages.ticketDetail.ticketUseTip",defaultMessage:"工单使用须知"}),placement:"top",size:"20rem",onClose:()=>U(!1),open:P,children:(0,t.jsx)(C.f,{fileName:`/docs/${J}/ticket_tip.md`})})]})};function D(){let{id:e}=(0,f.x)();return(0,t.jsx)(I,{ticketId:Number(e)},e)}e.s(["default",0,()=>(0,t.jsx)(a.f,{contentWidth:"Fluid",children:(0,t.jsx)(D,{})})],87870)},9670,e=>{e.s(["f",0,function(e){return 0===e||"0"===e?0:1===e||"1"===e?1:void 0}])}])})();