/* Wholesale Orders Portal core (window.WOP): state, pricing, cart, routing and formatting shared by every screen.
   Screens never keep their own copy of cart, brand or account state: they read WOP.get() (or the useWop() hook in
   src/app.jsx) and change it with WOP.set() or the cart helpers, so every screen stays in step. */
(function () {
  var D = window.WOP_DATA;
  var KEY = "wop-state:v1";
  var load = function () { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
  var saved = load();

  /* tw: the Tweaks panel values (brand, indicator style...). The panel owns them; core mirrors them here. */
  var state = Object.assign({
    tw: {},
    signedIn: false,
    includeDB: false,          /* Shadow Mountain buyers: Deseret Book products toggled on (DBD-54) */
    cart: { sm: [], db: [] },  /* lines: { id, qty, shipTo } per brand account */
    po: { sm: "", db: "" },
    notes: { sm: "", db: "" },
    shipping: { sm: "ground", db: "ground" },
    split: { sm: false, db: false },
    placed: []                 /* orders placed in this prototype session */
  }, saved, { tw: {} });

  var subs = new Set();
  var persist = function () {
    try { var s = Object.assign({}, state); delete s.tw; localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {}
  };
  var emit = function () { subs.forEach(function (fn) { try { fn(state); } catch (e) {} }); };

  var WOP = {
    data: D,
    get: function () { return state; },
    set: function (patch) { state = Object.assign({}, state, typeof patch === "function" ? patch(state) : patch); persist(); emit(); },
    subscribe: function (fn) { subs.add(fn); return function () { subs.delete(fn); }; },

    /* Tweaks */
    tw: function (k, d) { var v = state.tw[k]; return v === undefined ? d : v; },
    setTweak: function (k, v) { if (window.WOP_SET_TWEAK) window.WOP_SET_TWEAK(k, v); else { var t = Object.assign({}, state.tw); t[k] = v; WOP.set({ tw: t }); } },

    brand: function () { return state.tw.brand === "db" ? "db" : "sm"; },
    /* look(): the brand the signed-in pages wear. Shadow Mountain buyers enter through a Shadow Mountain front door,
       then get the Deseret Book experience with only the Shadow Mountain catalog (Wholesale Briefing, Dec 16). Tweaks
       "Shadow Mountain after sign-in" can keep the Shadow Mountain look instead. */
    look: function () { return WOP.brand() === "sm" && state.tw.smLook === "sm" ? "sm" : "db"; },
    /* Payment terms: by default an account pays by card; Net 30 terms only once finance approves a credit application. */
    hasTerms: function () { var v = state.tw.payment; return v === "terms" || v === "established" || v === undefined; },
    splitShip: function () { return !!state.tw.splitShip; },
    account: function () { return D.accounts[WOP.brand()]; },

    /* Pricing (AM5): list price, net wholesale price and percent off for the signed-in account. The buyer gets the
       greater of the discounts that apply; clearance prices take a further cut off list. */
    discountFor: function (p, acct) {
      acct = acct || WOP.account();
      var R = D.RULES, d = 0;
      if (p.pub === "sm") d = R.sm;
      else d = acct.tierKey === "dbKey" ? R.dbKey : R.db;
      if (p.group === "journals" && p.pub === "db") d = Math.max(d, R.dbCategory);
      if (acct.type === "Library") d = Math.max(d, R.library);
      if (p.clearance) d = Math.max(d, p.clearance);
      return d;
    },
    price: function (p, acct) {
      var pct = WOP.discountFor(p, acct);
      var net = Math.round(p.list * (1 - pct) * 100) / 100;
      return { list: p.list, net: net, pct: Math.round(pct * 100), clearance: !!p.clearance };
    },

    /* Catalog visibility: Shadow Mountain buyers see Shadow Mountain titles unless they toggle Deseret Book on;
       Deseret Book buyers see both catalogs. */
    visible: function (p) { return WOP.brand() === "db" || p.pub === "sm" || state.includeDB; },
    products: function () { return D.products.filter(WOP.visible); },
    product: function (id) { return D.products.find(function (p) { return p.id === id; }); },
    /* Until inventory allocation is solved, an order line can't take more than 10% of the copies available (OR1).
       Over that, the buyer lowers the quantity or backorders it; backorders older than 90 days are canceled, and
       wholesale orders never ship partially. */
    maxShip: function (p) { return Math.max(0, Math.floor((p.stock || 0) * 0.10)); },
    availability: function (p) {
      if (p.stock > 0) return p.stock < 25 ? { key: "low", label: "Only " + p.stock + " available" } : { key: "in", label: "In stock" };
      return { key: "out", label: "Backorder" + (p.eta ? ", expected " + WOP.date(p.eta, true) : "") };
    },

    /* Cart, per brand account */
    lines: function () { return state.cart[WOP.brand()] || []; },
    count: function () { return WOP.lines().reduce(function (n, l) { return n + l.qty; }, 0); },
    subtotal: function () { return WOP.lines().reduce(function (s, l) { var p = WOP.product(l.id); return p ? s + WOP.price(p).net * l.qty : s; }, 0); },
    listTotal: function () { return WOP.lines().reduce(function (s, l) { var p = WOP.product(l.id); return p ? s + p.list * l.qty : s; }, 0); },
    setLines: function (lines) { var b = WOP.brand(), c = Object.assign({}, state.cart); c[b] = lines; WOP.set({ cart: c }); },
    add: function (id, qty) {
      qty = qty || 1;
      var lines = WOP.lines().slice(), i = lines.findIndex(function (l) { return l.id === id; });
      if (i > -1) lines[i] = Object.assign({}, lines[i], { qty: lines[i].qty + qty }); else lines.push({ id: id, qty: qty, shipTo: WOP.account().shipTo[0].id });
      WOP.setLines(lines);
      var p = WOP.product(id);
      WOP.toast({ tone: "success", message: (qty > 1 ? qty + " copies" : "1 copy") + " added to your order", link: { label: "View cart", onClick: function () { WOP.go("#/cart"); } } });
    },
    setQty: function (id, qty) { WOP.setLines(WOP.lines().map(function (l) { return l.id === id ? Object.assign({}, l, { qty: qty }) : l; })); },
    remove: function (id) { WOP.setLines(WOP.lines().filter(function (l) { return l.id !== id; })); },
    clearCart: function () { WOP.setLines([]); },

    /* Per-brand order fields */
    field: function (name) { return (state[name] || {})[WOP.brand()]; },
    setField: function (name, v) { var o = Object.assign({}, state[name]); o[WOP.brand()] = v; var p = {}; p[name] = o; WOP.set(p); },

    /* Routing: hash routes (#/catalog, #/p/<id>...). */
    route: function () {
      var h = (location.hash || "#/").replace(/^#/, "");
      var q = {}, qi = h.indexOf("?");
      if (qi > -1) { h.slice(qi + 1).split("&").forEach(function (kv) { if (!kv) return; var a = kv.split("="); q[decodeURIComponent(a[0])] = decodeURIComponent((a[1] || "").replace(/\+/g, " ")); }); h = h.slice(0, qi); }
      var parts = h.split("/").filter(Boolean).map(decodeURIComponent);
      return { path: "/" + parts.join("/"), parts: parts, name: parts[0] || "", q: q };
    },
    go: function (hash) { if (location.hash === hash) window.dispatchEvent(new HashChangeEvent("hashchange")); else location.hash = hash; },

    /* Toast: one at a time, rendered by the shell with the DS Toast. */
    toast: function (t) { WOP.set({ toastMsg: Object.assign({ seq: Date.now() }, t) }); },

    /* Formatting, house style: "$24.99", "December 9, 2026" (short: "Dec 9, 2026"). */
    money: function (n) { return "$" + (Math.round(n * 100) / 100).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }); },
    date: function (s, short) { var d = new Date(s + "T12:00:00"); return d.toLocaleDateString("en-US", { month: short ? "short" : "long", day: "numeric", year: "numeric" }); },
    statusLabel: { placed: "Order placed", processing: "Processing", shipped: "Shipped", delivered: "Delivered", backordered: "Partly backordered" },
    groupLabel: { fiction: "Fiction", children: "Children & Youth", gospel: "Gospel Living", scripture: "Scriptures", journals: "Journals & Study", gifts: "Gifts & Home" }
  };

  /* The Tweaks panel posts its values here (index.html). */
  window.addEventListener("wop-tweaks", function (e) { WOP.set({ tw: Object.assign({}, e.detail) }); });
  if (window.WOP_TWEAKS) state.tw = Object.assign({}, window.WOP_TWEAKS);

  window.WOP = WOP;
})();
