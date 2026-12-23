/* BUILT from src/app.jsx by tools/build.js. Edit the source, then rebuild. */
(function () {
/* Wholesale Orders Portal: the shell (header, wholesale indicator, nav, footer, toast), the router, the buyer home
   and the screen map. Every other screen lives in its own file in src/screens/ and registers itself in
   window.WOP_SCREENS (see CLAUDE.md). Source: this file. Built: src/build/app.js (tools/build.sh). */
const DS = window.DeseretBookDesignSystem_609afa || {};
const {
  Button,
  IconButton,
  Icon,
  Badge,
  Input,
  Switch,
  CountBadge,
  Toast,
  Drawer,
  ProductCard,
  SectionHeading,
  Card,
  Divider,
  Tag,
  ProgressTracker
} = DS;
const {
  useState,
  useEffect,
  useRef,
  useMemo,
  useCallback
} = React;
const W = window.WOP;
window.WOP_SCREENS = window.WOP_SCREENS || {};

/* useWop(): re-renders on any state change and returns the state. */
function useWop() {
  const [, setN] = useState(0);
  useEffect(() => W.subscribe(() => setN(n => n + 1)), []);
  return W.get();
}
function useRoute() {
  const [r, setR] = useState(W.route());
  useEffect(() => {
    const on = () => {
      setR(W.route());
    };
    addEventListener("hashchange", on);
    return () => removeEventListener("hashchange", on);
  }, []);
  return r;
}

/* ---------- Shared pieces for every screen (window.WOPUI) ---------- */

/* Brand marks. Deseret Book: the wordmark art. Shadow Mountain: a type-set placeholder until its brand assets arrive. */
function BrandMark({
  brand,
  size = "md"
}) {
  if (brand === "db") return /*#__PURE__*/React.createElement("img", {
    className: "wop-mark wop-mark-db wop-mark-" + size,
    src: "assets/wordmark.svg",
    alt: "Deseret Book"
  });
  return /*#__PURE__*/React.createElement("span", {
    className: "wop-mark wop-mark-sm wop-mark-" + size,
    "aria-label": "Shadow Mountain",
    role: "img"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "landscape",
    size: size === "lg" ? 28 : 22
  }), /*#__PURE__*/React.createElement("span", null, "Shadow Mountain"));
}

/* Wholesale price for a product: net price, list price struck through and the percent off (DBD-53, AM5). */
function WPrice({
  p,
  size = "md",
  stacked
}) {
  const pr = W.price(p);
  return /*#__PURE__*/React.createElement("div", {
    className: "wop-wprice wop-wprice-" + size + (stacked ? " is-stacked" : "")
  }, /*#__PURE__*/React.createElement("span", {
    className: "wop-wprice-net"
  }, W.money(pr.net)), /*#__PURE__*/React.createElement("span", {
    className: "wop-wprice-list"
  }, /*#__PURE__*/React.createElement("span", {
    className: "sr"
  }, "List price "), /*#__PURE__*/React.createElement("s", null, W.money(pr.list))), /*#__PURE__*/React.createElement("span", {
    className: "wop-wprice-off" + (pr.clearance ? " is-clear" : "")
  }, pr.pct, "% off"));
}

/* Availability line (CI3): in stock, low stock, or backorder with the expected date. */
function Avail({
  p
}) {
  const a = W.availability(p);
  const ic = {
    in: "check_circle",
    low: "error",
    out: "schedule"
  }[a.key];
  return /*#__PURE__*/React.createElement("span", {
    className: "wop-avail wop-avail-" + a.key
  }, /*#__PURE__*/React.createElement(Icon, {
    name: ic,
    size: 16
  }), a.label);
}

/* Publisher tag, shown on Deseret Book products a Shadow Mountain buyer toggled on, so they never mix unnoticed (DBD-54). */
function PubTag({
  p
}) {
  if (W.brand() !== "sm" || p.pub !== "db") return null;
  return /*#__PURE__*/React.createElement(Badge, {
    className: "wop-pubtag",
    tone: "dove"
  }, "Deseret Book");
}

/* Product tile: the DS ProductCard with the wholesale price block and add-to-order under it. */
function ProductTile({
  p,
  onOpen
}) {
  const open = e => {
    if (e) e.preventDefault();
    onOpen ? onOpen(p) : W.go("#/p/" + p.id);
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "wop-tile"
  }, /*#__PURE__*/React.createElement(ProductCard, {
    href: "#/p/" + p.id,
    onOpen: open,
    image: p.img,
    imageAlt: "",
    title: p.t,
    author: p.by,
    reserveSwatches: false,
    outOfStock: false,
    action: /*#__PURE__*/React.createElement("div", {
      className: "wop-tile-buy"
    }, /*#__PURE__*/React.createElement(WPrice, {
      p: p,
      stacked: true
    }), /*#__PURE__*/React.createElement(Avail, {
      p: p
    }), /*#__PURE__*/React.createElement(Button, {
      variant: "secondary",
      size: "sm",
      icon: "add",
      onClick: () => W.add(p.id, 1)
    }, "Add"))
  }), /*#__PURE__*/React.createElement(PubTag, {
    p: p
  }));
}

