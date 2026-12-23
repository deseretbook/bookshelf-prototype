/* Wholesale Orders Portal: the shell (header, wholesale indicator, nav, footer, toast), the router, the buyer home
   and the screen map. Every other screen lives in its own file in src/screens/ and registers itself in
   window.WOP_SCREENS (see CLAUDE.md). Source: this file. Built: src/build/app.js (tools/build.sh). */
const DS = window.DeseretBookDesignSystem_609afa || {};
const { Button, IconButton, Icon, Badge, Input, Switch, CountBadge, Toast, Drawer, ProductCard, SectionHeading, Card, Divider, Tag, ProgressTracker } = DS;
const { useState, useEffect, useRef, useMemo, useCallback } = React;
const W = window.WOP;
window.WOP_SCREENS = window.WOP_SCREENS || {};

/* useWop(): re-renders on any state change and returns the state. */
function useWop() {
  const [, setN] = useState(0);
  useEffect(() => W.subscribe(() => setN((n) => n + 1)), []);
  return W.get();
}
function useRoute() {
  const [r, setR] = useState(W.route());
  useEffect(() => { const on = () => { setR(W.route()); }; addEventListener("hashchange", on); return () => removeEventListener("hashchange", on); }, []);
  return r;
}

/* ---------- Shared pieces for every screen (window.WOPUI) ---------- */

/* Brand marks. Deseret Book: the wordmark art. Shadow Mountain: a type-set placeholder until its brand assets arrive. */
function BrandMark({ brand, size = "md" }) {
  if (brand === "db") return <img className={"wop-mark wop-mark-db wop-mark-" + size} src="assets/wordmark.svg" alt="Deseret Book" />;
  return (
    <span className={"wop-mark wop-mark-sm wop-mark-" + size} aria-label="Shadow Mountain" role="img">
      <Icon name="landscape" size={size === "lg" ? 28 : 22} />
      <span>Shadow Mountain</span>
    </span>
  );
}

/* Wholesale price for a product: net price, list price struck through and the percent off (DBD-53, AM5). */
function WPrice({ p, size = "md", stacked }) {
  const pr = W.price(p);
  return (
    <div className={"wop-wprice wop-wprice-" + size + (stacked ? " is-stacked" : "")}>
      <span className="wop-wprice-net">{W.money(pr.net)}</span>
      <span className="wop-wprice-list"><span className="sr">List price </span><s>{W.money(pr.list)}</s></span>
      <span className={"wop-wprice-off" + (pr.clearance ? " is-clear" : "")}>{pr.pct}% off</span>
    </div>
  );
}

/* Availability line (CI3): in stock, low stock, or backorder with the expected date. */
function Avail({ p }) {
  const a = W.availability(p);
  const ic = { in: "check_circle", low: "error", out: "schedule" }[a.key];
  return <span className={"wop-avail wop-avail-" + a.key}><Icon name={ic} size={16} />{a.label}</span>;
}

/* Publisher tag, shown on Deseret Book products a Shadow Mountain buyer toggled on, so they never mix unnoticed (DBD-54). */
function PubTag({ p }) {
  if (W.brand() !== "sm" || p.pub !== "db") return null;
  return <Badge className="wop-pubtag" tone="dove">Deseret Book</Badge>;
}

/* Product tile: the DS ProductCard with the wholesale price block and add-to-order under it. */
function ProductTile({ p, onOpen }) {
  const open = (e) => { if (e) e.preventDefault(); onOpen ? onOpen(p) : W.go("#/p/" + p.id); };
  return (
    <div className="wop-tile">
      <ProductCard href={"#/p/" + p.id} onOpen={open} image={p.img} imageAlt="" title={p.t} author={p.by} reserveSwatches={false}
        outOfStock={false}
        action={<div className="wop-tile-buy"><WPrice p={p} stacked /><Avail p={p} /><Button variant="secondary" size="sm" icon="add" onClick={() => W.add(p.id, 1)}>Add</Button></div>} />
      <PubTag p={p} />
    </div>
  );
}

