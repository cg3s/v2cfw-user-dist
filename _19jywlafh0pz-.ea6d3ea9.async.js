(()=>{"use strict";(globalThis.utooChunk_ant_design_pro||(globalThis.utooChunk_ant_design_pro=[])).push(["object"==typeof document?document.currentScript:void 0,95794,e=>{var t=e.i(91788),a=e.i(88408),i=e.i(87027);function r(){return(r=Object.assign.bind()).apply(this,arguments)}let o=t.forwardRef((e,o)=>t.createElement(i.f,r({},e,{ref:o,icon:a.f})));e.s(["f",0,o],95794)},58219,e=>{var t=e.i(91398),a=e.i(10435),i=e.i(41901),r=e.i(15962),o=e.i(15943),n=e.i(39561),s=e.i(44788),l=e.i(78803),c=e.i(69930),d=e.i(88482),p=e.i(35898),u=e.i(27830),f=e.i(56206),m=e.i(94361);let g=(0,u.o)(({token:e,isDarkMode:t,css:a})=>{let i=t?m.A.border:m.v.border,r=t?m.A.surface1:m.v.surface1;return{shell:a`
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
    `,mobileRail:a`
      display: none;

      @media (max-width: 991px) {
        display: flex;
        gap: 8px;
        overflow-x: auto;
        padding-block: 2px 6px;
        scrollbar-width: none;

        &::-webkit-scrollbar {
          display: none;
        }
      }
    `,mobilePill:a`
      display: inline-flex;
      flex-shrink: 0;
      align-items: center;
      gap: 6px;
      padding: 7px 14px;
      border-radius: 999px;
      border: 1px solid ${i};
      background: ${r};
      color: ${e.colorTextSecondary};
      font-size: 13px;
      font-weight: 500;
      text-decoration: none;
      white-space: nowrap;
      transition:
        border-color 0.16s ease,
        background-color 0.16s ease,
        color 0.16s ease;
    `,mobilePillActive:a`
      color: ${e.colorPrimary} !important;
      border-color: ${t?"rgba(79, 110, 247, 0.5)":"rgba(59, 91, 255, 0.4)"};
      background: ${t?"rgba(79, 110, 247, 0.15)":"rgba(59, 91, 255, 0.08)"};
      font-weight: 600;
    `,content:a`
      min-width: 0;
    `}});e.s(["f",0,function({children:e}){let u=(0,p.R)(),{pathname:m}=(0,p._)(),{initialState:x}=(0,p.s)("@@initialState"),{styles:b}=g(),h=x?.v2cfwUser?.is_admin===!0||x?.v2cfwUser?.is_admin===1,v=[{key:"finance",title:u.formatMessage({id:"v2cfw.accountNav.finance",defaultMessage:"财务与权益"}),items:[{key:"/user/wallet",path:"/user/wallet",icon:(0,t.jsx)(a.f,{}),label:u.formatMessage({id:"menu.account.wallet",defaultMessage:"我的钱包"})},{key:"/user/order",path:"/user/order",matchPrefix:"/user/order",icon:(0,t.jsx)(s.f,{}),label:u.formatMessage({id:"menu.account.subscriptionHistory",defaultMessage:"订阅记录"})},{key:"/user/gift-card",path:"/user/gift-card",icon:(0,t.jsx)(i.f,{}),label:u.formatMessage({id:"menu.account.giftRedemption",defaultMessage:"礼品兑换"})},{key:"/user/invite",path:"/user/invite",icon:(0,t.jsx)(c.f,{}),label:u.formatMessage({id:"menu.v2cfwInvite",defaultMessage:"邀请返利"})}]},{key:"usage",title:u.formatMessage({id:"v2cfw.accountNav.usage",defaultMessage:"用量与支持"}),items:[{key:"/user/traffic",path:"/user/traffic",icon:(0,t.jsx)(o.f,{}),label:u.formatMessage({id:"menu.v2cfwTraffic",defaultMessage:"流量记录"})},{key:"/user/ticket",path:"/user/ticket",matchPrefix:"/user/ticket",icon:(0,t.jsx)(n.f,{}),label:u.formatMessage({id:"menu.account.tickets",defaultMessage:"我的工单"})}]},{key:"security",title:u.formatMessage({id:"v2cfw.accountNav.security",defaultMessage:"账户安全"}),items:[{key:d.Q,path:d.Q,icon:(0,t.jsx)(l.f,{}),label:u.formatMessage({id:"menu.v2cfwAccountSettings",defaultMessage:"账户设置"})},...h?[{key:"/admin/code",path:"/admin/code",icon:(0,t.jsx)(r.f,{}),label:u.formatMessage({id:"menu.v2cfwAdminCode",defaultMessage:"卡密管理"})}]:[]]}],y=e=>e.matchPrefix?m===e.path||m.startsWith(`${e.matchPrefix}/`):m===e.path,k=v.flatMap(e=>e.items);return(0,t.jsxs)("div",{className:b.shell,children:[(0,t.jsx)("nav",{"aria-label":u.formatMessage({id:"v2cfw.accountNav.label",defaultMessage:"个人中心导航"}),className:b.mobileRail,children:k.map(e=>(0,t.jsxs)(p.L,{to:e.path,className:(0,f.q)(b.mobilePill,y(e)&&b.mobilePillActive),children:[e.icon,(0,t.jsx)("span",{children:e.label})]},e.key))}),(0,t.jsx)("aside",{className:b.sidebar,children:v.map(e=>(0,t.jsxs)("div",{children:[(0,t.jsx)("div",{className:b.groupTitle,children:e.title}),(0,t.jsx)("div",{className:b.groupList,children:e.items.map(e=>(0,t.jsxs)(p.L,{to:e.path,className:(0,f.q)(b.navItem,y(e)&&b.navItemActive),children:[e.icon,(0,t.jsx)("span",{children:e.label})]},e.key))})]},e.key))}),(0,t.jsx)("div",{className:b.content,children:e})]})}])},32922,e=>{e.s(["f",0,async function(e,t=()=>!0){if(!t())return!1;try{if(navigator.clipboard)return await navigator.clipboard.writeText(e),t()}catch{}return t()&&function(e){let t=window.getSelection();if(!t)return!1;let a=Array.from({length:t.rangeCount},(e,a)=>t.getRangeAt(a)),i=document.createElement("span");i.textContent=e,i.setAttribute("aria-hidden","true"),i.style.cssText="position: fixed; top: 0; clip-path: inset(50%); white-space: pre; user-select: text;",document.body.append(i);let r=t=>{t.clipboardData&&(t.clipboardData.setData("text/plain",e),t.preventDefault())};try{let e=document.createRange();return e.selectNodeContents(i),t.removeAllRanges(),t.addRange(e),document.addEventListener("copy",r),document.execCommand("copy")}catch{return!1}finally{for(let e of(document.removeEventListener("copy",r),t.removeAllRanges(),i.remove(),a))t.addRange(e)}}(e)}])}])})();