/* Page frame inside the shell. */
function Page({
  title,
  eyebrow,
  intro,
  actions,
  children,
  narrow,
  crumbs
}) {
  return /*#__PURE__*/React.createElement("main", {
    className: "wop-page" + (narrow ? " is-narrow" : ""),
    id: "main"
  }, crumbs && DS.Breadcrumb && /*#__PURE__*/React.createElement(DS.Breadcrumb, {
    items: crumbs
  }), (title || eyebrow) && /*#__PURE__*/React.createElement("div", {
    className: "wop-page-head"
  }, /*#__PURE__*/React.createElement("div", null, eyebrow && /*#__PURE__*/React.createElement("p", {
    className: "wop-eyebrow"
  }, eyebrow), title && /*#__PURE__*/React.createElement("h1", {
    className: "wop-h1"
  }, title), intro && /*#__PURE__*/React.createElement("p", {
    className: "wop-intro"
  }, intro)), actions && /*#__PURE__*/React.createElement("div", {
    className: "wop-page-actions"
  }, actions)), children);
}

/* Planned screen: a page that names what it will hold, so the click-through never dead-ends. */
function Planned({
  title,
  ticket,
  items
}) {
  return /*#__PURE__*/React.createElement(Page, {
    title: title,
    eyebrow: "IN PROGRESS"
  }, /*#__PURE__*/React.createElement("div", {
    className: "wop-planned"
  }, /*#__PURE__*/React.createElement("p", {
    className: "wop-body"
  }, "This screen is part of the first draft and is being designed now", ticket ? " (" + ticket + ")" : "", ". It will include:"), /*#__PURE__*/React.createElement("ul", null, (items || []).map(t => /*#__PURE__*/React.createElement("li", {
    key: t
  }, t))), /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    icon: "arrow_back",
    onClick: () => W.go("#/home")
  }, "Back to Home")));
}

/* Order status pill: always an icon and words on the DS status soft ground (same icons as the orders screens). */
const ST_ICON = /*icons*/{
  placed: "receipt_long",
  processing: "autorenew",
  backordered: "schedule",
  shipped: "local_shipping",
  delivered: "check_circle"
};
function Status({
  s
}) {
  return /*#__PURE__*/React.createElement("span", {
    className: "wop-status wop-status-" + s
  }, /*#__PURE__*/React.createElement(Icon, {
    name: ST_ICON[s] || "receipt_long",
    size: 14,
    "aria-hidden": "true"
  }), W.statusLabel[s]);
}
window.WOPUI = {
  useWop,
  useRoute,
  BrandMark,
  WPrice,
  Avail,
  PubTag,
  ProductTile,
  Page,
  Planned,
  Status,
  StatusPill: Status
};

/* ---------- Header with the wholesale indicator (DBD-50) ---------- */