/* Page frame inside the shell. */
function Page({ title, eyebrow, intro, actions, children, narrow, crumbs }) {
  return (
    <main className={"wop-page" + (narrow ? " is-narrow" : "")} id="main">
      {crumbs && DS.Breadcrumb && <DS.Breadcrumb items={crumbs} />}
      {(title || eyebrow) && (
        <div className="wop-page-head">
          <div>
            {eyebrow && <p className="wop-eyebrow">{eyebrow}</p>}
            {title && <h1 className="wop-h1">{title}</h1>}
            {intro && <p className="wop-intro">{intro}</p>}
          </div>
          {actions && <div className="wop-page-actions">{actions}</div>}
        </div>
      )}
      {children}
    </main>
  );
}

/* Planned screen: a page that names what it will hold, so the click-through never dead-ends. */
function Planned({ title, ticket, items }) {
  return (
    <Page title={title} eyebrow="IN PROGRESS">
      <div className="wop-planned">
        <p className="wop-body">This screen is part of the first draft and is being designed now{ticket ? " (" + ticket + ")" : ""}. It will include:</p>
        <ul>{(items || []).map((t) => <li key={t}>{t}</li>)}</ul>
        <Button variant="secondary" icon="arrow_back" onClick={() => W.go("#/home")}>Back to Home</Button>
      </div>
    </Page>
  );
}

/* Order status pill: always an icon and words on the DS status soft ground (same icons as the orders screens). */
const ST_ICON = /*icons*/ { placed: "receipt_long", processing: "autorenew", backordered: "schedule", shipped: "local_shipping", delivered: "check_circle" };
function Status({ s }) {
  return <span className={"wop-status wop-status-" + s}><Icon name={ST_ICON[s] || "receipt_long"} size={14} aria-hidden="true" />{W.statusLabel[s]}</span>;
}

window.WOPUI = { useWop, useRoute, BrandMark, WPrice, Avail, PubTag, ProductTile, Page, Planned, Status, StatusPill: Status };

/* ---------- Header with the wholesale indicator (DBD-50) ---------- */

function IndicatorBand() {
  const a = W.account(), h = W.data.help;
  return (
    <div className="wop-band" role="note" aria-label="Wholesale account">
      <div className="wop-band-in">
        <span className="wop-band-who">
          <Icon name="storefront" size={18} />
          <span className="wop-band-eyebrow">WHOLESALE ACCOUNT</span>
          <span className="wop-band-name">{a.name}</span>
          <span className="wop-band-num">#{a.number}</span>
          {W.brand() === "sm" && <span className="wop-band-cat">{W.get().includeDB ? "Shadow Mountain and Deseret Book catalog" : "Shadow Mountain catalog"}</span>}
        </span>
        <span className="wop-band-meta">
          <span>{a.tier}</span>
          <a href={"tel:" + h.phone.replace(/\D/g, "")}><Icon name="call" size={16} />{h.phone}</a>
        </span>
      </div>
    </div>
  );
}

const NAV = [
  { href: "#/catalog", label: "Catalog", key: "catalog" },
  { href: "#/catalog?sort=new", label: "New Releases", key: "new" },
  { href: "#/catalog?sale=1", label: "Sale & Clearance", key: "sale" },
  { href: "#/quick-order", label: "Quick Order", key: "quick-order" },
  { href: "#/orders", label: "Orders", key: "orders" },
  { href: "#/drafts", label: "Saved Drafts", key: "drafts" }
];
const navKey = (r) => r.name === "catalog" ? (r.q.sort === "new" ? "new" : r.q.sale ? "sale" : "catalog") : r.name;

