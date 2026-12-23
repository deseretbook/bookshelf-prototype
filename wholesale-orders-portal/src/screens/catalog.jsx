/* Catalog, search and product page (DBD-53, DBD-54, CI2, CI3, AM5).
   Routes: #/catalog (?group= ?sort=new ?sale=1), #/search/<q>, #/p/<id>. Styles: css/screens/catalog.css (.cat-). */
(function () {
  const DS = window.DeseretBookDesignSystem_609afa || {};
  const { Button, IconButton, Icon, Select, Checkbox, Dialog, Pagination, SegmentedControl, QuantityStepper, EmptyState, Breadcrumb, Tag, SectionHeading } = DS;
  const { useState, useEffect, useMemo } = React;
  const W = window.WOP;

  /* SAMPLE: SKU-style codes for the list view and product page (real ISBNs come from the catalog feed). */
  const sku = (p) => "SKU " + p.id;
  const PAGE = 24;
  const PRICE_BANDS = [{ v: "10", label: "Under $10", max: 10 }, { v: "25", label: "Under $25", max: 25 }, { v: "50", label: "Under $50", max: 50 }];
  const SORTS = [{ value: "rel", label: "Relevance" }, { value: "new", label: "New releases" }, { value: "low", label: "Wholesale price: low to high" }, { value: "high", label: "Wholesale price: high to low" }, { value: "az", label: "Title A–Z" }];
  const pubName = (p) => p.pub === "sm" ? "Shadow Mountain" : "Deseret Book";

  /* Facet definitions: values counted from the products in scope. */
  function facetDefs(list, showPub) {
    const count = (fn) => { const m = new Map(); list.forEach((p) => [].concat(fn(p)).forEach((v) => { if (v) m.set(v, (m.get(v) || 0) + 1); })); return m; };
    const defs = [
      { key: "group", label: "Category", vals: count((p) => p.group), name: (v) => W.groupLabel[v] || v },
      { key: "fmt", label: "Format", vals: count((p) => p.fmt) },
      { key: "price", label: "Wholesale Price", vals: count((p) => PRICE_BANDS.filter((b) => W.price(p).net < b.max).map((b) => b.v)), name: (v) => PRICE_BANDS.find((b) => b.v === v).label, order: PRICE_BANDS.map((b) => b.v) },
      { key: "avail", label: "Availability", vals: count((p) => p.stock > 0 ? "in" : "out"), name: (v) => v === "in" ? "In stock" : "Backorder", order: ["in", "out"] },
      { key: "season", label: "Season", vals: count((p) => p.season || []) }
    ];
    if (showPub) defs.push({ key: "pub", label: "Publisher", vals: count((p) => p.pub), name: (v) => v === "sm" ? "Shadow Mountain" : "Deseret Book", order: ["sm", "db"] });
    return defs.filter((d) => d.vals.size > 0);
  }
  const matches = (p, sel) => Object.keys(sel).every((k) => {
    const on = sel[k]; if (!on || !on.length) return true;
    if (k === "group") return on.includes(p.group);
    if (k === "fmt") return on.includes(p.fmt);
    if (k === "price") return on.some((v) => W.price(p).net < PRICE_BANDS.find((b) => b.v === v).max);
    if (k === "avail") return on.includes(p.stock > 0 ? "in" : "out");
    if (k === "season") return (p.season || []).some((s) => on.includes(s));
    if (k === "pub") return on.includes(p.pub);
    return true;
  });
  function sortList(list, s) {
    const l = list.slice();
    if (s === "new") l.sort((a, b) => b.release.localeCompare(a.release));
    else if (s === "low") l.sort((a, b) => W.price(a).net - W.price(b).net);
    else if (s === "high") l.sort((a, b) => W.price(b).net - W.price(a).net);
    else if (s === "az") l.sort((a, b) => a.t.localeCompare(b.t));
    return l;
  }
  function search(q) {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    return (p) => {
      const hay = [p.t, p.by, p.fmt, W.groupLabel[p.group], p.id, pubName(p)].join(" ").toLowerCase();
      return words.every((w) => hay.includes(w.replace(/s$/, "")));
    };
  }

  /* One facet group: first 6 values and Show more past 8. */
  function Facet({ def, sel, onToggle }) {
    const [more, setMore] = useState(false);
    let vals = Array.from(def.vals.entries());
    if (def.order) vals.sort((a, b) => def.order.indexOf(a[0]) - def.order.indexOf(b[0]));
    else vals.sort((a, b) => String(def.name ? def.name(a[0]) : a[0]).localeCompare(String(def.name ? def.name(b[0]) : b[0])));
    const cap = vals.length > 8 && !more ? 6 : vals.length;
    return (
      <fieldset className="cat-facet">
        <legend className="cat-facet-h">{def.label}</legend>
        {vals.slice(0, cap).map(([v, n]) => (
          <Checkbox key={v} checked={(sel[def.key] || []).includes(v)} onChange={() => onToggle(def.key, v)} label={<span className="cat-facet-v">{def.name ? def.name(v) : v}<span className="cat-facet-n">{n}</span></span>} />
        ))}
        {vals.length > 8 && <button type="button" className="cat-more" onClick={() => setMore(!more)}>{more ? "Show less" : "Show more"}</button>}
      </fieldset>
    );
  }

  /* List row for bulk ordering: thumb, title, author, format, SKU, availability, prices, quantity and Add. */
  function Row({ p }) {
    const UI = window.WOPUI;
    const [qty, setQty] = useState(1);
    return (
      <li className="cat-row">
        <a className="cat-row-img" href={"#/p/" + p.id} tabIndex={-1} aria-hidden="true"><img src={p.img} alt="" loading="lazy" /></a>
        <div className="cat-row-main">
          <a className="cat-row-t" href={"#/p/" + p.id}>{p.t}</a>
          <span className="cat-row-meta">{p.by} · {p.fmt} · {sku(p)}</span>
          <span className="cat-row-tags"><UI.Avail p={p} /><UI.PubTag p={p} /></span>
        </div>
        <div className="cat-row-price"><UI.WPrice p={p} stacked /></div>
        <div className="cat-row-buy">
          <QuantityStepper size="sm" value={qty} min={1} max={999} onChange={setQty} label={"Quantity of " + p.t} />
          <Button variant="secondary" size="sm" icon="add" onClick={() => { W.add(p.id, qty); setQty(1); }}>Add</Button>
        </div>
      </li>
    );
  }

  function Results({ list, view }) {
    const UI = window.WOPUI;
    if (view === "list") return <ul className="cat-list">{list.map((p) => <Row key={p.id} p={p} />)}</ul>;
    return <div className="cat-grid">{list.map((p) => <UI.ProductTile key={p.id} p={p} />)}</div>;
  }

  /* The shared listing template: catalog, sale, new releases and search all render through it. */
  function Listing({ route, mode }) {
    const UI = window.WOPUI;
    const st = UI.useWop();
    const brand = W.brand();
    const q = mode === "search" ? (route.parts[1] || "") : "";
    const group = route.q.group, sale = route.q.sale === "1", isNew = route.q.sort === "new";
    const [sel, setSel] = useState(group ? { group: [group] } : {});
    const [sort, setSort] = useState(isNew ? "new" : "rel");
    /* Phones start in the compact list (one 192px card per row is slow for bulk ordering); the choice is remembered. */
    const [view, setView] = useState(() => { try { return localStorage.getItem("wop-cat-view") || (innerWidth < 640 ? "list" : "grid"); } catch (e) { return "grid"; } });
    const [page, setPage] = useState(1);
    const [dlg, setDlg] = useState(false);
    useEffect(() => { setSel(group ? { group: [group] } : {}); setSort(isNew ? "new" : "rel"); setPage(1); }, [route.path, group, sale, isNew, q]);
    const setV = (v) => { setView(v); try { localStorage.setItem("wop-cat-view", v); } catch (e) {} };

    const smSplit = brand === "sm" && st.includeDB;
    let scope = W.products();
    if (sale) scope = scope.filter((p) => p.clearance);
    if (q) scope = scope.filter(search(q));
    const defs = facetDefs(scope, smSplit);
    const filtered = sortList(scope.filter((p) => matches(p, sel)), sort);
    const smList = smSplit ? filtered.filter((p) => p.pub === "sm") : filtered;
    const dbList = smSplit ? filtered.filter((p) => p.pub === "db") : [];
    const total = filtered.length;
    const pages = Math.ceil(smList.length / PAGE);
    const shown = smList.slice((page - 1) * PAGE, page * PAGE);

    const toggle = (k, v) => { setPage(1); setSel((s) => { const cur = s[k] || []; return Object.assign({}, s, { [k]: cur.includes(v) ? cur.filter((x) => x !== v) : cur.concat(v) }); }); };
    const active = [];
    defs.forEach((d) => (sel[d.key] || []).forEach((v) => active.push({ k: d.key, v, label: d.name ? d.name(v) : v })));

    const title = mode === "search" ? "Results for “" + q + "”" : sale ? "Sale & Clearance" : isNew ? "New Releases" : group ? (W.groupLabel[group] || "Catalog") : "Catalog";
    const intro = mode === "search" ? null
      : sale ? "Clearance titles at deeper discounts, while supplies last."
      : brand === "sm" ? "Shadow Mountain titles at your wholesale price. Prices shown are for " + W.account().name + "."
      : "The full Deseret Book and Shadow Mountain wholesale collection at your account’s prices.";
    const crumbs = [{ label: "Home", href: "#/home" }].concat(mode === "search" ? [{ label: "Search" }] : group || sale || isNew ? [{ label: "Catalog", href: "#/catalog" }, { label: title }] : [{ label: "Catalog" }]);
    const countTxt = total === 1 ? "1 title" : total + " titles";
    const sortSel = <Select label="Sort by" value={sort} onChange={(e) => { setSort(e.target.value); setPage(1); }} options={SORTS} />;
    const facets = defs.map((d) => <Facet key={d.key} def={d} sel={sel} onToggle={toggle} />);

    return (
      <main className="wop-page cat-page" id="main">
        <Breadcrumb items={crumbs} />
        <div className="cat-head">
          <h1 className="wop-h1">{title}</h1>
          {intro && <p className="wop-intro">{intro}</p>}
        </div>

        {!q && !sale && (
          <div className="cat-groups" role="list" aria-label="Categories">
            {Object.keys(W.groupLabel).filter((g) => W.products().some((p) => p.group === g)).map((g) => (
              <a key={g} role="listitem" href={"#/catalog?group=" + g} className={"cat-chip" + (group === g ? " is-on" : "")} aria-current={group === g ? "page" : undefined}><Tag selected={group === g}>{W.groupLabel[g]}</Tag></a>
            ))}
            <a role="listitem" href="#/catalog?sale=1" className="cat-chip"><Tag><Icon name="sell" size={16} />Sale & Clearance</Tag></a>
          </div>
        )}

        {brand === "sm" && !st.includeDB && (
          <div className="cat-dbprompt" role="note">
            <Icon name="library_books" size={20} />
            <p>You’re seeing Shadow Mountain titles. Deseret Book products, including gospel titles, can be added to your catalog.</p>
            <Button variant="secondary" size="sm" onClick={() => W.set({ includeDB: true })}>Show Deseret Book Products</Button>
          </div>
        )}

        <div className="cat-body">
          <aside className="cat-rail" aria-label="Filters">
            <div className="cat-rail-head"><h2 className="cat-rail-h">Filter</h2><span className="cat-count" role="status">{countTxt}</span></div>
            {sortSel}
            {facets}
          </aside>

          <div className="cat-main">
            <div className="cat-toolbar">
              <Button className="cat-only-sm" variant="secondary" size="md" icon="tune" onClick={() => setDlg(true)}>Filter{active.length ? " (" + active.length + ")" : ""}</Button>
              <span className="cat-count cat-only-sm" role="status">{countTxt}</span>
              <div className="cat-only-sm cat-sort-sm"><Select aria-label="Sort by" value={sort} onChange={(e) => { setSort(e.target.value); setPage(1); }} options={SORTS} /></div>
              <SegmentedControl className="cat-view" size="sm" value={view} onChange={setV} options={[{ value: "grid", icon: "grid_view", ariaLabel: "Grid view" }, { value: "list", icon: "view_list", ariaLabel: "List view" }]} />
            </div>

            {active.length > 0 && (
              <div className="cat-active">
                {active.map((a) => <Tag key={a.k + a.v} removable onRemove={() => toggle(a.k, a.v)}>{a.label}</Tag>)}
                <button type="button" className="cat-more" onClick={() => setSel({})}>Clear all</button>
              </div>
            )}

            {total === 0 ? (
              <EmptyState align="start" title={q ? "No Titles Match “" + q + "”" : "No Titles Match These Filters"}>
                {q ? <>Check the spelling, search by author or SKU, or <a href="#/catalog">browse the whole catalog</a>.{brand === "sm" && !st.includeDB ? <> You can also <button type="button" className="cat-inline" onClick={() => W.set({ includeDB: true })}>include Deseret Book products</button>.</> : null}</> : <>Remove a filter to see more titles.</>}
              </EmptyState>
            ) : (
              <>
                {smSplit && smList.length > 0 && <h2 className="cat-sec-h">Shadow Mountain <span className="cat-count">{smList.length === 1 ? "1 title" : smList.length + " titles"}</span></h2>}
                {smList.length > 0 && <Results list={shown} view={view} />}
                {pages > 1 && <Pagination page={page} pageCount={pages} total={smList.length} pageSize={PAGE} label="Catalog pages" onChange={(n) => { setPage(n); window.scrollTo(0, 0); }} />}
                {smSplit && dbList.length > 0 && (
                  <section className="cat-dbsec" aria-labelledby="cat-db-h">
                    <div className="cat-dbsec-head">
                      <div>
                        <h2 className="cat-sec-h" id="cat-db-h">From Deseret Book <span className="cat-count">{dbList.length === 1 ? "1 title" : dbList.length + " titles"}</span></h2>
                        <p className="wop-caption">Deseret Book products, including gospel titles, at your wholesale price. They ship with your Shadow Mountain order.</p>
                      </div>
                      <Button variant="ghost" size="sm" onClick={() => W.set({ includeDB: false })}>Hide Deseret Book Products</Button>
                    </div>
                    <Results list={dbList} view={view} />
                  </section>
                )}
              </>
            )}
          </div>
        </div>

        <Dialog open={dlg} onClose={() => setDlg(false)} title="Filter" size="md"
          footer={<><Button variant="ghost" onClick={() => setSel({})}>Clear All</Button><Button variant="primary" onClick={() => setDlg(false)}>{"Show " + countTxt}</Button></>}>
          <div className="cat-dlg">{facets}</div>
        </Dialog>
      </main>
    );
  }

  /* Product page */
  function Product({ route }) {
    const UI = window.WOPUI;
    const st = UI.useWop();
    const p = W.product(route.parts[1]);
    const [qty, setQty] = useState(1);
    useEffect(() => setQty(1), [route.parts[1]]);
    if (!p) return <UI.Page title="Title Not Found"><p className="wop-body">This title isn’t in the wholesale catalog. <a href="#/catalog">Browse the catalog</a></p></UI.Page>;
    const a = W.account(), pr = W.price(p), av = W.availability(p), brand = W.brand();
    const hidden = brand === "sm" && p.pub === "db" && !st.includeDB;
    const more = W.products().filter((x) => x.id !== p.id && (x.by === p.by || x.group === p.group)).sort((x, y) => (y.by === p.by) - (x.by === p.by)).slice(0, 8);
    const tierPct = Math.round(W.discountFor(Object.assign({}, p, { clearance: 0 }), a) * 100);
    const crumbs = [{ label: "Home", href: "#/home" }, { label: "Catalog", href: "#/catalog" }, { label: W.groupLabel[p.group], href: "#/catalog?group=" + p.group }, { label: p.t }];
    const details = [["Author", p.by], ["Format", p.fmt], ["Publisher", pubName(p)], ["Published", W.date(p.release)], ["SKU", p.id], ["Category", W.groupLabel[p.group]]].concat(p.season ? [["Season", p.season.join(", ")]] : []);
    return (
      <main className="wop-page cat-pdp" id="main">
        <Breadcrumb items={crumbs} />
        {hidden && (
          <div className="cat-dbprompt cat-pdp-note" role="note">
            <Icon name="info" size={20} />
            <p>This title is in the Deseret Book catalog, which is turned off for your account. Turn on Deseret Book products to order it with your Shadow Mountain titles.</p>
            <Button variant="secondary" size="sm" onClick={() => W.set({ includeDB: true })}>Show Deseret Book Products</Button>
          </div>
        )}
        <div className="cat-pdp-grid">
          <div className="cat-pdp-img"><img src={p.img} alt={"Cover of " + p.t} /></div>
          <div className="cat-pdp-info">
            <p className="wop-eyebrow">{pubName(p).toUpperCase()}{p.clearance ? " · CLEARANCE" : ""}</p>
            <h1 className="cat-pdp-t">{p.t}</h1>
            <p className="cat-pdp-by">{p.by}</p>
            <p className="wop-muted">{p.fmt} · {sku(p)} · Published {W.date(p.release, true)}</p>

            <section className="cat-price" aria-labelledby="cat-price-h">
              <h2 className="sr" id="cat-price-h">Your price</h2>
              <UI.WPrice p={p} size="lg" />
              <dl className="cat-price-dl">
                <div><dt>List price</dt><dd>{W.money(pr.list)}</dd></div>
                <div><dt>Your discount</dt><dd>{pr.clearance ? pr.pct + "% (clearance)" : pr.pct + "% · your " + a.tier.replace(/\s*\d+%$/, "") + " pricing"}</dd></div>
                {pr.clearance && <div><dt>Account discount</dt><dd>{tierPct}% · {a.tier}</dd></div>}
                <div><dt>Wholesale price</dt><dd><strong>{W.money(pr.net)}</strong> per copy</dd></div>
              </dl>
              <p className="wop-caption">Wholesale orders are tax-exempt. You’re billed when your order ships.</p>
            </section>

            <div className="cat-avail">
              <UI.Avail p={p} />
              {av.key === "out" && <p className="wop-caption">Your account accepts backorders ({a.backorder.replace(/^Accept backorders, /, "")}). Backorders older than 90 days are canceled.</p>}
              {av.key === "low" && <p className="wop-caption">Larger quantities may ship as a backorder.</p>}
            </div>

            <div className="cat-buy">
              <QuantityStepper size="lg" value={qty} min={1} max={999} onChange={setQty} label="Quantity" />
              <Button variant="primary" size="lg" icon="add" disabled={hidden} onClick={() => W.add(p.id, qty)}>{av.key === "out" ? "Add as Backorder" : "Add to Order"}</Button>
            </div>
            <p className="wop-caption cat-buy-sum">{qty} × {W.money(pr.net)} = <strong>{W.money(pr.net * qty)}</strong></p>
            {W.maxShip(p) > 0 && qty > W.maxShip(p) && <p className="cat-maxship" role="status"><Icon name="info" size={16} /><span>We can ship up to {W.maxShip(p)} copies now; the rest can be backordered.</span></p>}

            <h2 className="wop-h3 cat-pdp-sh">About This Title</h2>
            <p className="wop-body">Description from the catalog feed shows here (back-of-book summary). Some titles may not have this metadata yet.</p>
            <h2 className="wop-h3 cat-pdp-sh">Details</h2>
            <dl className="cat-details">{details.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          </div>
        </div>
        {more.length > 0 && (
          <section className="cat-more-sec" aria-label="More titles">
            <SectionHeading title={more[0].by === p.by && p.by !== "Deseret Book" && p.by !== "Various" ? "More by " + p.by : "More Like This"} />
            <div className="wop-rail">{more.map((x) => <UI.ProductTile key={x.id} p={x} />)}</div>
          </section>
        )}
      </main>
    );
  }

  window.WOP_SCREENS.catalog = { render: (props) => <Listing {...props} mode="catalog" />, shell: "app" };
  window.WOP_SCREENS.search = { render: (props) => <Listing {...props} mode="search" />, shell: "app" };
  window.WOP_SCREENS.p = { render: Product, shell: "app" };
})();