function IndicatorBand() {
  const a = W.account(),
    h = W.data.help;
  return /*#__PURE__*/React.createElement("div", {
    className: "wop-band",
    role: "note",
    "aria-label": "Wholesale account"
  }, /*#__PURE__*/React.createElement("div", {
    className: "wop-band-in"
  }, /*#__PURE__*/React.createElement("span", {
    className: "wop-band-who"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "storefront",
    size: 18
  }), /*#__PURE__*/React.createElement("span", {
    className: "wop-band-eyebrow"
  }, "WHOLESALE ACCOUNT"), /*#__PURE__*/React.createElement("span", {
    className: "wop-band-name"
  }, a.name), /*#__PURE__*/React.createElement("span", {
    className: "wop-band-num"
  }, "#", a.number), W.brand() === "sm" && /*#__PURE__*/React.createElement("span", {
    className: "wop-band-cat"
  }, W.get().includeDB ? "Shadow Mountain and Deseret Book catalog" : "Shadow Mountain catalog")), /*#__PURE__*/React.createElement("span", {
    className: "wop-band-meta"
  }, /*#__PURE__*/React.createElement("span", null, a.tier), /*#__PURE__*/React.createElement("a", {
    href: "tel:" + h.phone.replace(/\D/g, "")
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "call",
    size: 16
  }), h.phone))));
}
const NAV = [{
  href: "#/catalog",
  label: "Catalog",
  key: "catalog"
}, {
  href: "#/catalog?sort=new",
  label: "New Releases",
  key: "new"
}, {
  href: "#/catalog?sale=1",
  label: "Sale & Clearance",
  key: "sale"
}, {
  href: "#/quick-order",
  label: "Quick Order",
  key: "quick-order"
}, {
  href: "#/orders",
  label: "Orders",
  key: "orders"
}, {
  href: "#/drafts",
  label: "Saved Drafts",
  key: "drafts"
}];
const navKey = r => r.name === "catalog" ? r.q.sort === "new" ? "new" : r.q.sale ? "sale" : "catalog" : r.name;
function Header({
  route
}) {
  const st = useWop();
  const brand = W.brand(),
    look = W.look(),
    a = W.account(),
    style = W.tw("indicator", "both");
  const [menu, setMenu] = useState(false);
  const [q, setQ] = useState(route.name === "search" ? route.parts[1] || "" : "");
  const count = W.count();
  const cur = navKey(route);
  const submit = e => {
    e.preventDefault();
    if (q.trim()) W.go("#/search/" + encodeURIComponent(q.trim()));
  };
  const toggle = brand === "sm" && /*#__PURE__*/React.createElement("label", {
    className: "wop-dbtoggle"
  }, /*#__PURE__*/React.createElement(Switch, {
    checked: !!st.includeDB,
    onChange: e => {
      W.set({
        includeDB: e.target.checked
      });
      W.toast({
        tone: "neutral",
        message: e.target.checked ? "Deseret Book products are on" : "Showing Shadow Mountain titles only"
      });
    },
    label: "Include Deseret Book products"
  }));
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("a", {
    className: "wop-skip",
    href: "#main",
    onClick: e => {
      e.preventDefault();
      const m = document.getElementById("main");
      if (m) {
        m.setAttribute("tabindex", "-1");
        m.focus();
      }
    }
  }, "Skip to content"), style !== "badge" && /*#__PURE__*/React.createElement(IndicatorBand, null), /*#__PURE__*/React.createElement("header", {
    className: "wop-hdr"
  }, /*#__PURE__*/React.createElement("div", {
    className: "wop-hdr-in"
  }, /*#__PURE__*/React.createElement(IconButton, {
    className: "wop-only-sm",
    icon: "menu",
    label: "Menu",
    variant: "ghost",
    iconSize: 22,
    onClick: () => setMenu(true)
  }), /*#__PURE__*/React.createElement("a", {
    className: "wop-logo",
    href: "#/home",
    "aria-label": (look === "sm" ? "Shadow Mountain" : "Deseret Book") + " Wholesale home"
  }, /*#__PURE__*/React.createElement(BrandMark, {
    brand: look
  }), /*#__PURE__*/React.createElement("span", {
    className: "wop-logo-tag" + (style !== "banner" ? " is-badge" : "")
  }, "WHOLESALE")), /*#__PURE__*/React.createElement("form", {
    className: "wop-search",
    role: "search",
    onSubmit: submit
  }, /*#__PURE__*/React.createElement(Input, {
    icon: "search",
    placeholder: "Search by title, author, ISBN or SKU",
    "aria-label": "Search the catalog",
    value: q,
    onChange: e => setQ(e.target.value)
  })), /*#__PURE__*/React.createElement("div", {
    className: "wop-hdr-actions"
  }, style === "badge" && /*#__PURE__*/React.createElement("span", {
    className: "wop-acct-chip",
    title: a.name + " #" + a.number
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "storefront",
    size: 16
  }), a.name), /*#__PURE__*/React.createElement("a", {
    className: "wop-ib wop-ib-acct",
    href: "#/account",
    "aria-label": "Account, " + a.buyer.first + " " + a.buyer.last
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "person",
    size: 20,
    weight: 300,
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      overflow: "visible",
      fontSize: 30
    }
  }), /*#__PURE__*/React.createElement("span", {
    className: "wop-ib-lab"
  }, a.buyer.first)), /*#__PURE__*/React.createElement("a", {
    className: "wop-ib wop-ib-cart",
    href: "#/cart",
    "aria-label": "Cart, " + count + " items"
  }, /*#__PURE__*/React.createElement(CountBadge, {
    variant: "pill",
    count: count,
    "aria-hidden": "true"
  }), /*#__PURE__*/React.createElement("span", {
    className: "wop-ib-lab"
  }, "Cart")))), /*#__PURE__*/React.createElement("nav", {
    className: "wop-nav wop-only-lg",
    "aria-label": "Wholesale"
  }, /*#__PURE__*/React.createElement("div", {
    className: "wop-nav-in"
  }, /*#__PURE__*/React.createElement("ul", null, NAV.map(n => /*#__PURE__*/React.createElement("li", {
    key: n.key
  }, /*#__PURE__*/React.createElement("a", {
    href: n.href,
    "aria-current": cur === n.key ? "page" : undefined
  }, n.label)))), toggle)), brand === "sm" && /*#__PURE__*/React.createElement("div", {
    className: "wop-only-sm wop-toggle-row"
  }, toggle)), /*#__PURE__*/React.createElement(Drawer, {
    open: menu,
    onClose: () => setMenu(false),
    side: "left",
    header: /*#__PURE__*/React.createElement(BrandMark, {
      brand: look
    }),
    "aria-label": "Menu",
    closeLabel: "Close menu",
    padded: false
  }, /*#__PURE__*/React.createElement("div", {
    className: "wop-menu-acct"
  }, /*#__PURE__*/React.createElement("span", {
    className: "wop-band-eyebrow"
  }, "WHOLESALE ACCOUNT"), /*#__PURE__*/React.createElement("strong", null, a.name), /*#__PURE__*/React.createElement("span", null, "#", a.number, " · ", a.tier)), /*#__PURE__*/React.createElement("ul", {
    className: "wop-menu"
  }, [{
    href: "#/home",
    label: "Home",
    key: "home"
  }].concat(NAV, [{
    href: "#/account",
    label: "Account",
    key: "account"
  }, {
    href: "#/help",
    label: "Ask a Question",
    key: "help"
  }]).map(n => /*#__PURE__*/React.createElement("li", {
    key: n.key
  }, /*#__PURE__*/React.createElement("a", {
    href: n.href,
    onClick: () => setMenu(false),
    "aria-current": cur === n.key ? "page" : undefined
  }, n.label, /*#__PURE__*/React.createElement(Icon, {
    name: "arrow_forward",
    size: 14
  })))))));
}
function Footer({
  shell,
  brand: pubBrand
}) {
  const h = W.data.help,
    pub = shell === "public",
    brand = pub ? pubBrand : W.look();
  return /*#__PURE__*/React.createElement("footer", {
    className: "wop-ftr"
  }, /*#__PURE__*/React.createElement("div", {
    className: "wop-ftr-in"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("p", {
    className: "wop-ftr-h"
  }, "Need Help?"), /*#__PURE__*/React.createElement("p", {
    className: "wop-ftr-p"
  }, "Call the wholesale team at ", /*#__PURE__*/React.createElement("a", {
    href: "tel:" + h.phone.replace(/\D/g, "")
  }, h.phone), ", ", h.hours, "."), /*#__PURE__*/React.createElement("p", {
    className: "wop-ftr-p"
  }, "Email ", /*#__PURE__*/React.createElement("a", {
    href: "mailto:" + h.email
  }, h.email), " or ", /*#__PURE__*/React.createElement("a", {
    href: pub ? "#/help?public=1" : "#/help"
  }, "ask a question"), pub ? "." : " about an order.")), !pub && /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("p", {
    className: "wop-ftr-h"
  }, "Your Account"), /*#__PURE__*/React.createElement("ul", {
    className: "wop-ftr-links"
  }, /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("a", {
    href: "#/orders"
  }, "Orders and tracking")), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("a", {
    href: "#/drafts"
  }, "Saved drafts")), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("a", {
    href: "#/account"
  }, "Account details")), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("a", {
    href: "#/"
  }, "Sign out")))), /*#__PURE__*/React.createElement("div", {
    className: "wop-ftr-brand"
  }, brand ? /*#__PURE__*/React.createElement(BrandMark, {
    brand: brand
  }) : /*#__PURE__*/React.createElement("span", {
    className: "wop-logo-both"
  }, /*#__PURE__*/React.createElement(BrandMark, {
    brand: "sm"
  }), /*#__PURE__*/React.createElement(BrandMark, {
    brand: "db"
  })), /*#__PURE__*/React.createElement("p", {
    className: "wop-ftr-p"
  }, "Wholesale ordering for libraries, schools, bookstores, and wholesale partners."))), /*#__PURE__*/React.createElement("p", {
    className: "wop-ftr-copy"
  }, "© 2026 Deseret Book Company"));
}