function Header({ route }) {
  const st = useWop();
  const brand = W.brand(), look = W.look(), a = W.account(), style = W.tw("indicator", "both");
  const [menu, setMenu] = useState(false);
  const [q, setQ] = useState(route.name === "search" ? route.parts[1] || "" : "");
  const count = W.count();
  const cur = navKey(route);
  const submit = (e) => { e.preventDefault(); if (q.trim()) W.go("#/search/" + encodeURIComponent(q.trim())); };
  const toggle = brand === "sm" && (
    <label className="wop-dbtoggle">
      <Switch checked={!!st.includeDB} onChange={(e) => { W.set({ includeDB: e.target.checked }); W.toast({ tone: "neutral", message: e.target.checked ? "Deseret Book products are on" : "Showing Shadow Mountain titles only" }); }} label="Include Deseret Book products" />
    </label>
  );
  return (
    <>
      <a className="wop-skip" href="#main" onClick={(e) => { e.preventDefault(); const m = document.getElementById("main"); if (m) { m.setAttribute("tabindex", "-1"); m.focus(); } }}>Skip to content</a>
      {style !== "badge" && <IndicatorBand />}
      <header className="wop-hdr">
        <div className="wop-hdr-in">
          <IconButton className="wop-only-sm" icon="menu" label="Menu" variant="ghost" iconSize={22} onClick={() => setMenu(true)} />
          <a className="wop-logo" href="#/home" aria-label={(look === "sm" ? "Shadow Mountain" : "Deseret Book") + " Wholesale home"}>
            <BrandMark brand={look} />
            <span className={"wop-logo-tag" + (style !== "banner" ? " is-badge" : "")}>WHOLESALE</span>
          </a>
          <form className="wop-search" role="search" onSubmit={submit}>
            <Input icon="search" placeholder="Search by title, author, ISBN or SKU" aria-label="Search the catalog" value={q} onChange={(e) => setQ(e.target.value)} />
          </form>
          <div className="wop-hdr-actions">
            {style === "badge" && <span className="wop-acct-chip" title={a.name + " #" + a.number}><Icon name="storefront" size={16} />{a.name}</span>}
            {/* Account and cart follow the Improved eComm header icons (person at the same optical size, CountBadge pill, 9px
                caps labels under the icons from 1024px), with the buyer's first name under the person icon. */}
            <a className="wop-ib wop-ib-acct" href="#/account" aria-label={"Account, " + a.buyer.first + " " + a.buyer.last}>
              <Icon name="person" size={20} weight={300} style={{ display: "flex", alignItems: "center", justifyContent: "center", overflow: "visible", fontSize: 30 }} />
              <span className="wop-ib-lab">{a.buyer.first}</span>
            </a>
            <a className="wop-ib wop-ib-cart" href="#/cart" aria-label={"Cart, " + count + " items"}>
              <CountBadge variant="pill" count={count} aria-hidden="true" />
              <span className="wop-ib-lab">Cart</span>
            </a>
          </div>
        </div>
        <nav className="wop-nav wop-only-lg" aria-label="Wholesale">
          <div className="wop-nav-in">
            <ul>{NAV.map((n) => <li key={n.key}><a href={n.href} aria-current={cur === n.key ? "page" : undefined}>{n.label}</a></li>)}</ul>
            {toggle}
          </div>
        </nav>
        {brand === "sm" && <div className="wop-only-sm wop-toggle-row">{toggle}</div>}
      </header>
      <Drawer open={menu} onClose={() => setMenu(false)} side="left" header={<BrandMark brand={look} />} aria-label="Menu" closeLabel="Close menu" padded={false}>
        <div className="wop-menu-acct"><span className="wop-band-eyebrow">WHOLESALE ACCOUNT</span><strong>{a.name}</strong><span>#{a.number} · {a.tier}</span></div>
        <ul className="wop-menu">
          {[{ href: "#/home", label: "Home", key: "home" }].concat(NAV, [{ href: "#/account", label: "Account", key: "account" }, { href: "#/help", label: "Ask a Question", key: "help" }]).map((n) => (
            <li key={n.key}><a href={n.href} onClick={() => setMenu(false)} aria-current={cur === n.key ? "page" : undefined}>{n.label}<Icon name="arrow_forward" size={14} /></a></li>
          ))}
        </ul>
      </Drawer>
    </>
  );
}

