(()=>{"use strict";(globalThis.utooChunk_ant_design_pro||(globalThis.utooChunk_ant_design_pro=[])).push(["object"==typeof document?document.currentScript:void 0,76820,45538,e=>{var a=e.i(77070),a=a,i=a.f;e.s(["f",0,i],76820);var t=e.i(47699).f;e.s(["f",0,t],45538)},195,e=>{var a=e.i(40833);e.s(["f",()=>a.f])},58219,e=>{var a=e.i(91398),i=e.i(10435),t=e.i(41901),r=e.i(15962),s=e.i(15943),o=e.i(39561),n=e.i(44788),l=e.i(78803),c=e.i(69930),d=e.i(88482),p=e.i(35898),f=e.i(27830),u=e.i(56206),m=e.i(91788),g=e.i(94361);let x=(0,f.o)(({token:e,isDarkMode:a,css:i})=>{let t=a?g.A.border:g.v.border,r=a?g.A.surface1:g.v.surface1;return{shell:i`
      display: grid;
      grid-template-columns: 224px minmax(0, 1fr);
      gap: 24px;
      align-items: start;

      @media (max-width: 991px) {
        grid-template-columns: minmax(0, 1fr);
        gap: 16px;
      }
    `,sidebar:i`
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
    `,groupTitle:i`
      padding-inline: 14px;
      margin-block-end: 8px;
      color: ${e.colorTextTertiary};
      font-size: 12px;
      font-weight: 500;
      letter-spacing: 0.03em;
    `,groupList:i`
      display: flex;
      flex-direction: column;
      gap: 4px;
    `,navItem:i`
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
        background: ${a?"rgba(255, 255, 255, 0.045)":"rgba(15, 23, 42, 0.045)"};
      }
    `,navItemActive:i`
      color: ${e.colorText} !important;
      font-weight: 600;
      background: ${a?"rgba(255, 255, 255, 0.075)":"rgba(59, 91, 255, 0.09)"} !important;
      border: 1px solid
        ${a?"rgba(255, 255, 255, 0.07)":"rgba(59, 91, 255, 0.14)"};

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
        color: ${a?"#E2E8F0":e.colorPrimary};
      }
    `,mobileRail:i`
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
    `,mobilePill:i`
      display: inline-flex;
      flex-shrink: 0;
      align-items: center;
      gap: 6px;
      padding: 7px 14px;
      border-radius: 999px;
      border: 1px solid ${t};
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
    `,mobilePillActive:i`
      color: ${e.colorPrimary} !important;
      border-color: ${a?"rgba(79, 110, 247, 0.5)":"rgba(59, 91, 255, 0.4)"};
      background: ${a?"rgba(79, 110, 247, 0.15)":"rgba(59, 91, 255, 0.08)"};
      font-weight: 600;
    `,content:i`
      min-width: 0;
    `}});e.s(["f",0,function({children:e}){let f=(0,p.R)(),{pathname:g}=(0,p._)(),{initialState:b}=(0,p.s)("@@initialState"),{styles:h}=x(),v=b?.v2cfwUser?.is_admin===!0||b?.v2cfwUser?.is_admin===1,k=[{key:"finance",title:f.formatMessage({id:"v2cfw.accountNav.finance",defaultMessage:"财务与权益"}),items:[{key:"/user/wallet",path:"/user/wallet",icon:(0,a.jsx)(i.f,{}),label:f.formatMessage({id:"menu.account.wallet",defaultMessage:"我的钱包"})},{key:"/user/order",path:"/user/order",matchPrefix:"/user/order",icon:(0,a.jsx)(n.f,{}),label:f.formatMessage({id:"menu.account.subscriptionHistory",defaultMessage:"订阅记录"})},{key:"/user/gift-card",path:"/user/gift-card",icon:(0,a.jsx)(t.f,{}),label:f.formatMessage({id:"menu.account.giftRedemption",defaultMessage:"礼品兑换"})},{key:"/user/invite",path:"/user/invite",icon:(0,a.jsx)(c.f,{}),label:f.formatMessage({id:"menu.v2cfwInvite",defaultMessage:"邀请返利"})}]},{key:"usage",title:f.formatMessage({id:"v2cfw.accountNav.usage",defaultMessage:"用量与支持"}),items:[{key:"/user/traffic",path:"/user/traffic",icon:(0,a.jsx)(s.f,{}),label:f.formatMessage({id:"menu.v2cfwTraffic",defaultMessage:"流量记录"})},{key:"/user/ticket",path:"/user/ticket",matchPrefix:"/user/ticket",icon:(0,a.jsx)(o.f,{}),label:f.formatMessage({id:"menu.account.tickets",defaultMessage:"我的工单"})}]},{key:"security",title:f.formatMessage({id:"v2cfw.accountNav.security",defaultMessage:"账户安全"}),items:[{key:d.Q,path:d.Q,icon:(0,a.jsx)(l.f,{}),label:f.formatMessage({id:"menu.v2cfwAccountSettings",defaultMessage:"账户设置"})},...v?[{key:"/admin/code",path:"/admin/code",icon:(0,a.jsx)(r.f,{}),label:f.formatMessage({id:"menu.v2cfwAdminCode",defaultMessage:"卡密管理"})}]:[]]}],y=e=>e.matchPrefix?g===e.path||g.startsWith(`${e.matchPrefix}/`):g===e.path,w=k.flatMap(e=>e.items),M=(0,m.useRef)(null);return(0,m.useEffect)(()=>{let e=M.current?.querySelector('[aria-current="page"]');e?.scrollIntoView({inline:"center",block:"nearest",behavior:"instant"})},[g]),(0,a.jsxs)("div",{className:h.shell,children:[(0,a.jsx)("nav",{ref:M,"aria-label":f.formatMessage({id:"v2cfw.accountNav.label",defaultMessage:"个人中心导航"}),className:h.mobileRail,children:w.map(e=>{let i=y(e);return(0,a.jsxs)(p.L,{to:e.path,"aria-current":i?"page":void 0,className:(0,u.q)(h.mobilePill,i&&h.mobilePillActive),children:[e.icon,(0,a.jsx)("span",{children:e.label})]},e.key)})}),(0,a.jsx)("aside",{className:h.sidebar,children:k.map(e=>(0,a.jsxs)("div",{children:[(0,a.jsx)("div",{className:h.groupTitle,children:e.title}),(0,a.jsx)("div",{className:h.groupList,children:e.items.map(e=>(0,a.jsxs)(p.L,{to:e.path,className:(0,u.q)(h.navItem,y(e)&&h.navItemActive),children:[e.icon,(0,a.jsx)("span",{children:e.label})]},e.key))})]},e.key))}),(0,a.jsx)("div",{className:h.content,children:e})]})}])}])})();