/* Minimal header for the screens before sign-in. */
function PublicHeader({
  brand
}) {
  return /*#__PURE__*/React.createElement("header", {
    className: "wop-hdr wop-hdr-public"
  }, /*#__PURE__*/React.createElement("div", {
    className: "wop-hdr-in"
  }, /*#__PURE__*/React.createElement("a", {
    className: "wop-logo",
    href: "#/",
    "aria-label": "Wholesale welcome"
  }, brand ? /*#__PURE__*/React.createElement(BrandMark, {
    brand: brand
  }) : /*#__PURE__*/React.createElement("span", {
    className: "wop-logo-both"
  }, /*#__PURE__*/React.createElement(BrandMark, {
    brand: "sm"
  }), /*#__PURE__*/React.createElement(BrandMark, {
    brand: "db"
  })), /*#__PURE__*/React.createElement("span", {
    className: "wop-logo-tag"
  }, "WHOLESALE")), /*#__PURE__*/React.createElement("div", {
    className: "wop-hdr-actions"
  }, /*#__PURE__*/React.createElement("a", {
    className: "wop-hdr-link",
    href: "#/help?public=1"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "support_agent",
    size: 20
  }), /*#__PURE__*/React.createElement("span", null, "Help")))));
}
window.WOPUI.PublicHeader = PublicHeader;