function Footer({ shell, brand: pubBrand }) {
  const h = W.data.help, pub = shell === "public", brand = pub ? pubBrand : W.look();
  return (
    <footer className="wop-ftr">
      <div className="wop-ftr-in">
        <div>
          <p className="wop-ftr-h">Need Help?</p>
          <p className="wop-ftr-p">Call the wholesale team at <a href={"tel:" + h.phone.replace(/\D/g, "")}>{h.phone}</a>, {h.hours}.</p>
          <p className="wop-ftr-p">Email <a href={"mailto:" + h.email}>{h.email}</a> or <a href={pub ? "#/help?public=1" : "#/help"}>ask a question</a>{pub ? "." : " about an order."}</p>
        </div>
        {!pub && <div>
          <p className="wop-ftr-h">Your Account</p>
          <ul className="wop-ftr-links"><li><a href="#/orders">Orders and tracking</a></li><li><a href="#/drafts">Saved drafts</a></li><li><a href="#/account">Account details</a></li><li><a href="#/">Sign out</a></li></ul>
        </div>}
        <div className="wop-ftr-brand">
          {brand ? <BrandMark brand={brand} /> : <span className="wop-logo-both"><BrandMark brand="sm" /><BrandMark brand="db" /></span>}
          <p className="wop-ftr-p">Wholesale ordering for libraries, schools, bookstores, and wholesale partners.</p>
        </div>
      </div>
      <p className="wop-ftr-copy">© 2026 Deseret Book Company</p>
    </footer>
  );
}

/* Minimal header for the screens before sign-in. */
function PublicHeader({ brand }) {
  return (
    <header className="wop-hdr wop-hdr-public">
      <div className="wop-hdr-in">
        <a className="wop-logo" href="#/" aria-label="Wholesale welcome">
          {brand ? <BrandMark brand={brand} /> : <span className="wop-logo-both"><BrandMark brand="sm" /><BrandMark brand="db" /></span>}
          <span className="wop-logo-tag">WHOLESALE</span>
        </a>
        <div className="wop-hdr-actions"><a className="wop-hdr-link" href="#/help?public=1"><Icon name="support_agent" size={20} /><span>Help</span></a></div>
      </div>
    </header>
  );
}
window.WOPUI.PublicHeader = PublicHeader;

/* ---------- Buyer home after sign-in (DBD-52) ---------- */

