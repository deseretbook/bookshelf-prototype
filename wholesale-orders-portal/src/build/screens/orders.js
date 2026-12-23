/* BUILT from src/screens/orders.jsx by tools/build.js. Edit the source, then rebuild. */
(function () {
/* Orders, order detail, print view and saved drafts (OM1, OM2, OR2, OR5).
   Routes: #/orders · #/orders/<id> (?reorder=1 opens the reorder dialog, ?print=1 the print view) · #/drafts · #/drafts/<id> (?print=1).
   The sample orders and drafts in src/data.js have no line items, so this file builds them: deterministic per order id,
   with exactly the order's item count and lines whose wholesale subtotal plus shipping equals the order's total, so the
   numbers here match the buyer home. Orders and drafts saved in this session (W.get().placed, W.get().savedDrafts) are
   merged in for the current brand. The published artifact can't open the print dialog or start a download, so PRINT and
   DOWNLOAD PDF open a print view: a clean sheet with a note to use the browser's print command. */
(function () {
  const DS = window.DeseretBookDesignSystem_609afa || {};
  const {
    Button,
    IconButton,
    Icon,
    Dialog,
    SearchFilterBar,
    Pagination,
    EmptyState,
    ProgressTracker,
    QuantityStepper,
    Breadcrumb
  } = DS;
  const {
    useState,
    useMemo,
    useEffect
  } = React;
  const W = () => window.WOP;
  const UI = () => window.WOPUI;

  /* ---------- Sample line items ---------- */
  const hash = s => {
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  };
  const rng = seed => () => {
    seed |= 0;
    seed = seed + 0x6D2B79F5 | 0;
    let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
  const cache = {};

  /* Lines for `items` copies whose wholesale subtotal lands in [target - maxShip, target - minShip]; shipping takes the rest. */
  function sampleLines(key, brand, items, target, minShip, maxShip, force) {
    const ck = key + "|" + brand;
    if (cache[ck]) return cache[ck];
    const w = W(),
      acct = w.data.accounts[brand];
    const pool = w.data.products.filter(p => (brand === "db" || p.pub === "sm") && p.list < 100);
    const net = p => w.price(p, acct).net;
    const r = rng(hash(key));
    let best = null;
    for (let trial = 0; trial < (maxShip < 1 ? 40000 : 4000); trial++) {
      const k = Math.min(items, 4 + Math.floor(r() * 5));
      const picks = (force || []).map(id => pool.find(p => p.id === id)).filter(Boolean);
      while (picks.length < k) {
        const p = pool[Math.floor(r() * pool.length)];
        if (picks.indexOf(p) < 0) picks.push(p);
      }
      const qty = picks.map(() => 1);
      for (let i = picks.length; i < items; i++) qty[Math.floor(r() * picks.length)]++;
      const sub = picks.reduce((s, p, i) => s + net(p) * qty[i], 0);
      const ship = target - sub;
      const score = ship >= minShip && ship <= maxShip ? 0 : Math.min(Math.abs(ship - minShip), Math.abs(ship - maxShip));
      if (!best || score < best.score) best = {
        score,
        picks,
        qty
      };
      if (score === 0) break;
    }
    const lines = best.picks.map((p, i) => ({
      id: p.id,
      qty: best.qty[i]
    })).sort((a, b) => b.qty - a.qty);
    cache[ck] = lines;
    return lines;
  }

  /* Older delivered orders, so the history has enough rows to page through. */
  function olderOrders(brand) {
    const w = W(),
      acct = w.data.accounts[brand],
      r = rng(hash("older-" + brand));
    const out = [];
    let d = new Date("2026-10-20T12:00:00");
    for (let i = 0; i < 9; i++) {
      d = new Date(d.getTime() - (12 + Math.floor(r() * 16)) * 86400000);
      const items = 14 + Math.floor(r() * (brand === "db" ? 70 : 36));
      const total = Math.round((items * (brand === "db" ? 13.4 : 12.6) + 12 + r() * 20) * 100) / 100;
      out.push({
        id: "W-" + (100390 - i * 23 - (brand === "db" ? 7 : 0)),
        po: brand === "db" ? "CRB-" + (1120 - i * 31) : "JRLD-2026-" + String(96 - i * 9).padStart(3, "0"),
        date: d.toISOString().slice(0, 10),
        status: "delivered",
        total,
        items,
        shipTo: acct.shipTo[Math.floor(r() * acct.shipTo.length)].label,
        older: true
      });
    }
    return out;
  }
  const STEP = {
    placed: 0,
    processing: 1,
    backordered: 1,
    shipped: 2,
    delivered: 3
  };
  /* Every status has its own icon, so the pill never relies on color alone. */
  const ST_ICON = /*icons*/{
    placed: "receipt_long",
    processing: "autorenew",
    backordered: "schedule",
    shipped: "local_shipping",
    delivered: "check_circle"
  };
  const Status = ({
    s
  }) => /*#__PURE__*/React.createElement("span", {
    className: "wop-status oh-st wop-status-" + s
  }, /*#__PURE__*/React.createElement(Icon, {
    name: ST_ICON[s] || "receipt_long",
    size: 14,
    "aria-hidden": "true"
  }), W().statusLabel[s]);

  /* Every order for the current brand, newest first, each with its lines and money worked out. */
  function allOrders() {
    const w = W(),
      brand = w.brand(),
      acct = w.account();
    const placed = (w.get().placed || []).filter(o => (o.brand || brand) === brand);
    const sample = (w.data.orders[brand] || []).concat(olderOrders(brand));
    const withLines = (o, isPlaced) => {
      let lines = o.lines;
      if (!lines || !lines.length) {
        const force = o.status === "backordered" ? w.data.products.filter(p => p.stock === 0 && (brand === "db" || p.pub === "sm")).slice(0, 2).map(p => p.id) : null;
        lines = sampleLines(o.id, brand, Math.max(1, o.items | 0 || 12), +o.total || 300, 9, 38, force);
      }
      const prods = lines.map(l => ({
        l,
        p: w.product(l.id)
      })).filter(x => x.p);
      const sub = prods.reduce((s, x) => s + w.price(x.p, acct).net * x.l.qty, 0);
      const list = prods.reduce((s, x) => s + x.p.list * x.l.qty, 0);
      const items = prods.reduce((n, x) => n + x.l.qty, 0);
      const total = +o.total || sub;
      const ship = isPlaced ? o.shippingCost != null ? +o.shippingCost : Math.max(0, total - sub) : Math.max(0, Math.round((total - sub) * 100) / 100);
      return Object.assign({}, o, {
        lines,
        prods,
        sub,
        list,
        items,
        ship,
        total: isPlaced && !o.total ? sub + ship : total,
        status: o.status || "placed",
        placedHere: !!isPlaced
      });
    };
    return placed.map(o => withLines(o, true)).concat(sample.map(o => withLines(o, false))).sort((a, b) => (b.date || "").localeCompare(a.date || ""));
  }

  /* Payment line for an order. Placed orders carry payment { method: "card" | "terms", label }; older shapes used
     "net30"/"ach" or a plain string. Sample orders follow the Tweaks "Payment" setting. */
  const payLabel = (o, acct) => {
    const w = W(),
      pm = o.payment;
    const m = pm && typeof pm === "object" ? pm.method : typeof pm === "string" ? /card/i.test(pm) ? "card" : "terms" : w.hasTerms() ? "terms" : "card";
    return m === "card" ? "Card, charged when the order ships" : (acct.terms || "Net 30") + " invoice, emailed when the order ships";
  };
  const addrFor = (acct, label) => acct.shipTo.find(a => a.label === label || a.id === label) || acct.shipTo[0];
  const trackingFor = o => o.tracking || "1Z 999 AA1 " + String(hash(o.id) % 100).padStart(2, "0") + " " + String(hash(o.id + "t") % 10000).padStart(4, "0") + " " + String(hash(o.id + "u") % 10000).padStart(4, "0");
  const trackUrl = t => "https://www.ups.com/track?tracknum=" + t.replace(/\s/g, "");
  const etaFor = (p, o) => p.eta || new Date(new Date(o.date + "T12:00:00").getTime() + 40 * 86400000).toISOString().slice(0, 10);

  /* Merge lines into the cart (adds quantities to lines already there). */
  function mergeIntoCart(lines, replace) {
    const w = W(),
      acct = w.account();
    const cart = replace ? [] : w.lines().map(l => Object.assign({}, l));
    lines.forEach(l => {
      const i = cart.findIndex(c => c.id === l.id);
      if (i > -1) cart[i].qty += l.qty;else cart.push({
        id: l.id,
        qty: l.qty,
        shipTo: l.shipTo || acct.shipTo[0].id
      });
    });
    w.setLines(cart);
  }

  /* ---------- Orders list ---------- */
  const PAGE = 10;
  function OrdersList() {
    const w = W(),
      ui = UI();
    ui.useWop();
    const orders = allOrders();
    const [q, setQ] = useState("");
    const [f, setF] = useState("all");
    const [page, setPage] = useState(1);
    const statuses = ["placed", "processing", "backordered", "shipped", "delivered"];
    const filters = [{
      value: "all",
      label: "All orders",
      count: orders.length
    }].concat(statuses.filter(s => orders.some(o => o.status === s)).map(s => ({
      value: s,
      label: w.statusLabel[s],
      count: orders.filter(o => o.status === s).length
    })));
    const ql = q.trim().toLowerCase();
    const shown = orders.filter(o => (f === "all" || o.status === f) && (!ql || [o.id, o.po, o.shipTo].concat(o.prods.map(x => x.p.t)).join(" ").toLowerCase().indexOf(ql) > -1));
    useEffect(() => setPage(1), [q, f]);
    const rows = shown.slice((page - 1) * PAGE, page * PAGE);
    return /*#__PURE__*/React.createElement(ui.Page, {
      title: "Orders",
      eyebrow: "ORDER HISTORY",
      intro: "Every order for your account, with its status and tracking. Open one to see its titles, reorder it, or save a copy as a PDF."
    }, orders.length === 0 ? /*#__PURE__*/React.createElement(EmptyState, {
      icon: "receipt_long",
      title: "No Orders Yet",
      action: /*#__PURE__*/React.createElement(Button, {
        variant: "primary",
        onClick: () => w.go("#/catalog")
      }, "Browse the Catalog")
    }, "Orders you place show here with their status and tracking.") : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(SearchFilterBar, {
      className: "oh-bar",
      searchLabel: "Search orders",
      placeholder: "Order number, PO, or title",
      query: q,
      onQueryChange: setQ,
      filterLabel: "Status",
      filters: filters,
      filterValue: f,
      onFilterChange: setF
    }), shown.length === 0 ? /*#__PURE__*/React.createElement("div", {
      className: "oh-nomatch"
    }, /*#__PURE__*/React.createElement(EmptyState, {
      align: "start",
      title: "No Matching Orders"
    }, "No orders match “", q || w.statusLabel[f], "”. Try another order number, PO, or title, or ", /*#__PURE__*/React.createElement("a", {
      href: "#/orders",
      onClick: e => {
        e.preventDefault();
        setQ("");
        setF("all");
      }
    }, "show all orders"), ".")) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("table", {
      className: "oh-table"
    }, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", null, /*#__PURE__*/React.createElement("th", {
      scope: "col"
    }, "Order"), /*#__PURE__*/React.createElement("th", {
      scope: "col"
    }, "PO number"), /*#__PURE__*/React.createElement("th", {
      scope: "col"
    }, "Placed"), /*#__PURE__*/React.createElement("th", {
      scope: "col"
    }, "Ships to"), /*#__PURE__*/React.createElement("th", {
      scope: "col",
      className: "oh-num"
    }, "Items"), /*#__PURE__*/React.createElement("th", {
      scope: "col",
      className: "oh-num"
    }, "Total"), /*#__PURE__*/React.createElement("th", {
      scope: "col"
    }, "Status"))), /*#__PURE__*/React.createElement("tbody", null, rows.map(o => /*#__PURE__*/React.createElement("tr", {
      key: o.id,
      className: "oh-row"
    }, /*#__PURE__*/React.createElement("td", {
      "data-l": "Order"
    }, /*#__PURE__*/React.createElement("a", {
      className: "oh-olink",
      href: "#/orders/" + o.id
    }, o.id)), /*#__PURE__*/React.createElement("td", {
      "data-l": "PO number"
    }, o.po || "—"), /*#__PURE__*/React.createElement("td", {
      "data-l": "Placed"
    }, w.date(o.date, true)), /*#__PURE__*/React.createElement("td", {
      "data-l": "Ships to"
    }, o.shipTo), /*#__PURE__*/React.createElement("td", {
      "data-l": "Items",
      className: "oh-num"
    }, o.items), /*#__PURE__*/React.createElement("td", {
      "data-l": "Total",
      className: "oh-num oh-strong"
    }, w.money(o.total)), /*#__PURE__*/React.createElement("td", {
      "data-l": "Status",
      className: "oh-stcell"
    }, /*#__PURE__*/React.createElement(Status, {
      s: o.status
    }), o.status === "shipped" && /*#__PURE__*/React.createElement("a", {
      className: "oh-track",
      href: trackUrl(trackingFor(o)),
      target: "_blank",
      rel: "noopener"
    }, "Track", /*#__PURE__*/React.createElement(Icon, {
      name: "open_in_new",
      size: 14
    }))))))), /*#__PURE__*/React.createElement(Pagination, {
      className: "oh-pager",
      page: page,
      pageCount: Math.ceil(shown.length / PAGE),
      onChange: p => {
        setPage(p);
        window.scrollTo(0, 0);
      },
      total: shown.length,
      pageSize: PAGE,
      label: "Order pages"
    }))));
  }

  /* ---------- Print view (order or draft) ---------- */
  function PrintSheet({
    kind,
    rec,
    back
  }) {
    const w = W(),
      acct = w.account(),
      brand = w.brand(),
      ui = UI();
    return /*#__PURE__*/React.createElement("main", {
      className: "oh-print",
      id: "main"
    }, /*#__PURE__*/React.createElement("div", {
      className: "oh-print-bar"
    }, /*#__PURE__*/React.createElement(Button, {
      variant: "secondary",
      size: "sm",
      icon: "arrow_back",
      onClick: () => w.go(back)
    }, "Back"), /*#__PURE__*/React.createElement("p", {
      className: "oh-print-note"
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "print",
      size: 18
    }), "Use your browser’s print command to print this page or save it as a PDF.")), /*#__PURE__*/React.createElement("article", {
      className: "oh-sheet",
      "aria-label": kind === "order" ? "Order summary" : "Draft order for approval"
    }, /*#__PURE__*/React.createElement("header", {
      className: "oh-sheet-head"
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(ui.BrandMark, {
      brand: brand
    }), /*#__PURE__*/React.createElement("p", {
      className: "oh-sheet-sub"
    }, "Wholesale · ", w.data.help.email, " · ", w.data.help.phone)), /*#__PURE__*/React.createElement("div", {
      className: "oh-sheet-title"
    }, /*#__PURE__*/React.createElement("h1", null, kind === "order" ? "Order Summary" : "Draft Order for Approval"), /*#__PURE__*/React.createElement("p", null, kind === "order" ? rec.id + (rec.po ? " · PO " + rec.po : "") : rec.name), /*#__PURE__*/React.createElement("p", null, kind === "order" ? "Placed " + w.date(rec.date) : "Saved " + w.date(rec.updated)))), /*#__PURE__*/React.createElement("div", {
      className: "oh-sheet-addr"
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h2", null, "ACCOUNT"), /*#__PURE__*/React.createElement("p", null, acct.name, /*#__PURE__*/React.createElement("br", null), "#", acct.number, /*#__PURE__*/React.createElement("br", null), acct.tier)), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h2", null, "SHIP TO"), /*#__PURE__*/React.createElement("p", null, kind === "order" ? /*#__PURE__*/React.createElement(React.Fragment, null, addrFor(acct, rec.shipTo).label, /*#__PURE__*/React.createElement("br", null), addrFor(acct, rec.shipTo).line) : acct.shipTo.map(a => a.label).join(", "))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h2", null, "BILL TO"), /*#__PURE__*/React.createElement("p", null, acct.billTo, /*#__PURE__*/React.createElement("br", null), kind === "order" ? payLabel(rec, acct) : W().hasTerms() ? acct.terms : "Card at checkout"))), /*#__PURE__*/React.createElement("table", {
      className: "oh-sheet-table"
    }, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", null, /*#__PURE__*/React.createElement("th", {
      scope: "col"
    }, "Title"), /*#__PURE__*/React.createElement("th", {
      scope: "col"
    }, "SKU"), /*#__PURE__*/React.createElement("th", {
      scope: "col",
      className: "oh-num"
    }, "Qty"), /*#__PURE__*/React.createElement("th", {
      scope: "col",
      className: "oh-num"
    }, "List"), /*#__PURE__*/React.createElement("th", {
      scope: "col",
      className: "oh-num"
    }, "Wholesale"), /*#__PURE__*/React.createElement("th", {
      scope: "col",
      className: "oh-num"
    }, "Line total"))), /*#__PURE__*/React.createElement("tbody", null, rec.prods.map(({
      l,
      p
    }) => {
      const pr = w.price(p, acct);
      return /*#__PURE__*/React.createElement("tr", {
        key: p.id
      }, /*#__PURE__*/React.createElement("td", null, p.t, /*#__PURE__*/React.createElement("span", {
        className: "oh-sheet-by"
      }, p.by, " · ", p.fmt)), /*#__PURE__*/React.createElement("td", null, p.id), /*#__PURE__*/React.createElement("td", {
        className: "oh-num"
      }, l.qty), /*#__PURE__*/React.createElement("td", {
        className: "oh-num"
      }, w.money(pr.list)), /*#__PURE__*/React.createElement("td", {
        className: "oh-num"
      }, w.money(pr.net), " ", /*#__PURE__*/React.createElement("span", {
        className: "oh-sheet-off"
      }, "(", pr.pct, "% off)")), /*#__PURE__*/React.createElement("td", {
        className: "oh-num"
      }, w.money(pr.net * l.qty)));
    }))), /*#__PURE__*/React.createElement("dl", {
      className: "oh-sheet-tot"
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("dt", null, "Items"), /*#__PURE__*/React.createElement("dd", null, rec.items)), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("dt", null, "List value"), /*#__PURE__*/React.createElement("dd", null, w.money(rec.list))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("dt", null, "Wholesale subtotal"), /*#__PURE__*/React.createElement("dd", null, w.money(rec.sub))), kind === "order" && /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("dt", null, "Shipping"), /*#__PURE__*/React.createElement("dd", null, w.money(rec.ship))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("dt", null, "Sales tax"), /*#__PURE__*/React.createElement("dd", null, "Exempt")), /*#__PURE__*/React.createElement("div", {
      className: "oh-sheet-grand"
    }, /*#__PURE__*/React.createElement("dt", null, kind === "order" ? "Total" : "Estimated total before shipping"), /*#__PURE__*/React.createElement("dd", null, w.money(kind === "order" ? rec.total : rec.sub)))), kind === "draft" && /*#__PURE__*/React.createElement("p", {
      className: "oh-sheet-foot"
    }, "Draft orders don’t hold inventory. Availability and shipping are confirmed when the order is placed. Approved by: ____________________ Date: __________")));
  }

  /* ---------- Order detail ---------- */
  function OrderDetail({
    route
  }) {
    const w = W(),
      ui = UI();
    ui.useWop();
    const acct = w.account();
    const id = route.parts[1];
    const o = allOrders().find(x => x.id === id);
    const [dlg, setDlg] = useState(route.q.reorder === "1");
    useEffect(() => {
      setDlg(route.q.reorder === "1");
    }, [route.path, route.q.reorder]);
    if (!o) return /*#__PURE__*/React.createElement(ui.Page, {
      title: "Order Not Found"
    }, /*#__PURE__*/React.createElement("p", {
      className: "wop-body"
    }, "We couldn’t find order ", id, " for this account. ", /*#__PURE__*/React.createElement("a", {
      href: "#/orders"
    }, "See all orders")));
    if (route.q.print === "1") return /*#__PURE__*/React.createElement(PrintSheet, {
      kind: "order",
      rec: o,
      back: "#/orders/" + o.id
    });
    const addr = addrFor(acct, o.shipTo);
    const tracking = o.status === "shipped" || o.status === "delivered" ? trackingFor(o) : null;
    const back = o.status === "backordered" ? o.prods.filter(x => x.p.stock === 0) : [];
    const payment = payLabel(o, acct);
    const doReorder = () => {
      mergeIntoCart(o.lines.map(l => ({
        id: l.id,
        qty: l.qty
      })), false);
      setDlg(false);
      w.toast({
        tone: "success",
        message: o.items + " items from " + o.id + " added to your cart",
        link: {
          label: "View cart",
          onClick: () => w.go("#/cart")
        }
      });
      w.go("#/cart");
    };
    return /*#__PURE__*/React.createElement(ui.Page, {
      crumbs: [{
        label: "Orders",
        href: "#/orders"
      }, {
        label: o.id
      }],
      eyebrow: "PO " + (o.po || "—"),
      title: "Order " + o.id,
      intro: "Placed " + w.date(o.date) + " · " + o.items + " items · " + w.money(o.total),
      actions: /*#__PURE__*/React.createElement("div", {
        className: "oh-actions"
      }, /*#__PURE__*/React.createElement(Button, {
        variant: "primary",
        icon: "replay",
        onClick: () => setDlg(true)
      }, "Reorder"), /*#__PURE__*/React.createElement(Button, {
        variant: "secondary",
        icon: "download",
        onClick: () => w.go("#/orders/" + o.id + "?print=1")
      }, "Order Summary (PDF)"), /*#__PURE__*/React.createElement(Button, {
        variant: "ghost",
        icon: "chat_add_on",
        onClick: () => w.go("#/help?order=" + o.id)
      }, "Ask About This Order"))
    }, /*#__PURE__*/React.createElement("section", {
      className: "oh-status wop-panel",
      "aria-labelledby": "oh-st"
    }, /*#__PURE__*/React.createElement("div", {
      className: "oh-status-head"
    }, /*#__PURE__*/React.createElement("h2", {
      className: "wop-h3",
      id: "oh-st"
    }, "Status"), /*#__PURE__*/React.createElement(Status, {
      s: o.status
    })), /*#__PURE__*/React.createElement(ProgressTracker, {
      steps: ["Order placed", "Processing", "Shipped", "Delivered"],
      current: STEP[o.status] || 0,
      label: "Order progress",
      className: "oh-pt"
    }), tracking && /*#__PURE__*/React.createElement("p", {
      className: "oh-trackline"
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "local_shipping",
      size: 20
    }), /*#__PURE__*/React.createElement("span", null, "UPS Ground · Tracking ", /*#__PURE__*/React.createElement("strong", null, tracking)), /*#__PURE__*/React.createElement("a", {
      href: trackUrl(tracking),
      target: "_blank",
      rel: "noopener"
    }, "Track package", /*#__PURE__*/React.createElement(Icon, {
      name: "open_in_new",
      size: 14
    }))), tracking && /*#__PURE__*/React.createElement("p", {
      className: "oh-backnote"
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "receipt_long",
      size: 20
    }), /*#__PURE__*/React.createElement("span", null, "A packing slip was emailed to ", acct.buyer.email, " when the order shipped.")), (o.status === "placed" || o.status === "processing" || o.status === "backordered") && /*#__PURE__*/React.createElement("p", {
      className: "oh-backnote"
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "mail",
      size: 20
    }), /*#__PURE__*/React.createElement("span", null, "A packing slip is emailed when the order ships, with the tracking number.")), o.status === "backordered" && /*#__PURE__*/React.createElement("p", {
      className: "oh-backnote"
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "schedule",
      size: 20
    }), /*#__PURE__*/React.createElement("span", null, back.length, " ", back.length === 1 ? "title is" : "titles are", " on backorder. The rest of the order ships when they arrive, because orders don’t ship in parts.")), (o.status === "placed" || o.status === "processing") && /*#__PURE__*/React.createElement("p", {
      className: "oh-backnote"
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "info",
      size: 20
    }), /*#__PURE__*/React.createElement("span", null, "Nothing is charged until your order ships."))), /*#__PURE__*/React.createElement("div", {
      className: "oh-grid"
    }, /*#__PURE__*/React.createElement("section", {
      className: "oh-lines",
      "aria-labelledby": "oh-li"
    }, /*#__PURE__*/React.createElement("h2", {
      className: "wop-h3",
      id: "oh-li"
    }, "Titles"), /*#__PURE__*/React.createElement("ul", {
      className: "oh-list"
    }, o.prods.map(({
      l,
      p
    }) => {
      const pr = w.price(p, acct);
      const bo = o.status === "backordered" && p.stock === 0;
      return /*#__PURE__*/React.createElement("li", {
        key: p.id,
        className: "oh-line"
      }, /*#__PURE__*/React.createElement("a", {
        className: "oh-cover",
        href: "#/p/" + p.id,
        tabIndex: -1,
        "aria-hidden": "true"
      }, /*#__PURE__*/React.createElement("img", {
        src: p.img,
        alt: ""
      })), /*#__PURE__*/React.createElement("div", {
        className: "oh-line-main"
      }, /*#__PURE__*/React.createElement("a", {
        className: "oh-line-t",
        href: "#/p/" + p.id
      }, p.t), /*#__PURE__*/React.createElement("span", {
        className: "wop-muted"
      }, p.by, " · ", p.fmt, " · SKU ", p.id), bo && /*#__PURE__*/React.createElement("span", {
        className: "oh-bo"
      }, /*#__PURE__*/React.createElement(Icon, {
        name: "schedule",
        size: 16
      }), "Backordered, expected ", w.date(etaFor(p, o), true))), /*#__PURE__*/React.createElement("div", {
        className: "oh-line-qty"
      }, /*#__PURE__*/React.createElement("span", {
        className: "oh-lbl"
      }, "Qty"), l.qty), /*#__PURE__*/React.createElement("div", {
        className: "oh-line-price"
      }, /*#__PURE__*/React.createElement("span", null, w.money(pr.net), " ", /*#__PURE__*/React.createElement("s", {
        className: "wop-muted"
      }, w.money(pr.list))), /*#__PURE__*/React.createElement("span", {
        className: "oh-off"
      }, pr.pct, "% off")), /*#__PURE__*/React.createElement("div", {
        className: "oh-line-tot"
      }, w.money(pr.net * l.qty)));
    }))), /*#__PURE__*/React.createElement("aside", {
      className: "oh-side"
    }, /*#__PURE__*/React.createElement("section", {
      className: "wop-panel oh-sum",
      "aria-labelledby": "oh-sm"
    }, /*#__PURE__*/React.createElement("h2", {
      className: "wop-h3",
      id: "oh-sm"
    }, "Summary"), /*#__PURE__*/React.createElement("dl", {
      className: "oh-tot"
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("dt", null, "List value"), /*#__PURE__*/React.createElement("dd", null, /*#__PURE__*/React.createElement("s", null, w.money(o.list)))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("dt", null, "Wholesale subtotal"), /*#__PURE__*/React.createElement("dd", null, w.money(o.sub))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("dt", null, "Shipping"), /*#__PURE__*/React.createElement("dd", null, o.ship ? w.money(o.ship) : "Free")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("dt", null, "Sales tax"), /*#__PURE__*/React.createElement("dd", null, "Exempt")), /*#__PURE__*/React.createElement("div", {
      className: "oh-grand"
    }, /*#__PURE__*/React.createElement("dt", null, "Total"), /*#__PURE__*/React.createElement("dd", null, w.money(o.total)))), /*#__PURE__*/React.createElement("p", {
      className: "wop-muted oh-saved"
    }, "You saved ", w.money(o.list - o.sub), " off list.")), /*#__PURE__*/React.createElement("section", {
      className: "wop-panel",
      "aria-labelledby": "oh-sh"
    }, /*#__PURE__*/React.createElement("h2", {
      className: "wop-h3",
      id: "oh-sh"
    }, "Shipping and Billing"), /*#__PURE__*/React.createElement("dl", {
      className: "wop-dl oh-dl"
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("dt", null, "Ships to"), /*#__PURE__*/React.createElement("dd", null, addr.label, /*#__PURE__*/React.createElement("br", null), addr.line)), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("dt", null, "Bills to"), /*#__PURE__*/React.createElement("dd", null, acct.billTo)), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("dt", null, "Payment"), /*#__PURE__*/React.createElement("dd", null, payment)), o.notes && /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("dt", null, "Notes"), /*#__PURE__*/React.createElement("dd", null, o.notes)))))), /*#__PURE__*/React.createElement(Dialog, {
      open: dlg,
      onClose: () => setDlg(false),
      title: "Reorder These Titles?",
      size: "md",
      footer: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Button, {
        variant: "secondary",
        onClick: () => setDlg(false)
      }, "Cancel"), /*#__PURE__*/React.createElement(Button, {
        variant: "primary",
        icon: "shopping_cart",
        onClick: doReorder
      }, "Add ", o.items, " Items to Cart"))
    }, /*#__PURE__*/React.createElement("p", {
      className: "wop-body"
    }, "Add the ", o.items, " items from order ", o.id, " (", o.prods.length, " titles) to your cart. Quantities add to anything already in it, and you can change them before you check out."), /*#__PURE__*/React.createElement("dl", {
      className: "oh-tot oh-tot-dlg"
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("dt", null, "Titles"), /*#__PURE__*/React.createElement("dd", null, o.prods.length)), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("dt", null, "Items"), /*#__PURE__*/React.createElement("dd", null, o.items)), /*#__PURE__*/React.createElement("div", {
      className: "oh-grand"
    }, /*#__PURE__*/React.createElement("dt", null, "Wholesale subtotal at today’s prices"), /*#__PURE__*/React.createElement("dd", null, w.money(o.sub)))), o.prods.some(x => x.p.stock === 0) && /*#__PURE__*/React.createElement("p", {
      className: "wop-muted"
    }, "Some titles are on backorder and will follow your account’s backorder rule.")));
  }

  /* ---------- Saved drafts (OR5) ---------- */
  function allDrafts() {
    const w = W(),
      brand = w.brand(),
      acct = w.account(),
      st = w.get();
    const gone = st.oh_deletedDrafts || [];
    const edits = st.oh_draftLines || {};
    const mine = (st.savedDrafts || []).filter(d => (d.brand || brand) === brand);
    const sample = (w.data.drafts[brand] || []).map(d => Object.assign({}, d, {
      lines: sampleLines(d.id, brand, d.items, d.total, -0.004, 0.004)
    }));
    return mine.concat(sample).filter(d => gone.indexOf(d.id) < 0).map(d => {
      const lines = edits[d.id] || d.lines || [];
      const prods = lines.map(l => ({
        l,
        p: w.product(l.id)
      })).filter(x => x.p && x.l.qty > 0);
      const sub = prods.reduce((s, x) => s + w.price(x.p, acct).net * x.l.qty, 0);
      return Object.assign({}, d, {
        lines,
        prods,
        sub,
        list: prods.reduce((s, x) => s + x.p.list * x.l.qty, 0),
        items: prods.reduce((n, x) => n + x.l.qty, 0),
        updated: d.updated || new Date().toISOString().slice(0, 10)
      });
    }).sort((a, b) => b.updated.localeCompare(a.updated));
  }
  function DraftsList() {
    const w = W(),
      ui = UI();
    ui.useWop();
    const drafts = allDrafts();
    const [del, setDel] = useState(null);
    const doDelete = () => {
      w.set({
        oh_deletedDrafts: (w.get().oh_deletedDrafts || []).concat(del.id)
      });
      w.toast({
        tone: "undo",
        message: "Draft “" + del.name + "” deleted"
      });
      setDel(null);
    };
    return /*#__PURE__*/React.createElement(ui.Page, {
      title: "Saved Drafts",
      eyebrow: "ORDERS IN PROGRESS",
      intro: "Build an order over several visits, print it for approval, then move it to your cart."
    }, /*#__PURE__*/React.createElement("p", {
      className: "oh-hint"
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "info",
      size: 18
    }), "Drafts don’t hold inventory. Availability is confirmed when you place the order."), drafts.length === 0 ? /*#__PURE__*/React.createElement(EmptyState, {
      icon: "edit_note",
      title: "No Saved Drafts",
      action: /*#__PURE__*/React.createElement(Button, {
        variant: "secondary",
        onClick: () => w.go("#/cart")
      }, "Go to Cart")
    }, "Save your cart as a draft to come back to it later or share it for approval.") : /*#__PURE__*/React.createElement("ul", {
      className: "oh-drafts"
    }, drafts.map(d => /*#__PURE__*/React.createElement("li", {
      key: d.id,
      className: "oh-draft wop-panel"
    }, /*#__PURE__*/React.createElement("div", {
      className: "oh-draft-main"
    }, /*#__PURE__*/React.createElement("a", {
      className: "oh-draft-name",
      href: "#/drafts/" + d.id
    }, d.name), /*#__PURE__*/React.createElement("span", {
      className: "wop-muted"
    }, d.items, " items · ", d.prods.length, " titles · saved ", w.date(d.updated, true)), /*#__PURE__*/React.createElement("div", {
      className: "oh-covers",
      "aria-hidden": "true"
    }, d.prods.slice(0, 5).map(x => /*#__PURE__*/React.createElement("img", {
      key: x.p.id,
      src: x.p.img,
      alt: ""
    })))), /*#__PURE__*/React.createElement("div", {
      className: "oh-draft-tot"
    }, /*#__PURE__*/React.createElement("span", {
      className: "wop-muted"
    }, "Wholesale subtotal"), /*#__PURE__*/React.createElement("strong", null, w.money(d.sub))), /*#__PURE__*/React.createElement("div", {
      className: "oh-draft-act"
    }, /*#__PURE__*/React.createElement(Button, {
      variant: "primary",
      size: "sm",
      onClick: () => w.go("#/drafts/" + d.id)
    }, "Open"), /*#__PURE__*/React.createElement(Button, {
      variant: "secondary",
      size: "sm",
      icon: "print",
      onClick: () => w.go("#/drafts/" + d.id + "?print=1")
    }, "Print for Approval"), /*#__PURE__*/React.createElement(IconButton, {
      icon: "delete",
      label: "Delete " + d.name,
      variant: "outline",
      size: "sm",
      onClick: () => setDel(d)
    }))))), /*#__PURE__*/React.createElement(Dialog, {
      open: !!del,
      size: "sm",
      tone: "warning",
      title: "Delete This Draft?",
      onClose: () => setDel(null),
      footer: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Button, {
        variant: "secondary",
        fullWidth: true,
        onClick: () => setDel(null)
      }, "Keep"), /*#__PURE__*/React.createElement(Button, {
        variant: "primary",
        fullWidth: true,
        onClick: doDelete
      }, "Delete"))
    }, /*#__PURE__*/React.createElement("p", {
      className: "wop-body"
    }, "“", del && del.name, "” and its ", del && del.items, " items will be removed. Your cart doesn’t change.")));
  }
  function DraftDetail({
    route
  }) {
    const w = W(),
      ui = UI();
    ui.useWop();
    const acct = w.account();
    const d = allDrafts().find(x => x.id === route.parts[1]);
    const [qty, setQty] = useState(() => d ? Object.fromEntries(d.lines.map(l => [l.id, l.qty])) : {});
    const [move, setMove] = useState(false);
    if (!d) return /*#__PURE__*/React.createElement(ui.Page, {
      title: "Draft Not Found"
    }, /*#__PURE__*/React.createElement("p", {
      className: "wop-body"
    }, "This draft was deleted or belongs to another account. ", /*#__PURE__*/React.createElement("a", {
      href: "#/drafts"
    }, "See saved drafts")));
    if (route.q.print === "1") return /*#__PURE__*/React.createElement(PrintSheet, {
      kind: "draft",
      rec: d,
      back: "#/drafts/" + d.id
    });
    const lines = d.lines.map(l => ({
      id: l.id,
      qty: qty[l.id] != null ? qty[l.id] : l.qty,
      shipTo: l.shipTo
    })).filter(l => l.qty > 0);
    const prods = lines.map(l => ({
      l,
      p: w.product(l.id)
    })).filter(x => x.p);
    const sub = prods.reduce((s, x) => s + w.price(x.p, acct).net * x.l.qty, 0);
    const items = prods.reduce((n, x) => n + x.l.qty, 0);
    const dirty = d.lines.some(l => (qty[l.id] != null ? qty[l.id] : l.qty) !== l.qty);
    const save = () => {
      const e = Object.assign({}, w.get().oh_draftLines);
      e[d.id] = lines;
      w.set({
        oh_draftLines: e
      });
      w.toast({
        tone: "success",
        message: "Draft saved"
      });
    };
    const toCart = replace => {
      mergeIntoCart(lines, replace);
      setMove(false);
      w.toast({
        tone: "success",
        message: items + " items moved to your cart",
        link: {
          label: "View cart",
          onClick: () => w.go("#/cart")
        }
      });
      w.go("#/cart");
    };
    const startMove = () => {
      if (w.lines().length) setMove(true);else toCart(true);
    };
    return /*#__PURE__*/React.createElement(ui.Page, {
      crumbs: [{
        label: "Saved Drafts",
        href: "#/drafts"
      }, {
        label: d.name
      }],
      eyebrow: "DRAFT ORDER",
      title: d.name,
      intro: items + " items · " + w.money(sub) + " wholesale · saved " + w.date(d.updated),
      actions: /*#__PURE__*/React.createElement("div", {
        className: "oh-actions"
      }, /*#__PURE__*/React.createElement(Button, {
        variant: "primary",
        icon: "shopping_cart",
        onClick: startMove,
        disabled: !items
      }, "Move to Cart"), /*#__PURE__*/React.createElement(Button, {
        variant: "secondary",
        icon: "print",
        onClick: () => w.go("#/drafts/" + d.id + "?print=1")
      }, "Print for Approval"), dirty && /*#__PURE__*/React.createElement(Button, {
        variant: "ghost",
        icon: "done",
        onClick: save
      }, "Save Changes"))
    }, /*#__PURE__*/React.createElement("p", {
      className: "oh-hint"
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "info",
      size: 18
    }), "This draft doesn’t hold inventory. Availability is confirmed when you place the order."), /*#__PURE__*/React.createElement("ul", {
      className: "oh-list oh-list-edit"
    }, d.lines.map(l => {
      const p = w.product(l.id);
      if (!p) return null;
      const pr = w.price(p, acct);
      const q = qty[l.id] != null ? qty[l.id] : l.qty;
      return /*#__PURE__*/React.createElement("li", {
        key: l.id,
        className: "oh-line" + (q === 0 ? " is-removed" : "")
      }, /*#__PURE__*/React.createElement("a", {
        className: "oh-cover",
        href: "#/p/" + p.id,
        tabIndex: -1,
        "aria-hidden": "true"
      }, /*#__PURE__*/React.createElement("img", {
        src: p.img,
        alt: ""
      })), /*#__PURE__*/React.createElement("div", {
        className: "oh-line-main"
      }, /*#__PURE__*/React.createElement("a", {
        className: "oh-line-t",
        href: "#/p/" + p.id
      }, p.t), /*#__PURE__*/React.createElement("span", {
        className: "wop-muted"
      }, p.by, " · ", p.fmt, " · SKU ", p.id), /*#__PURE__*/React.createElement(ui.Avail, {
        p: p
      })), /*#__PURE__*/React.createElement("div", {
        className: "oh-line-qty"
      }, q === 0 ? /*#__PURE__*/React.createElement(Button, {
        variant: "ghost",
        size: "sm",
        icon: "undo",
        onClick: () => setQty(Object.assign({}, qty, {
          [l.id]: l.qty
        }))
      }, "Undo") : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(QuantityStepper, {
        size: "sm",
        value: q,
        min: 1,
        max: 999,
        onChange: v => setQty(Object.assign({}, qty, {
          [l.id]: v
        })),
        label: "Quantity of " + p.t
      }), /*#__PURE__*/React.createElement(IconButton, {
        icon: "delete",
        label: "Remove " + p.t,
        variant: "ghost",
        size: "sm",
        onClick: () => setQty(Object.assign({}, qty, {
          [l.id]: 0
        }))
      }))), /*#__PURE__*/React.createElement("div", {
        className: "oh-line-price"
      }, /*#__PURE__*/React.createElement("span", null, w.money(pr.net), " ", /*#__PURE__*/React.createElement("s", {
        className: "wop-muted"
      }, w.money(pr.list))), /*#__PURE__*/React.createElement("span", {
        className: "oh-off"
      }, pr.pct, "% off")), /*#__PURE__*/React.createElement("div", {
        className: "oh-line-tot"
      }, w.money(pr.net * q)));
    })), /*#__PURE__*/React.createElement("div", {
      className: "oh-draft-foot"
    }, /*#__PURE__*/React.createElement("span", {
      className: "wop-muted"
    }, items, " items"), /*#__PURE__*/React.createElement("span", null, "Wholesale subtotal ", /*#__PURE__*/React.createElement("strong", null, w.money(sub)))), /*#__PURE__*/React.createElement(Dialog, {
      open: move,
      onClose: () => setMove(false),
      title: "Your Cart Already Has Items",
      size: "sm",
      tone: "info",
      footer: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Button, {
        variant: "secondary",
        fullWidth: true,
        onClick: () => toCart(true)
      }, "Replace Cart"), /*#__PURE__*/React.createElement(Button, {
        variant: "primary",
        fullWidth: true,
        onClick: () => toCart(false)
      }, "Add to Cart"))
    }, /*#__PURE__*/React.createElement("p", {
      className: "wop-body"
    }, "Your cart has ", w.count(), " items. Add this draft’s ", items, " items to them, or replace the cart with this draft?")));
  }
  window.WOP_SCREENS.orders = {
    render: ({
      route
    }) => route.parts[1] ? /*#__PURE__*/React.createElement(OrderDetail, {
      route: route
    }) : /*#__PURE__*/React.createElement(OrdersList, {
      route: route
    }),
    shell: r => r.q.print === "1" ? "bare" : "app"
  };
  window.WOP_SCREENS.drafts = {
    render: ({
      route
    }) => route.parts[1] ? /*#__PURE__*/React.createElement(DraftDetail, {
      key: route.parts[1],
      route: route
    }) : /*#__PURE__*/React.createElement(DraftsList, {
      route: route
    }),
    shell: r => r.q.print === "1" ? "bare" : "app"
  };
  /* Shared with other screens: the order list with line items, for the help form's order picker. */
  window.WOP_ORDERS = {
    all: allOrders,
    drafts: allDrafts
  };
})();
})();