/* ---------- Buyer home after sign-in (DBD-52) ---------- */

function Home() {
  useWop();
  const brand = W.brand(),
    a = W.account(),
    d = W.data;
  const orders = d.orders[brand],
    drafts = d.drafts[brand],
    ann = d.announcements[brand];
  const fresh = W.products().slice().sort((x, y) => y.release.localeCompare(x.release)).slice(0, 10);
  const open = orders.filter(o => o.status !== "delivered");
  const st = {
    placed: 0,
    processing: 1,
    shipped: 2,
    delivered: 3,
    backordered: 1
  };
  return /*#__PURE__*/React.createElement("main", {
    className: "wop-page wop-home",
    id: "main"
  }, /*#__PURE__*/React.createElement("section", {
    className: "wop-home-hello"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("p", {
    className: "wop-eyebrow"
  }, brand === "sm" ? "WHOLESALE · SHADOW MOUNTAIN CATALOG" : "DESERET BOOK WHOLESALE"), /*#__PURE__*/React.createElement("h1", {
    className: "wop-h1"
  }, "Welcome Back, ", a.buyer.first), /*#__PURE__*/React.createElement("p", {
    className: "wop-intro"
  }, "You’re ordering for ", a.name, ". Wholesale prices for your account show on every product.")), /*#__PURE__*/React.createElement("div", {
    className: "wop-home-cta"
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    size: "lg",
    icon: "menu_book",
    onClick: () => W.go("#/catalog")
  }, "Browse the Catalog"), /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    size: "lg",
    icon: "playlist_add",
    onClick: () => W.go("#/quick-order")
  }, "Quick Order"))), /*#__PURE__*/React.createElement("div", {
    className: "wop-home-grid"
  }, /*#__PURE__*/React.createElement("section", {
    className: "wop-panel wop-acct-card",
    "aria-labelledby": "acct-h"
  }, /*#__PURE__*/React.createElement("h2", {
    className: "wop-h3",
    id: "acct-h"
  }, "Your Account"), /*#__PURE__*/React.createElement("dl", {
    className: "wop-dl"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("dt", null, "Account"), /*#__PURE__*/React.createElement("dd", null, a.name, /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("span", {
    className: "wop-muted"
  }, "#", a.number, " · ", a.type))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("dt", null, "Pricing"), /*#__PURE__*/React.createElement("dd", null, a.tier)), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("dt", null, "Payment"), /*#__PURE__*/React.createElement("dd", null, W.hasTerms() ? a.terms + " terms, invoiced when your order ships" : "Card at checkout. You can apply for Net 30 terms after your first order.")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("dt", null, "Ships to"), /*#__PURE__*/React.createElement("dd", null, a.shipTo.length > 1 ? a.shipTo.length + " addresses on file" : a.shipTo[0].line)), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("dt", null, "Order minimum"), /*#__PURE__*/React.createElement("dd", null, W.money(a.minimum), " per order"))), /*#__PURE__*/React.createElement("a", {
    className: "wop-link",
    href: "#/account"
  }, "Manage Account", /*#__PURE__*/React.createElement(Icon, {
    name: "arrow_forward",
    size: 14
  }))), /*#__PURE__*/React.createElement("section", {
    className: "wop-panel",
    "aria-labelledby": "orders-h"
  }, /*#__PURE__*/React.createElement("div", {
    className: "wop-panel-head"
  }, /*#__PURE__*/React.createElement("h2", {
    className: "wop-h3",
    id: "orders-h"
  }, "Recent Orders"), /*#__PURE__*/React.createElement("a", {
    className: "wop-link",
    href: "#/orders"
  }, "All Orders", /*#__PURE__*/React.createElement(Icon, {
    name: "arrow_forward",
    size: 14
  }))), /*#__PURE__*/React.createElement("ul", {
    className: "wop-olist"
  }, orders.map(o => /*#__PURE__*/React.createElement("li", {
    key: o.id
  }, /*#__PURE__*/React.createElement("a", {
    href: "#/orders/" + o.id,
    className: "wop-orow"
  }, /*#__PURE__*/React.createElement("span", {
    className: "wop-orow-main"
  }, /*#__PURE__*/React.createElement("strong", null, "PO ", o.po), /*#__PURE__*/React.createElement("span", {
    className: "wop-muted"
  }, W.date(o.date, true), " · ", o.items, " items · ", o.shipTo)), /*#__PURE__*/React.createElement(Status, {
    s: o.status
  }), /*#__PURE__*/React.createElement("span", {
    className: "wop-orow-total"
  }, W.money(o.total)))))), open[0] && /*#__PURE__*/React.createElement("div", {
    className: "wop-track"
  }, /*#__PURE__*/React.createElement("p", {
    className: "wop-caption"
  }, "PO ", open[0].po, open[0].tracking ? " · Tracking " + open[0].tracking : ""), /*#__PURE__*/React.createElement(ProgressTracker, {
    steps: ["Order placed", "Processing", "Shipped", "Delivered"],
    current: st[open[0].status],
    label: "Order progress"
  }))), /*#__PURE__*/React.createElement("section", {
    className: "wop-panel",
    "aria-labelledby": "quick-h"
  }, /*#__PURE__*/React.createElement("h2", {
    className: "wop-h3",
    id: "quick-h"
  }, "Pick Up Where You Left Off"), /*#__PURE__*/React.createElement("ul", {
    className: "wop-qlist"
  }, drafts.map(x => /*#__PURE__*/React.createElement("li", {
    key: x.id
  }, /*#__PURE__*/React.createElement("a", {
    href: "#/drafts/" + x.id
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "edit_note",
    size: 20
  }), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("strong", null, x.name), /*#__PURE__*/React.createElement("span", {
    className: "wop-muted"
  }, "Draft · ", x.items, " items · ", W.money(x.total), " · saved ", W.date(x.updated, true))), /*#__PURE__*/React.createElement(Icon, {
    name: "arrow_forward",
    size: 14
  })))), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("a", {
    href: "#/orders/" + orders[0].id + "?reorder=1"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "replay",
    size: 20
  }), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("strong", null, "Reorder PO ", orders[0].po), /*#__PURE__*/React.createElement("span", {
    className: "wop-muted"
  }, "Same titles and quantities as ", W.date(orders[0].date, true))), /*#__PURE__*/React.createElement(Icon, {
    name: "arrow_forward",
    size: 14
  }))), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("a", {
    href: "#/cart"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "shopping_cart",
    size: 20
  }), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("strong", null, "Cart"), /*#__PURE__*/React.createElement("span", {
    className: "wop-muted"
  }, W.count() ? W.count() + " items · " + W.money(W.subtotal()) : "Empty")), /*#__PURE__*/React.createElement(Icon, {
    name: "arrow_forward",
    size: 14
  })))))), /*#__PURE__*/React.createElement("section", {
    className: "wop-ann",
    "aria-labelledby": "ann-h"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("p", {
    className: "wop-eyebrow"
  }, "ANNOUNCEMENT"), /*#__PURE__*/React.createElement("h2", {
    className: "wop-h2",
    id: "ann-h"
  }, ann.title), /*#__PURE__*/React.createElement("p", {
    className: "wop-body"
  }, ann.body)), /*#__PURE__*/React.createElement(Button, {
    variant: "dark",
    onClick: () => W.go("#/catalog?sort=new")
  }, ann.cta)), /*#__PURE__*/React.createElement("section", {
    className: "wop-home-rail",
    "aria-label": "New releases"
  }, /*#__PURE__*/React.createElement(SectionHeading, {
    title: "New Releases",
    href: "#/catalog?sort=new",
    onSeeAll: e => {
      e.preventDefault();
      W.go("#/catalog?sort=new");
    }
  }), /*#__PURE__*/React.createElement("div", {
    className: "wop-rail"
  }, fresh.map(p => /*#__PURE__*/React.createElement(ProductTile, {
    key: p.id,
    p: p
  })))), /*#__PURE__*/React.createElement("section", {
    className: "wop-help-band",
    "aria-labelledby": "help-h"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "support_agent",
    size: 28
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h2", {
    className: "wop-h3",
    id: "help-h"
  }, "Questions About an Order or an Invoice?"), /*#__PURE__*/React.createElement("p", {
    className: "wop-body"
  }, "Call ", d.help.phone, ", ", d.help.hours, ", or send the wholesale team a question. We reply within one business day.")), /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    icon: "chat_add_on",
    onClick: () => W.go("#/help")
  }, "Ask a Question")));
}