function Home() {
  useWop();
  const brand = W.brand(), a = W.account(), d = W.data;
  const orders = d.orders[brand], drafts = d.drafts[brand], ann = d.announcements[brand];
  const fresh = W.products().slice().sort((x, y) => y.release.localeCompare(x.release)).slice(0, 10);
  const open = orders.filter((o) => o.status !== "delivered");
  const st = { placed: 0, processing: 1, shipped: 2, delivered: 3, backordered: 1 };
  return (
    <main className="wop-page wop-home" id="main">
      <section className="wop-home-hello">
        <div>
          <p className="wop-eyebrow">{brand === "sm" ? "WHOLESALE · SHADOW MOUNTAIN CATALOG" : "DESERET BOOK WHOLESALE"}</p>
          <h1 className="wop-h1">Welcome Back, {a.buyer.first}</h1>
          <p className="wop-intro">You’re ordering for {a.name}. Wholesale prices for your account show on every product.</p>
        </div>
        <div className="wop-home-cta">
          <Button variant="primary" size="lg" icon="menu_book" onClick={() => W.go("#/catalog")}>Browse the Catalog</Button>
          <Button variant="secondary" size="lg" icon="playlist_add" onClick={() => W.go("#/quick-order")}>Quick Order</Button>
        </div>
      </section>

      <div className="wop-home-grid">
        <section className="wop-panel wop-acct-card" aria-labelledby="acct-h">
          <h2 className="wop-h3" id="acct-h">Your Account</h2>
          <dl className="wop-dl">
            <div><dt>Account</dt><dd>{a.name}<br /><span className="wop-muted">#{a.number} · {a.type}</span></dd></div>
            <div><dt>Pricing</dt><dd>{a.tier}</dd></div>
            <div><dt>Payment</dt><dd>{W.hasTerms() ? a.terms + " terms, invoiced when your order ships" : "Card at checkout. You can apply for Net 30 terms after your first order."}</dd></div>
            <div><dt>Ships to</dt><dd>{a.shipTo.length > 1 ? a.shipTo.length + " addresses on file" : a.shipTo[0].line}</dd></div>
            <div><dt>Order minimum</dt><dd>{W.money(a.minimum)} per order</dd></div>
          </dl>
          <a className="wop-link" href="#/account">Manage Account<Icon name="arrow_forward" size={14} /></a>
        </section>

        <section className="wop-panel" aria-labelledby="orders-h">
          <div className="wop-panel-head"><h2 className="wop-h3" id="orders-h">Recent Orders</h2><a className="wop-link" href="#/orders">All Orders<Icon name="arrow_forward" size={14} /></a></div>
          <ul className="wop-olist">
            {orders.map((o) => (
              <li key={o.id}>
                <a href={"#/orders/" + o.id} className="wop-orow">
                  <span className="wop-orow-main"><strong>PO {o.po}</strong><span className="wop-muted">{W.date(o.date, true)} · {o.items} items · {o.shipTo}</span></span>
                  <Status s={o.status} />
                  <span className="wop-orow-total">{W.money(o.total)}</span>
                </a>
              </li>
            ))}
          </ul>
          {open[0] && (
            <div className="wop-track">
              <p className="wop-caption">PO {open[0].po}{open[0].tracking ? " · Tracking " + open[0].tracking : ""}</p>
              <ProgressTracker steps={["Order placed", "Processing", "Shipped", "Delivered"]} current={st[open[0].status]} label="Order progress" />
            </div>
          )}
        </section>

        <section className="wop-panel" aria-labelledby="quick-h">
          <h2 className="wop-h3" id="quick-h">Pick Up Where You Left Off</h2>
          <ul className="wop-qlist">
            {drafts.map((x) => (
              <li key={x.id}><a href={"#/drafts/" + x.id}><Icon name="edit_note" size={20} /><span><strong>{x.name}</strong><span className="wop-muted">Draft · {x.items} items · {W.money(x.total)} · saved {W.date(x.updated, true)}</span></span><Icon name="arrow_forward" size={14} /></a></li>
            ))}
            <li><a href={"#/orders/" + orders[0].id + "?reorder=1"}><Icon name="replay" size={20} /><span><strong>Reorder PO {orders[0].po}</strong><span className="wop-muted">Same titles and quantities as {W.date(orders[0].date, true)}</span></span><Icon name="arrow_forward" size={14} /></a></li>
            <li><a href="#/cart"><Icon name="shopping_cart" size={20} /><span><strong>Cart</strong><span className="wop-muted">{W.count() ? W.count() + " items · " + W.money(W.subtotal()) : "Empty"}</span></span><Icon name="arrow_forward" size={14} /></a></li>
          </ul>
        </section>
      </div>

      <section className="wop-ann" aria-labelledby="ann-h">
        <div>
          <p className="wop-eyebrow">ANNOUNCEMENT</p>
          <h2 className="wop-h2" id="ann-h">{ann.title}</h2>
          <p className="wop-body">{ann.body}</p>
        </div>
        <Button variant="dark" onClick={() => W.go("#/catalog?sort=new")}>{ann.cta}</Button>
      </section>

      <section className="wop-home-rail" aria-label="New releases">
        <SectionHeading title="New Releases" href="#/catalog?sort=new" onSeeAll={(e) => { e.preventDefault(); W.go("#/catalog?sort=new"); }} />
        <div className="wop-rail">{fresh.map((p) => <ProductTile key={p.id} p={p} />)}</div>
      </section>

      <section className="wop-help-band" aria-labelledby="help-h">
        <Icon name="support_agent" size={28} />
        <div>
          <h2 className="wop-h3" id="help-h">Questions About an Order or an Invoice?</h2>
          <p className="wop-body">Call {d.help.phone}, {d.help.hours}, or send the wholesale team a question. We reply within one business day.</p>
        </div>
        <Button variant="secondary" icon="chat_add_on" onClick={() => W.go("#/help")}>Ask a Question</Button>
      </section>
    </main>
  );
}

