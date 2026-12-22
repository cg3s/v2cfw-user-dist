(()=>{"use strict";(globalThis.utooChunk_ant_design_pro||(globalThis.utooChunk_ant_design_pro=[])).push(["object"==typeof document?document.currentScript:void 0,22221,e=>{var i=e.i(91788),a={icon:{tag:"svg",attrs:{viewBox:"64 64 896 896",focusable:"false"},children:[{tag:"path",attrs:{d:"M872 474H286.9l350.2-304c5.6-4.9 2.2-14-5.2-14h-88.5c-3.9 0-7.6 1.4-10.5 3.9L155 487.8a31.96 31.96 0 000 48.3L535.1 866c1.5 1.3 3.3 2 5.2 2h91.5c7.4 0 10.8-9.2 5.2-14L286.9 550H872c4.4 0 8-3.6 8-8v-60c0-4.4-3.6-8-8-8z"}}]},name:"arrow-left",theme:"outlined"},t=e.i(87027);function r(){return(r=Object.assign.bind()).apply(this,arguments)}let s=i.forwardRef((e,s)=>i.createElement(t.f,r({},e,{ref:s,icon:a})));e.s(["f",0,s],22221)},55419,e=>{var i=e.i(91788),a=e.i(49837),t=e.i(87027);function r(){return(r=Object.assign.bind()).apply(this,arguments)}let s=i.forwardRef((e,s)=>i.createElement(t.f,r({},e,{ref:s,icon:a.f})));e.s(["f",0,s],55419)},6555,e=>{var i=e.i(79049),a=e.i(56206),t=e.i(91788),r=e.i(14432),s=e.i(89590),o=e.i(91398);e.s(["f",0,e=>{let n=(0,t.useContext)(r.f),{children:l,contentWidth:c,className:d,style:f}=e,{getPrefixCls:u}=(0,t.useContext)(i.f.ConfigContext),p=e.prefixCls||u("pro"),m=c||n.contentWidth,g=`${p}-grid-content`,{wrapSSR:x,hashId:h}=(0,s.o)("ProLayoutGridContent",e=>[{[({...e,componentCls:`.${g}`}).componentCls]:{boxSizing:"border-box",width:"100%","&-wide":{maxWidth:1152,margin:"0 auto"}}}]),b="Fixed"===m&&"top"===n.layout;return x((0,o.jsx)("div",{className:(0,a.q)(g,h,d,{[`${g}-wide`]:b}),style:f,"data-testid":"pro-grid-content",children:(0,o.jsx)("div",{className:(0,a.q)(`${p}-grid-content-children`,h),children:l})}))}],6555)},14432,e=>{let i=(0,e.i(91788).createContext)({});e.s(["f",0,i])},32723,98826,e=>{var i=e.i(95059);let a=void 0!==i.default&&null!=i.default.versions&&null!=i.default.versions.node;e.s(["f",0,()=>"u">typeof window&&void 0!==window.document&&void 0!==window.matchMedia&&!a],32723);var t=e.i(53944);e.i(91788);var r=e.i(91398);e.s(["f",0,({isLoading:e,pastDelay:i,timedOut:a,error:s,retry:o,...n})=>(0,r.jsx)("div",{style:{paddingBlockStart:100,textAlign:"center"},children:(0,r.jsx)(t.f,{size:"large",...n})})],98826)},54165,e=>{var i=e.i(51304);e.s(["f",0,(e,a={})=>!(0,i.c)(e)&&a?.skipEmpty?[]:Array.isArray(e)?e:[e]])},32259,e=>{var i=e.i(13213);e.s(["f",()=>i.f])},58219,e=>{var i=e.i(91398),a=e.i(10435),t=e.i(41901),r=e.i(15962),s=e.i(15943),o=e.i(39561),n=e.i(44788),l=e.i(78803),c=e.i(69930),d=e.i(88482),f=e.i(35898),u=e.i(27830),p=e.i(56206),m=e.i(91788),g=e.i(94361);let x=(0,u.o)(({token:e,isDarkMode:i,css:a})=>{let t=i?g.A.border:g.v.border,r=i?g.A.surface1:g.v.surface1;return{shell:a`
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
        background: ${i?"rgba(255, 255, 255, 0.045)":"rgba(15, 23, 42, 0.045)"};
      }
    `,navItemActive:a`
      color: ${e.colorText} !important;
      font-weight: 600;
      background: ${i?"rgba(255, 255, 255, 0.075)":"rgba(59, 91, 255, 0.09)"} !important;
      border: 1px solid
        ${i?"rgba(255, 255, 255, 0.07)":"rgba(59, 91, 255, 0.14)"};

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
        color: ${i?"#E2E8F0":e.colorPrimary};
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
    `,mobilePillActive:a`
      color: ${e.colorPrimary} !important;
      border-color: ${i?"rgba(79, 110, 247, 0.5)":"rgba(59, 91, 255, 0.4)"};
      background: ${i?"rgba(79, 110, 247, 0.15)":"rgba(59, 91, 255, 0.08)"};
      font-weight: 600;
    `,content:a`
      min-width: 0;
    `}});e.s(["f",0,function({children:e}){let u=(0,f.R)(),{pathname:g}=(0,f._)(),{initialState:h}=(0,f.s)("@@initialState"),{styles:b}=x(),v=h?.v2cfwUser?.is_admin===!0||h?.v2cfwUser?.is_admin===1,y=[{key:"finance",title:u.formatMessage({id:"v2cfw.accountNav.finance",defaultMessage:"财务与权益"}),items:[{key:"/user/wallet",path:"/user/wallet",icon:(0,i.jsx)(a.f,{}),label:u.formatMessage({id:"menu.account.wallet",defaultMessage:"我的钱包"})},{key:"/user/order",path:"/user/order",matchPrefix:"/user/order",icon:(0,i.jsx)(n.f,{}),label:u.formatMessage({id:"menu.account.subscriptionHistory",defaultMessage:"订阅记录"})},{key:"/user/gift-card",path:"/user/gift-card",icon:(0,i.jsx)(t.f,{}),label:u.formatMessage({id:"menu.account.giftRedemption",defaultMessage:"礼品兑换"})},{key:"/user/invite",path:"/user/invite",icon:(0,i.jsx)(c.f,{}),label:u.formatMessage({id:"menu.v2cfwInvite",defaultMessage:"邀请返利"})}]},{key:"usage",title:u.formatMessage({id:"v2cfw.accountNav.usage",defaultMessage:"用量与支持"}),items:[{key:"/user/traffic",path:"/user/traffic",icon:(0,i.jsx)(s.f,{}),label:u.formatMessage({id:"menu.v2cfwTraffic",defaultMessage:"流量记录"})},{key:"/user/ticket",path:"/user/ticket",matchPrefix:"/user/ticket",icon:(0,i.jsx)(o.f,{}),label:u.formatMessage({id:"menu.account.tickets",defaultMessage:"我的工单"})}]},{key:"security",title:u.formatMessage({id:"v2cfw.accountNav.security",defaultMessage:"账户安全"}),items:[{key:d.Q,path:d.Q,icon:(0,i.jsx)(l.f,{}),label:u.formatMessage({id:"menu.v2cfwAccountSettings",defaultMessage:"账户设置"})},...v?[{key:"/admin/code",path:"/admin/code",icon:(0,i.jsx)(r.f,{}),label:u.formatMessage({id:"menu.v2cfwAdminCode",defaultMessage:"卡密管理"})}]:[]]}],w=e=>e.matchPrefix?g===e.path||g.startsWith(`${e.matchPrefix}/`):g===e.path,k=y.flatMap(e=>e.items),j=(0,m.useRef)(null);return(0,m.useEffect)(()=>{let e=j.current?.querySelector('[aria-current="page"]');e?.scrollIntoView({inline:"center",block:"nearest",behavior:"instant"})},[g]),(0,i.jsxs)("div",{className:b.shell,children:[(0,i.jsx)("nav",{ref:j,"aria-label":u.formatMessage({id:"v2cfw.accountNav.label",defaultMessage:"个人中心导航"}),className:b.mobileRail,children:k.map(e=>{let a=w(e);return(0,i.jsxs)(f.L,{to:e.path,"aria-current":a?"page":void 0,className:(0,p.q)(b.mobilePill,a&&b.mobilePillActive),children:[e.icon,(0,i.jsx)("span",{children:e.label})]},e.key)})}),(0,i.jsx)("aside",{className:b.sidebar,children:y.map(e=>(0,i.jsxs)("div",{children:[(0,i.jsx)("div",{className:b.groupTitle,children:e.title}),(0,i.jsx)("div",{className:b.groupList,children:e.items.map(e=>(0,i.jsxs)(f.L,{to:e.path,className:(0,p.q)(b.navItem,w(e)&&b.navItemActive),children:[e.icon,(0,i.jsx)("span",{children:e.label})]},e.key))})]},e.key))}),(0,i.jsx)("div",{className:b.content,children:e})]})}])},57191,e=>{var i=e.i(91398),a=e.i(55419),t=e.i(91788),r={icon:{tag:"svg",attrs:{viewBox:"64 64 896 896",focusable:"false"},children:[{tag:"path",attrs:{d:"M908.1 353.1l-253.9-36.9L540.7 86.1c-3.1-6.3-8.2-11.4-14.5-14.5-15.8-7.8-35-1.3-42.9 14.5L369.8 316.2l-253.9 36.9c-7 1-13.4 4.3-18.3 9.3a32.05 32.05 0 00.6 45.3l183.7 179.1-43.4 252.9a31.95 31.95 0 0046.4 33.7L512 754l227.1 119.4c6.2 3.3 13.4 4.4 20.3 3.2 17.4-3 29.1-19.5 26.1-36.9l-43.4-252.9 183.7-179.1c5-4.9 8.3-11.3 9.3-18.3 2.7-17.5-9.5-33.7-27-36.3zM664.8 561.6l36.1 210.3L512 672.7 323.1 772l36.1-210.3-152.8-149L417.6 382 512 190.7 606.4 382l211.2 30.7-152.8 148.9z"}}]},name:"star",theme:"outlined"},s=e.i(87027);function o(){return(o=Object.assign.bind()).apply(this,arguments)}let n=t.forwardRef((e,i)=>t.createElement(s.f,o({},e,{ref:i,icon:r})));var l=e.i(69930),c=e.i(3112),d=e.i(35898),f=e.i(13367),u=e.i(46077),p=e.i(67270),m=e.i(32259),g=e.i(58219),x=e.i(94361);e.s(["default",0,function(){let e=(0,d.R)(),{styles:t}=(0,x.q)();return(0,i.jsx)(c.f,{header:{title:!1},children:(0,i.jsx)(g.f,{children:(0,i.jsx)(u.f,{variant:"borderless",className:t.heroCard,children:(0,i.jsx)(p.f,{icon:(0,i.jsx)(n,{style:{color:"var(--ant-color-primary)",fontSize:56}}),title:e.formatMessage({id:"pages.v2cfwPoints.unavailable",defaultMessage:"积分功能暂未开放"}),extra:(0,i.jsxs)(m.f,{wrap:!0,children:[(0,i.jsx)(f.f,{type:"primary",icon:(0,i.jsx)(a.f,{}),onClick:()=>d.c.push("/dashboard"),children:e.formatMessage({id:"menu.dashboard",defaultMessage:"仪表盘"})}),(0,i.jsx)(f.f,{icon:(0,i.jsx)(l.f,{}),onClick:()=>d.c.push("/user/invite"),children:e.formatMessage({id:"menu.v2cfwInvite",defaultMessage:"邀请返利"})})]})})})})})}],57191)}])})();