/* ---------- Screen map: every screen of the draft, its ticket and requirement IDs ---------- */

const MAP = [{
  group: "Before sign-in",
  items: [{
    href: "#/",
    name: "Welcome page with both entry points",
    ref: "DBD-49 · AM1"
  }, {
    href: "#/sign-in/sm",
    name: "Sign-in, Shadow Mountain",
    ref: "DBD-49 · AM1"
  }, {
    href: "#/sign-in/db",
    name: "Sign-in, Deseret Book (email link or code)",
    ref: "DBD-49 · AM1 · AM4"
  }, {
    href: "#/request",
    name: "Request an account or ask a question",
    ref: "DBD-51 · AM2 · AD2"
  }]
}, {
  group: "After sign-in",
  items: [{
    href: "#/home",
    name: "Buyer home",
    ref: "DBD-52 · MP4 · NF5"
  }, {
    href: "#/home",
    name: "Wholesale indicator on every page",
    ref: "DBD-50 · AM1"
  }, {
    href: "#/catalog",
    name: "Catalog, search and filters",
    ref: "DBD-53 · CI2 · CI3"
  }, {
    href: "#/catalog",
    name: "Shadow Mountain → Deseret Book toggle",
    ref: "DBD-54 · AM1"
  }, {
    href: "#/p/P6087437",
    name: "Product page",
    ref: "AM5 · CI2 · CI3"
  }, {
    href: "#/cart",
    name: "Cart: PO number, notes, shipping, 10% stock limit and backorders, promo codes, minimum, drafts",
    ref: "OR1 · OR5 · AM7 · MP1"
  }, {
    href: "#/quick-order",
    name: "Quick order by ISBN or SKU",
    ref: "OR2"
  }, {
    href: "#/checkout",
    name: "Checkout: card, or Net 30 terms when approved",
    ref: "AM6 · PA1"
  }, {
    href: "#/orders",
    name: "Order history, detail, tracking and reorder",
    ref: "OM1 · OM2 · OR2"
  }, {
    href: "#/drafts",
    name: "Saved drafts",
    ref: "OR5"
  }, {
    href: "#/account",
    name: "Account: who can sign in, addresses, pricing, terms",
    ref: "AM4 · AM5 · AM6"
  }, {
    href: "#/help",
    name: "Ask a question (prefilled inquiry form)",
    ref: "PA2 · AD2 · NF5"
  }]
}];
function ScreenMap() {
  return /*#__PURE__*/React.createElement(Page, {
    title: "Screen Map",
    eyebrow: "FIRST DRAFT · WHOLESALE ORDERS PORTAL",
    intro: "Every screen in the draft, with the Linear ticket and requirement IDs it covers. Use the Tweaks panel to switch between Shadow Mountain and Deseret Book."
  }, MAP.map(g => /*#__PURE__*/React.createElement("section", {
    key: g.group,
    className: "wop-map-group"
  }, /*#__PURE__*/React.createElement("h2", {
    className: "wop-h3"
  }, g.group), /*#__PURE__*/React.createElement("ul", {
    className: "wop-map"
  }, g.items.map(it => {
    const key = it.href.replace(/^#\//, "").split(/[/?]/)[0];
    const built = !!(key === "" || key === "home" || window.WOP_SCREENS[key]);
    return /*#__PURE__*/React.createElement("li", {
      key: it.name
    }, /*#__PURE__*/React.createElement("a", {
      href: it.href
    }, /*#__PURE__*/React.createElement("span", null, it.name), /*#__PURE__*/React.createElement("span", {
      className: "wop-muted"
    }, it.ref), /*#__PURE__*/React.createElement("span", {
      className: "wop-map-state" + (built ? " is-ready" : "")
    }, built ? "Draft ready" : "In progress")));
  })))));
}

/* ---------- Router ---------- */

const PLANNED = {
  "sign-in": {
    title: "Sign In",
    ticket: "DBD-49",
    items: ["Branded sign-in for each entry point", "Errors for a wrong sign-in and an email with no account", "Request an account link"],
    shell: "public"
  },
  request: {
    title: "Request a Wholesale Account",
    ticket: "DBD-51",
    items: ["Business, billing and shipping details", "Tax exemption and reseller certificate", "Confirmation and errors"],
    shell: "public"
  },
  catalog: {
    title: "Catalog",
    ticket: "DBD-53",
    items: ["Wholesale prices on every product", "Search and filters", "Sale and clearance section"]
  },
  search: {
    title: "Search Results",
    ticket: "DBD-53",
    items: ["Results with wholesale prices", "Filters"]
  },
  p: {
    title: "Product",
    items: ["Pricing breakdown", "Availability and expected date", "Add to order"]
  },
  cart: {
    title: "Cart",
    items: ["PO number and notes", "Shipping options with cost", "Split shipments", "$250 minimum", "Save and print a draft"]
  },
  "quick-order": {
    title: "Quick Order",
    items: ["Enter ISBNs or SKUs and quantities"]
  },
  checkout: {
    title: "Checkout",
    items: ["Card on the payment page for a first order", "Net 30 or ACH for established accounts", "Charged when it ships"]
  },
  orders: {
    title: "Orders",
    items: ["Order history", "Status and tracking", "PDF download", "Reorder"]
  },
  drafts: {
    title: "Saved Drafts",
    items: ["Drafts saved over several sessions", "Print and share for approval"]
  },
  account: {
    title: "Account",
    items: ["Addresses", "Users and roles", "Payment terms and backorder preference"]
  },
  help: {
    title: "Ask a Question",
    items: ["Prefilled inquiry form", "Phone and email"]
  }
};

/* A screen that throws shows a message instead of blanking the whole prototype. */
class Boundary extends React.Component {
  constructor(p) {
    super(p);
    this.state = {
      err: null
    };
  }
  static getDerivedStateFromError(err) {
    return {
      err
    };
  }
  componentDidUpdate(prev) {
    if (prev.k !== this.props.k && this.state.err) this.setState({
      err: null
    });
  }
  render() {
    if (this.state.err) return /*#__PURE__*/React.createElement(Page, {
      title: "This Screen Didn’t Load"
    }, /*#__PURE__*/React.createElement("p", {
      className: "wop-body"
    }, "Something went wrong while drawing this screen. ", /*#__PURE__*/React.createElement("a", {
      className: "wop-link",
      href: "#/home"
    }, "Go to Home")));
    return this.props.children;
  }
}
function App() {
  const route = useRoute();
  const st = useWop();
  const brand = W.brand();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [route.path]);
  let shellNow = "app",
    pubBrandNow = null; /* filled below, read by the brand effect */
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.brand = shellNow === "public" ? pubBrandNow || "db" : W.look();
    const hue = W.tw("smHue", "blue");
    [100, 200, 300, 400, 500, 600, 700].forEach(v => root.style.setProperty("--sm-" + v, "var(--db-" + hue + "-" + v + ")"));
    root.dataset.indicator = W.tw("indicator", "both");
    root.style.setProperty("--sm-tint", W.tw("smTint", 45) + "%");
  });
  const name = route.name;
  let screen,
    shell = "app";
  if (name === "" || name === "welcome") {
    screen = window.WOP_SCREENS.welcome;
    shell = "public";
  } else if (name === "home") screen = {
    render: Home
  };else if (name === "map") screen = {
    render: ScreenMap
  };else screen = window.WOP_SCREENS[name];
  if (screen && screen.shell) shell = typeof screen.shell === "function" ? screen.shell(route) : screen.shell;
  let body;
  if (screen) {
    const C = screen.render;
    body = /*#__PURE__*/React.createElement(C, {
      route: route
    });
  } else if (PLANNED[name]) {
    body = /*#__PURE__*/React.createElement(Planned, PLANNED[name]);
    if (PLANNED[name].shell) shell = PLANNED[name].shell;
  } else if (name === "" || name === "welcome") body = /*#__PURE__*/React.createElement(Planned, {
    title: "Welcome",
    ticket: "DBD-49",
    items: ["Shadow Mountain and Deseret Book entry points"]
  });else body = /*#__PURE__*/React.createElement(Page, {
    title: "Page Not Found"
  }, /*#__PURE__*/React.createElement("p", {
    className: "wop-body"
  }, "This page isn’t part of the draft. ", /*#__PURE__*/React.createElement("a", {
    className: "wop-link",
    href: "#/home"
  }, "Go to Home")));
  const t = st.toastMsg;
  const wm = W.tw("welcome", "both");
  const pubBrand = route.parts[0] === "sign-in" ? route.parts[1] : wm === "sm" || wm === "db" ? wm : wm === "tab" ? "db" : null;
  shellNow = shell;
  pubBrandNow = pubBrand;
  return /*#__PURE__*/React.createElement("div", {
    className: "wop-app wop-shell-" + shell + (shell === "app" && brand === "sm" ? " has-toggle" : "")
  }, shell === "app" && /*#__PURE__*/React.createElement(Header, {
    route: route
  }), shell === "public" && /*#__PURE__*/React.createElement(PublicHeader, {
    brand: pubBrand
  }), /*#__PURE__*/React.createElement(Boundary, {
    k: route.path
  }, body), shell !== "bare" && /*#__PURE__*/React.createElement(Footer, {
    shell: shell,
    brand: pubBrand
  }), t && /*#__PURE__*/React.createElement(Toast, {
    key: t.seq,
    open: true,
    fixed: true,
    tone: t.tone || "neutral",
    message: t.message,
    link: t.link,
    onDismiss: () => W.set({
      toastMsg: null
    })
  }));
}

/* Screens load after this file (they use window.WOPUI), so the app renders once every script has run. */
const start = () => ReactDOM.createRoot(document.getElementById("root")).render(/*#__PURE__*/React.createElement(App, null));
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);else start();
})();