/* ---------- Screen map: every screen of the draft, its ticket and requirement IDs ---------- */

const MAP = [
  { group: "Before sign-in", items: [
    { href: "#/", name: "Welcome page with both entry points", ref: "DBD-49 · AM1" },
    { href: "#/sign-in/sm", name: "Sign-in, Shadow Mountain", ref: "DBD-49 · AM1" },
    { href: "#/sign-in/db", name: "Sign-in, Deseret Book (email link or code)", ref: "DBD-49 · AM1 · AM4" },
    { href: "#/request", name: "Request an account or ask a question", ref: "DBD-51 · AM2 · AD2" }
  ] },
  { group: "After sign-in", items: [
    { href: "#/home", name: "Buyer home", ref: "DBD-52 · MP4 · NF5" },
    { href: "#/home", name: "Wholesale indicator on every page", ref: "DBD-50 · AM1" },
    { href: "#/catalog", name: "Catalog, search and filters", ref: "DBD-53 · CI2 · CI3" },
    { href: "#/catalog", name: "Shadow Mountain → Deseret Book toggle", ref: "DBD-54 · AM1" },
    { href: "#/p/P6087437", name: "Product page", ref: "AM5 · CI2 · CI3" },
    { href: "#/cart", name: "Cart: PO number, notes, shipping, 10% stock limit and backorders, promo codes, minimum, drafts", ref: "OR1 · OR5 · AM7 · MP1" },
    { href: "#/quick-order", name: "Quick order by ISBN or SKU", ref: "OR2" },
    { href: "#/checkout", name: "Checkout: card, or Net 30 terms when approved", ref: "AM6 · PA1" },
    { href: "#/orders", name: "Order history, detail, tracking and reorder", ref: "OM1 · OM2 · OR2" },
    { href: "#/drafts", name: "Saved drafts", ref: "OR5" },
    { href: "#/account", name: "Account: who can sign in, addresses, pricing, terms", ref: "AM4 · AM5 · AM6" },
    { href: "#/help", name: "Ask a question (prefilled inquiry form)", ref: "PA2 · AD2 · NF5" }
  ] }
];

