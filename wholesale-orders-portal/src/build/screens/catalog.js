/* BUILT from src/screens/catalog.jsx by tools/build.js. Edit the source, then rebuild. */
(function () {
/* Catalog, search and product page (DBD-53, DBD-54, CI2, CI3, AM5).
   Routes: #/catalog (?group= ?sort=new ?sale=1), #/search/<q>, #/p/<id>. Styles: css/screens/catalog.css (.cat-). */
(function () {
  const DS = window.DeseretBookDesignSystem_609afa || {};
  const {
    Button,
    IconButton,
    Icon,
    Select,
    Checkbox,
    Dialog,
    Pagination,
    SegmentedControl,
    QuantityStepper,
    EmptyState,
    Breadcrumb,
    Tag,
    SectionHeading
  } = DS;
  const {
    useState,
    useEffect,
    useMemo
  } = React;
  const W = window.WOP;

  /* SAMPLE: SKU-style codes for the list view and product page (real ISBNs come from the catalog feed). */
  const sku = p => "SKU " + p.id;
  const PAGE = 24;
  const PRICE_BANDS = [{
    v: "10",
    label: "Under $10",
    max: 10
  }, {
    v: "25",
    label: "Under $25",
    max: 25
  }, {
    v: "50",
    label: "Under $50",
    max: 50
  }];
  const SORTS = [{
    value: "rel",
    label: "Relevance"
  }, {
    value: "new",
    label: "New releases"
  }, {
    value: "low",
    label: "Wholesale price: low to high"
  }, {
    value: "high",
    label: "Wholesale price: high to low"
  }, {
    value: "az",
    label: "Title A–Z"
  }];
  const pubName = p => p.pub === "sm" ? "Shadow Mountain" : "Deseret Book";

  /* Facet definitions: values counted from the products in scope. */
  function facetDefs(list, showPub) {
    const count = fn => {
      const m = new Map();
      list.forEach(p => [].concat(fn(p)).forEach(v => {
        if (v) m.set(v, (m.get(v) || 0) + 1);
      }));
      return m;
    };
    const defs = [{
      key: "group",
      label: "Category",
      vals: count(p => p.group),
      name: v => W.groupLabel[v] || v
    }, {
      key: "fmt",
      label: "Format",
      vals: count(p => p.fmt)
    }, {
      key: "price",
      label: "Wholesale Price",
      vals: count(p => PRICE_BANDS.filter(b => W.price(p).net < b.max).map(b => b.v)),
      name: v => PRICE_BANDS.find(b => b.v === v).label,
      order: PRICE_BANDS.map(b => b.v)
    }, {
      key: "avail",
      label: "Availability",
      vals: count(p => p.stock > 0 ? "in" : "out"),
      name: v => v === "in" ? "In stock" : "Backorder",
      order: ["in", "out"]
    }, {
      key: "season",
      label: "Season",
      vals: count(p => p.season || [])
    }];
    if (showPub) defs.push({
      key: "pub",
      label: "Publisher",
      vals: count(p => p.pub),
      name: v => v === "sm" ? "Shadow Mountain" : "Deseret Book",
      order: ["sm", "db"]
    });
    return defs.filter(d => d.vals.size > 0);
  }
  const matches = (p, sel) => Object.keys(sel).every(k => {
    const on = sel[k];
    if (!on || !on.length) return true;
    if (k === "group") return on.includes(p.group);
    if (k === "fmt") return on.includes(p.fmt);
    if (k === "price") return on.some(v => W.price(p).net < PRICE_BANDS.find(b => b.v === v).max);
    if (k === "avail") return on.includes(p.stock > 0 ? "in" : "out");
    if (k === "season") return (p.season || []).some(s => on.includes(s));
    if (k === "pub") return on.includes(p.pub);
    return true;
  });
  function sortList(list, s) {
    const l = list.slice();
    if (s === "new") l.sort((a, b) => b.release.localeCompare(a.release));else if (s === "low") l.sort((a, b) => W.price(a).net - W.price(b).net);else if (s === "high") l.sort((a, b) => W.price(b).net - W.price(a).net);else if (s === "az") l.sort((a, b) => a.t.localeCompare(b.t));
    return l;
  }
  function search(q) {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    return p => {
      const hay = [p.t, p.by, p.fmt, W.groupLabel[p.group], p.id, pubName(p)].join(" ").toLowerCase();
      return words.every(w => hay.includes(w.replace(/s$/, "")));
    };
  }

  /* One facet group: first 6 values and Show more past 8. */
  function Facet({
    def,
    sel,
    onToggle
  }) {
    const [more, setMore] = useState(false);
    let vals = Array.from(def.vals.entries());
    if (def.order) vals.sort((a, b) => def.order.indexOf(a[0]) - def.order.indexOf(b[0]));else vals.sort((a, b) => String(def.name ? def.name(a[0]) : a[0]).localeCompare(String(def.name ? def.name(b[0]) : b[0])));
    const cap = vals.length > 8 && !more ? 6 : vals.length;
    return /*#__PURE__*/React.createElement("fieldset", {
      className: "cat-facet"
    }, /*#__PURE__*/React.createElement("legend", {
      className: "cat-facet-h"
    }, def.label), vals.slice(0, cap).map(([v, n]) => /*#__PURE__*/React.createElement(Checkbox, {
      key: v,
      checked: (sel[def.key] || []).includes(v),
      onChange: () => onToggle(def.key, v),
      label: /*#__PURE__*/React.createElement("span", {
        className: "cat-facet-v"
      }, def.name ? def.name(v) : v, /*#__PURE__*/React.createElement("span", {
        className: "cat-facet-n"
      }, n))
    })), vals.length > 8 && /*#__PURE__*/React.createElement("button", {
      type: "button",
      className: "cat-more",
      onClick: () => setMore(!more)
    }, more ? "Show less" : "Show more"));
  }

  /* List row for bulk ordering: thumb, title, author, format, SKU, availability, prices, quantity and Add. */
  function Row({
    p
  }) {
    const UI = window.WOPUI;
    const [qty, setQty] = useState(1);
    return /*#__PURE__*/React.createElement("li", {
      className: "cat-row"
    }, /*#__PURE__*/React.createElement("a", {
      className: "cat-row-img",
      href: "#/p/" + p.id,
      tabIndex: -1,
      "aria-hidden": "true"
    }, /*#__PURE__*/React.createElement("img", {
      src: p.img,
      alt: "",
      loading: "lazy"
    })), /*#__PURE__*/React.createElement("div", {
      className: "cat-row-main"
    }, /*#__PURE__*/React.createElement("a", {
      className: "cat-row-t",
      href: "#/p/" + p.id
    }, p.t), /*#__PURE__*/React.createElement("span", {
      className: "cat-row-meta"
    }, p.by, " · ", p.fmt, " · ", sku(p)), /*#__PURE__*/React.createElement("span", {
      className: "cat-row-tags"
    }, /*#__PURE__*/React.createElement(UI.Avail, {
      p: p
    }), /*#__PURE__*/React.createElement(UI.PubTag, {
      p: p
    }))), /*#__PURE__*/React.createElement("div", {
      className: "cat-row-price"
    }, /*#__PURE__*/React.createElement(UI.WPrice, {
      p: p,
      stacked: true
    })), /*#__PURE__*/React.createElement("div", {
      className: "cat-row-buy"
    }, /*#__PURE__*/React.createElement(QuantityStepper, {
      size: "sm",
      value: qty,
      min: 1,
      max: 999,
      onChange: setQty,
      label: "Quantity of " + p.t
    }), /*#__PURE__*/React.createElement(Button, {
      variant: "secondary",
      size: "sm",
      icon: "add",
      onClick: () => {
        W.add(p.id, qty);
        setQty(1);
      }
    }, "Add")));
  }
  function Results({
    list,
    view
  }) {
    const UI = window.WOPUI;
    if (view === "list") return /*#__PURE__*/React.createElement("ul", {
      className: "cat-list"
    }, list.map(p => /*#__PURE__*/React.createElement(Row, {
      key: p.id,
      p: p
    })));
    return /*#__PURE__*/React.createElement("div", {
      className: "cat-grid"
    }, list.map(p => /*#__PURE__*/React.createElement(UI.ProductTile, {
      key: p.id,
      p: p
    })));
  }

  /* The shared listing template: catalog, sale, new releases and search all render through it. */
  function Listing({
    route,
    mode
  }) {
    const UI = window.WOPUI;
    const st = UI.useWop();
    const brand = W.brand();
    const q = mode === "search" ? route.parts[1] || "" : "";
    const group = route.q.group,
      sale = route.q.sale === "1",
      isNew = route.q.sort === "new";
    const [sel, setSel] = useState(group ? {
      group: [group]
    } : {});
    const [sort, setSort] = useState(isNew ? "new" : "rel");
    /* Phones start in the compact list (one 192px card per row is slow for bulk ordering); the choice is remembered. */
    const [view, setView] = useState(() => {
      try {
        return localStorage.getItem("wop-cat-view") || (innerWidth < 640 ? "list" : "grid");
      } catch (e) {
        return "grid";
      }
    });
    const [page, setPage] = useState(1);
    const [dlg, setDlg] = useState(false);
    useEffect(() => {
      setSel(group ? {
        group: [group]
      } : {});
      setSort(isNew ? "new" : "rel");
      setPage(1);
    }, [route.path, group, sale, isNew, q]);
    const setV = v => {
      setView(v);
      try {
        localStorage.setItem("wop-cat-view", v);
      } catch (e) {}
    };
    const smSplit = brand === "sm" && st.includeDB;
    let scope = W.products();
    if (sale) scope = scope.filter(p => p.clearance);
    if (q) scope = scope.filter(search(q));
    const defs = facetDefs(scope, smSplit);
    const filtered = sortList(scope.filter(p => matches(p, sel)), sort);
    const smList = smSplit ? filtered.filter(p => p.pub === "sm") : filtered;
    const dbList = smSplit ? filtered.filter(p => p.pub === "db") : [];
    const total = filtered.length;
    const pages = Math.ceil(smList.length / PAGE);
    const shown = smList.slice((page - 1) * PAGE, page * PAGE);
    const toggle = (k, v) => {
      setPage(1);
      setSel(s => {
        const cur = s[k] || [];
        return Object.assign({}, s, {
          [k]: cur.includes(v) ? cur.filter(x => x !== v) : cur.concat(v)
        });
      });
    };
    const active = [];
    defs.forEach(d => (sel[d.key] || []).forEach(v => active.push({
      k: d.key,
      v,
      label: d.name ? d.name(v) : v
    })));
    const title = mode === "search" ? "Results for “" + q + "”" : sale ? "Sale & Clearance" : isNew ? "New Releases" : group ? W.groupLabel[group] || "Catalog" : "Catalog";
    const intro = mode === "search" ? null : sale ? "Clearance titles at deeper discounts, while supplies last." : brand === "sm" ? "Shadow Mountain titles at your wholesale price. Prices shown are for " + W.account().name + "." : "The full Deseret Book and Shadow Mountain wholesale collection at your account’s prices.";
    const crumbs = [{
      label: "Home",
      href: "#/home"
    }].concat(mode === "search" ? [{
      label: "Search"
    }] : group || sale || isNew ? [{
      label: "Catalog",
      href: "#/catalog"
    }, {
      label: title
    }] : [{
      label: "Catalog"
    }]);
    const countTxt = total === 1 ? "1 title" : total + " titles";
    const sortSel = /*#__PURE__*/React.createElement(Select, {
      label: "Sort by",
      value: sort,
      onChange: e => {
        setSort(e.target.value);
        setPage(1);
      },
      options: SORTS
    });
    const facets = defs.map(d => /*#__PURE__*/React.createElement(Facet, {
      key: d.key,
      def: d,
      sel: sel,
      onToggle: toggle
    }));
    return /*#__PURE__*/React.createElement("main", {
      className: "wop-page cat-page",
      id: "main"
    }, /*#__PURE__*/React.createElement(Breadcrumb, {
      items: crumbs
    }), /*#__PURE__*/React.createElement("div", {
      className: "cat-head"
    }, /*#__PURE__*/React.createElement("h1", {
      className: "wop-h1"
    }, title), intro && /*#__PURE__*/React.createElement("p", {
      className: "wop-intro"
    }, intro)), !q && !sale && /*#__PURE__*/React.createElement("div", {
      className: "cat-groups",
      role: "list",
      "aria-label": "Categories"
    }, Object.keys(W.groupLabel).filter(g => W.products().some(p => p.group === g)).map(g => /*#__PURE__*/React.createElement("a", {
      key: g,
      role: "listitem",
      href: "#/catalog?group=" + g,
      className: "cat-chip" + (group === g ? " is-on" : ""),
      "aria-current": group === g ? "page" : undefined
    }, /*#__PURE__*/React.createElement(Tag, {
      selected: group === g
    }, W.groupLabel[g]))), /*#__PURE__*/React.createElement("a", {
      role: "listitem",
      href: "#/catalog?sale=1",
      className: "cat-chip"
    }, /*#__PURE__*/React.createElement(Tag, null, /*#__PURE__*/React.createElement(Icon, {
      name: "sell",
      size: 16
    }), "Sale & Clearance"))), brand === "sm" && !st.includeDB && /*#__PURE__*/React.createElement("div", {
      className: "cat-dbprompt",
      role: "note"
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "library_books",
      size: 20
    }), /*#__PURE__*/React.createElement("p", null, "You’re seeing Shadow Mountain titles. Deseret Book products, including gospel titles, can be added to your catalog."), /*#__PURE__*/React.createElement(Button, {
      variant: "secondary",
      size: "sm",
      onClick: () => W.set({
        includeDB: true
      })
    }, "Show Deseret Book Products")), /*#__PURE__*/React.createElement("div", {
      className: "cat-body"
    }, /*#__PURE__*/React.createElement("aside", {
      className: "cat-rail",
      "aria-label": "Filters"
    }, /*#__PURE__*/React.createElement("div", {
      className: "cat-rail-head"
    }, /*#__PURE__*/React.createElement("h2", {
      className: "cat-rail-h"
    }, "Filter"), /*#__PURE__*/React.createElement("span", {
      className: "cat-count",
      role: "status"
    }, countTxt)), sortSel, facets), /*#__PURE__*/React.createElement("div", {
      className: "cat-main"
    }, /*#__PURE__*/React.createElement("div", {
      className: "cat-toolbar"
    }, /*#__PURE__*/React.createElement(Button, {
      className: "cat-only-sm",
      variant: "secondary",
      size: "md",
      icon: "tune",
      onClick: () => setDlg(true)
    }, "Filter", active.length ? " (" + active.length + ")" : ""), /*#__PURE__*/React.createElement("span", {
      className: "cat-count cat-only-sm",
      role: "status"
    }, countTxt), /*#__PURE__*/React.createElement("div", {
      className: "cat-only-sm cat-sort-sm"
    }, /*#__PURE__*/React.createElement(Select, {
      "aria-label": "Sort by",
      value: sort,
      onChange: e => {
        setSort(e.target.value);
        setPage(1);
      },
      options: SORTS
    })), /*#__PURE__*/React.createElement(SegmentedControl, {
      className: "cat-view",
      size: "sm",
      value: view,
      onChange: setV,
      options: [{
        value: "grid",
        icon: "grid_view",
        ariaLabel: "Grid view"
      }, {
        value: "list",
        icon: "view_list",
        ariaLabel: "List view"
      }]
    })), active.length > 0 && /*#__PURE__*/React.createElement("div", {
      className: "cat-active"
    }, active.map(a => /*#__PURE__*/React.createElement(Tag, {
      key: a.k + a.v,
      removable: true,
      onRemove: () => toggle(a.k, a.v)
    }, a.label)), /*#__PURE__*/React.createElement("button", {
      type: "button",
      className: "cat-more",
      onClick: () => setSel({})
    }, "Clear all")), total === 0 ? /*#__PURE__*/React.createElement(EmptyState, {
      align: "start",
      title: q ? "No Titles Match “" + q + "”" : "No Titles Match These Filters"
    }, q ? /*#__PURE__*/React.createElement(React.Fragment, null, "Check the spelling, search by author or SKU, or ", /*#__PURE__*/React.createElement("a", {
      href: "#/catalog"
    }, "browse the whole catalog"), ".", brand === "sm" && !st.includeDB ? /*#__PURE__*/React.createElement(React.Fragment, null, " You can also ", /*#__PURE__*/React.createElement("button", {
      type: "button",
      className: "cat-inline",
      onClick: () => W.set({
        includeDB: true
      })
    }, "include Deseret Book products"), ".") : null) : /*#__PURE__*/React.createElement(React.Fragment, null, "Remove a filter to see more titles.")) : /*#__PURE__*/React.createElement(React.Fragment, null, smSplit && smList.length > 0 && /*#__PURE__*/React.createElement("h2", {
      className: "cat-sec-h"
    }, "Shadow Mountain ", /*#__PURE__*/React.createElement("span", {
      className: "cat-count"
    }, smList.length === 1 ? "1 title" : smList.length + " titles")), smList.length > 0 && /*#__PURE__*/React.createElement(Results, {
      list: shown,
      view: view
    }), pages > 1 && /*#__PURE__*/React.createElement(Pagination, {
      page: page,
      pageCount: pages,
      total: smList.length,
      pageSize: PAGE,
      label: "Catalog pages",
      onChange: n => {
        setPage(n);
        window.scrollTo(0, 0);
      }
    }), smSplit && dbList.length > 0 && /*#__PURE__*/React.createElement("section", {
      className: "cat-dbsec",
      "aria-labelledby": "cat-db-h"
    }, /*#__PURE__*/React.createElement("div", {
      className: "cat-dbsec-head"
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h2", {
      className: "cat-sec-h",
      id: "cat-db-h"
    }, "From Deseret Book ", /*#__PURE__*/React.createElement("span", {
      className: "cat-count"
    }, dbList.length === 1 ? "1 title" : dbList.length + " titles")), /*#__PURE__*/React.createElement("p", {
      className: "wop-caption"
    }, "Deseret Book products, including gospel titles, at your wholesale price. They ship with your Shadow Mountain order.")), /*#__PURE__*/React.createElement(Button, {
      variant: "ghost",
      size: "sm",
      onClick: () => W.set({
        includeDB: false
      })
    }, "Hide Deseret Book Products")), /*#__PURE__*/React.createElement(Results, {
      list: dbList,
      view: view
    }))))), /*#__PURE__*/React.createElement(Dialog, {
      open: dlg,
      onClose: () => setDlg(false),
      title: "Filter",
      size: "md",
      footer: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Button, {
        variant: "ghost",
        onClick: () => setSel({})
      }, "Clear All"), /*#__PURE__*/React.createElement(Button, {
        variant: "primary",
        onClick: () => setDlg(false)
      }, "Show " + countTxt))
    }, /*#__PURE__*/React.createElement("div", {
      className: "cat-dlg"
    }, facets)));
  }

  /* Product page */
  function Product({
    route
  }) {
    const UI = window.WOPUI;
    const st = UI.useWop();
    const p = W.product(route.parts[1]);
    const [qty, setQty] = useState(1);
    useEffect(() => setQty(1), [route.parts[1]]);
    if (!p) return /*#__PURE__*/React.createElement(UI.Page, {
      title: "Title Not Found"
    }, /*#__PURE__*/React.createElement("p", {
      className: "wop-body"
    }, "This title isn’t in the wholesale catalog. ", /*#__PURE__*/React.createElement("a", {
      href: "#/catalog"
    }, "Browse the catalog")));
    const a = W.account(),
      pr = W.price(p),
      av = W.availability(p),
      brand = W.brand();
    const hidden = brand === "sm" && p.pub === "db" && !st.includeDB;
    const more = W.products().filter(x => x.id !== p.id && (x.by === p.by || x.group === p.group)).sort((x, y) => (y.by === p.by) - (x.by === p.by)).slice(0, 8);
    const tierPct = Math.round(W.discountFor(Object.assign({}, p, {
      clearance: 0
    }), a) * 100);
    const crumbs = [{
      label: "Home",
      href: "#/home"
    }, {
      label: "Catalog",
      href: "#/catalog"
    }, {
      label: W.groupLabel[p.group],
      href: "#/catalog?group=" + p.group
    }, {
      label: p.t
    }];
    const details = [["Author", p.by], ["Format", p.fmt], ["Publisher", pubName(p)], ["Published", W.date(p.release)], ["SKU", p.id], ["Category", W.groupLabel[p.group]]].concat(p.season ? [["Season", p.season.join(", ")]] : []);
    return /*#__PURE__*/React.createElement("main", {
      className: "wop-page cat-pdp",
      id: "main"
    }, /*#__PURE__*/React.createElement(Breadcrumb, {
      items: crumbs
    }), hidden && /*#__PURE__*/React.createElement("div", {
      className: "cat-dbprompt cat-pdp-note",
      role: "note"
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "info",
      size: 20
    }), /*#__PURE__*/React.createElement("p", null, "This title is in the Deseret Book catalog, which is turned off for your account. Turn on Deseret Book products to order it with your Shadow Mountain titles."), /*#__PURE__*/React.createElement(Button, {
      variant: "secondary",
      size: "sm",
      onClick: () => W.set({
        includeDB: true
      })
    }, "Show Deseret Book Products")), /*#__PURE__*/React.createElement("div", {
      className: "cat-pdp-grid"
    }, /*#__PURE__*/React.createElement("div", {
      className: "cat-pdp-img"
    }, /*#__PURE__*/React.createElement("img", {
      src: p.img,
      alt: "Cover of " + p.t
    })), /*#__PURE__*/React.createElement("div", {
      className: "cat-pdp-info"
    }, /*#__PURE__*/React.createElement("p", {
      className: "wop-eyebrow"
    }, pubName(p).toUpperCase(), p.clearance ? " · CLEARANCE" : ""), /*#__PURE__*/React.createElement("h1", {
      className: "cat-pdp-t"
    }, p.t), /*#__PURE__*/React.createElement("p", {
      className: "cat-pdp-by"
    }, p.by), /*#__PURE__*/React.createElement("p", {
      className: "wop-muted"
    }, p.fmt, " · ", sku(p), " · Published ", W.date(p.release, true)), /*#__PURE__*/React.createElement("section", {
      className: "cat-price",
      "aria-labelledby": "cat-price-h"
    }, /*#__PURE__*/React.createElement("h2", {
      className: "sr",
      id: "cat-price-h"
    }, "Your price"), /*#__PURE__*/React.createElement(UI.WPrice, {
      p: p,
      size: "lg"
    }), /*#__PURE__*/React.createElement("dl", {
      className: "cat-price-dl"
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("dt", null, "List price"), /*#__PURE__*/React.createElement("dd", null, W.money(pr.list))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("dt", null, "Your discount"), /*#__PURE__*/React.createElement("dd", null, pr.clearance ? pr.pct + "% (clearance)" : pr.pct + "% · your " + a.tier.replace(/\s*\d+%$/, "") + " pricing")), pr.clearance && /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("dt", null, "Account discount"), /*#__PURE__*/React.createElement("dd", null, tierPct, "% · ", a.tier)), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("dt", null, "Wholesale price"), /*#__PURE__*/React.createElement("dd", null, /*#__PURE__*/React.createElement("strong", null, W.money(pr.net)), " per copy"))), /*#__PURE__*/React.createElement("p", {
      className: "wop-caption"
    }, "Wholesale orders are tax-exempt. You’re billed when your order ships.")), /*#__PURE__*/React.createElement("div", {
      className: "cat-avail"
    }, /*#__PURE__*/React.createElement(UI.Avail, {
      p: p
    }), av.key === "out" && /*#__PURE__*/React.createElement("p", {
      className: "wop-caption"
    }, "Your account accepts backorders (", a.backorder.replace(/^Accept backorders, /, ""), "). Backorders older than 90 days are canceled."), av.key === "low" && /*#__PURE__*/React.createElement("p", {
      className: "wop-caption"
    }, "Larger quantities may ship as a backorder.")), /*#__PURE__*/React.createElement("div", {
      className: "cat-buy"
    }, /*#__PURE__*/React.createElement(QuantityStepper, {
      size: "lg",
      value: qty,
      min: 1,
      max: 999,
      onChange: setQty,
      label: "Quantity"
    }), /*#__PURE__*/React.createElement(Button, {
      variant: "primary",
      size: "lg",
      icon: "add",
      disabled: hidden,
      onClick: () => W.add(p.id, qty)
    }, av.key === "out" ? "Add as Backorder" : "Add to Order")), /*#__PURE__*/React.createElement("p", {
      className: "wop-caption cat-buy-sum"
    }, qty, " × ", W.money(pr.net), " = ", /*#__PURE__*/React.createElement("strong", null, W.money(pr.net * qty))), W.maxShip(p) > 0 && qty > W.maxShip(p) && /*#__PURE__*/React.createElement("p", {
      className: "cat-maxship",
      role: "status"
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "info",
      size: 16
    }), /*#__PURE__*/React.createElement("span", null, "We can ship up to ", W.maxShip(p), " copies now; the rest can be backordered.")), /*#__PURE__*/React.createElement("h2", {
      className: "wop-h3 cat-pdp-sh"
    }, "About This Title"), /*#__PURE__*/React.createElement("p", {
      className: "wop-body"
    }, "Description from the catalog feed shows here (back-of-book summary). Some titles may not have this metadata yet."), /*#__PURE__*/React.createElement("h2", {
      className: "wop-h3 cat-pdp-sh"
    }, "Details"), /*#__PURE__*/React.createElement("dl", {
      className: "cat-details"
    }, details.map(([k, v]) => /*#__PURE__*/React.createElement("div", {
      key: k
    }, /*#__PURE__*/React.createElement("dt", null, k), /*#__PURE__*/React.createElement("dd", null, v)))))), more.length > 0 && /*#__PURE__*/React.createElement("section", {
      className: "cat-more-sec",
      "aria-label": "More titles"
    }, /*#__PURE__*/React.createElement(SectionHeading, {
      title: more[0].by === p.by && p.by !== "Deseret Book" && p.by !== "Various" ? "More by " + p.by : "More Like This"
    }), /*#__PURE__*/React.createElement("div", {
      className: "wop-rail"
    }, more.map(x => /*#__PURE__*/React.createElement(UI.ProductTile, {
      key: x.id,
      p: x
    })))));
  }
  window.WOP_SCREENS.catalog = {
    render: props => /*#__PURE__*/React.createElement(Listing, {
      ...props,
      mode: "catalog"
    }),
    shell: "app"
  };
  window.WOP_SCREENS.search = {
    render: props => /*#__PURE__*/React.createElement(Listing, {
      ...props,
      mode: "search"
    }),
    shell: "app"
  };
  window.WOP_SCREENS.p = {
    render: Product,
    shell: "app"
  };
})();
})();