function ScreenMap() {
  return (
    <Page title="Screen Map" eyebrow="FIRST DRAFT · WHOLESALE ORDERS PORTAL" intro="Every screen in the draft, with the Linear ticket and requirement IDs it covers. Use the Tweaks panel to switch between Shadow Mountain and Deseret Book.">
      {MAP.map((g) => (
        <section key={g.group} className="wop-map-group">
          <h2 className="wop-h3">{g.group}</h2>
          <ul className="wop-map">
            {g.items.map((it) => {
              const key = it.href.replace(/^#\//, "").split(/[/?]/)[0];
              const built = !!(key === "" || key === "home" || window.WOP_SCREENS[key]);
              return (
                <li key={it.name}><a href={it.href}><span>{it.name}</span><span className="wop-muted">{it.ref}</span><span className={"wop-map-state" + (built ? " is-ready" : "")}>{built ? "Draft ready" : "In progress"}</span></a></li>
              );
            })}
          </ul>
        </section>
      ))}
    </Page>
  );
}

/* ---------- Router ---------- */

const PLANNED = {
  "sign-in": { title: "Sign In", ticket: "DBD-49", items: ["Branded sign-in for each entry point", "Errors for a wrong sign-in and an email with no account", "Request an account link"], shell: "public" },
  request: { title: "Request a Wholesale Account", ticket: "DBD-51", items: ["Business, billing and shipping details", "Tax exemption and reseller certificate", "Confirmation and errors"], shell: "public" },
  catalog: { title: "Catalog", ticket: "DBD-53", items: ["Wholesale prices on every product", "Search and filters", "Sale and clearance section"] },
  search: { title: "Search Results", ticket: "DBD-53", items: ["Results with wholesale prices", "Filters"] },
  p: { title: "Product", items: ["Pricing breakdown", "Availability and expected date", "Add to order"] },
  cart: { title: "Cart", items: ["PO number and notes", "Shipping options with cost", "Split shipments", "$250 minimum", "Save and print a draft"] },
  "quick-order": { title: "Quick Order", items: ["Enter ISBNs or SKUs and quantities"] },
  checkout: { title: "Checkout", items: ["Card on the payment page for a first order", "Net 30 or ACH for established accounts", "Charged when it ships"] },
  orders: { title: "Orders", items: ["Order history", "Status and tracking", "PDF download", "Reorder"] },
  drafts: { title: "Saved Drafts", items: ["Drafts saved over several sessions", "Print and share for approval"] },
  account: { title: "Account", items: ["Addresses", "Users and roles", "Payment terms and backorder preference"] },
  help: { title: "Ask a Question", items: ["Prefilled inquiry form", "Phone and email"] }
};

/* A screen that throws shows a message instead of blanking the whole prototype. */
class Boundary extends React.Component {
  constructor(p) { super(p); this.state = { err: null }; }
  static getDerivedStateFromError(err) { return { err }; }
  componentDidUpdate(prev) { if (prev.k !== this.props.k && this.state.err) this.setState({ err: null }); }
  render() {
    if (this.state.err) return <Page title="This Screen Didn’t Load"><p className="wop-body">Something went wrong while drawing this screen. <a className="wop-link" href="#/home">Go to Home</a></p></Page>;
    return this.props.children;
  }
}

function App() {
  const route = useRoute();
  const st = useWop();
  const brand = W.brand();
  useEffect(() => { window.scrollTo(0, 0); }, [route.path]);
  let shellNow = "app", pubBrandNow = null; /* filled below, read by the brand effect */
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.brand = shellNow === "public" ? (pubBrandNow || "db") : W.look();
    const hue = W.tw("smHue", "blue");
    [100, 200, 300, 400, 500, 600, 700].forEach((v) => root.style.setProperty("--sm-" + v, "var(--db-" + hue + "-" + v + ")"));
    root.dataset.indicator = W.tw("indicator", "both");
    root.style.setProperty("--sm-tint", W.tw("smTint", 45) + "%");
  });
  const name = route.name;
  let screen, shell = "app";
  if (name === "" || name === "welcome") { screen = window.WOP_SCREENS.welcome; shell = "public"; }
  else if (name === "home") screen = { render: Home };
  else if (name === "map") screen = { render: ScreenMap };
  else screen = window.WOP_SCREENS[name];
  if (screen && screen.shell) shell = typeof screen.shell === "function" ? screen.shell(route) : screen.shell;
  let body;
  if (screen) { const C = screen.render; body = <C route={route} />; }
  else if (PLANNED[name]) { body = <Planned {...PLANNED[name]} />; if (PLANNED[name].shell) shell = PLANNED[name].shell; }
  else if (name === "" || name === "welcome") body = <Planned title="Welcome" ticket="DBD-49" items={["Shadow Mountain and Deseret Book entry points"]} />;
  else body = <Page title="Page Not Found"><p className="wop-body">This page isn’t part of the draft. <a className="wop-link" href="#/home">Go to Home</a></p></Page>;
  const t = st.toastMsg;
  const wm = W.tw("welcome", "both");
  const pubBrand = route.parts[0] === "sign-in" ? route.parts[1] : (wm === "sm" || wm === "db" ? wm : wm === "tab" ? "db" : null);
  shellNow = shell; pubBrandNow = pubBrand;
  return (
    <div className={"wop-app wop-shell-" + shell + (shell === "app" && brand === "sm" ? " has-toggle" : "")}>
      {shell === "app" && <Header route={route} />}
      {shell === "public" && <PublicHeader brand={pubBrand} />}
      <Boundary k={route.path}>{body}</Boundary>
      {shell !== "bare" && <Footer shell={shell} brand={pubBrand} />}
      {t && <Toast key={t.seq} open fixed tone={t.tone || "neutral"} message={t.message} link={t.link} onDismiss={() => W.set({ toastMsg: null })} />}
    </div>
  );
}

/* Screens load after this file (they use window.WOPUI), so the app renders once every script has run. */
const start = () => ReactDOM.createRoot(document.getElementById("root")).render(<App />);
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
