/* Order screens: cart (OR1, OR4, OR5, AM7), quick order (OR2), checkout (AM6, PA1) and confirmation.
   Decisions from the Wholesale Briefing (Dec 16): no bulk/CSV uploads; split shipments are optional (Tweaks); a line
   can't take more than 10% of available stock (WOP.maxShip), the rest is backordered and orders ship complete;
   accounts pay by card unless approved for Net 30 terms (WOP.hasTerms); promo codes for trade shows and authors.
   State: the cart lines and per-brand order fields live in WOP (core.js). This file adds two keys:
   - placed: orders placed in this session, one per ship-to address (shape in OrdCheckout's place())
   - savedDrafts: drafts saved from the cart (shape in OrdCart's saveDraft())
   Printing: the published artifact refuses window.print and script downloads, so "Print" opens an in-page print view
   (a DS Dialog with a clean order sheet). @media print still prints the sheet
   when the page is served normally. */

/* Shipping estimates for the prototype: a base charge plus a per-item charge for each shipment (one per address). */
const ORD_SHIP = {
  ground: { label: "Ground", days: "5–7 business days", base: 8.95, per: 0.45 },
  priority: { label: "Priority", days: "2–3 business days", base: 18.95, per: 0.95 }
};
function ordShipCost(method, items) { const m = ORD_SHIP[method] || ORD_SHIP.ground; return items ? Math.round((m.base + m.per * items) * 100) / 100 : 0; }
const ordToday = () => new Date().toISOString().slice(0, 10);
/* When a card is charged is still open (charge at order, as B2C does, or at shipment, as wholesale does today).
   Change it here and every screen follows. */
const ORD_CARD_CHARGE = "Your card is charged when your order ships.";
/* Sample promo codes. Real codes come from Shopify, can be locked to an account email, and don't stack (engineering to confirm). */
const ORD_PROMOS = { SPRING27: { pct: 0.05, label: "5% off your wholesale subtotal" }, AUTHOR40: { locked: true } };
function ordPromo() { const c = window.WOP.field("promo"); return c && ORD_PROMOS[c] && !ORD_PROMOS[c].locked ? { code: c, pct: ORD_PROMOS[c].pct } : null; }
/* 10% rule: a line over WOP.maxShip(p) needs a decision (lower the quantity or backorder the rest). */
function ordOver(x) { return x.l.qty > window.WOP.maxShip(x.p); }
function ordUndecided(x) { return ordOver(x) && !x.l.backorder; }

/* Lines grouped by ship-to address (one group when the order isn't split). */
function ordGroups() {
  const W = window.WOP, a = W.account(), split = ordSplit();
  const lines = W.lines().map((l) => ({ l, p: W.product(l.id) })).filter((x) => x.p);
  const one = a.shipTo.find((s) => s.id === W.field("shipTo")) ? W.field("shipTo") : a.shipTo[0].id;
  const ids = split ? a.shipTo.map((s) => s.id) : [one];
  return ids.map((id) => {
    const addr = a.shipTo.find((s) => s.id === id);
    const ls = split ? lines.filter((x) => (x.l.shipTo || a.shipTo[0].id) === id) : lines;
    const items = ls.reduce((n, x) => n + x.l.qty, 0);
    const sub = ls.reduce((s, x) => s + W.price(x.p).net * x.l.qty, 0);
    return { addr, lines: ls, items, sub };
  }).filter((g) => g.items > 0 || !split);
}
const ordSplit = () => window.WOP.splitShip() && window.WOP.account().shipTo.length > 1 && !!window.WOP.field("split");
function ordTotals() {
  const W = window.WOP, method = W.field("shipping") || "ground";
  const groups = ordGroups();
  const ship = groups.reduce((s, g) => s + ordShipCost(method, g.items), 0);
  const sub = W.subtotal(), list = W.listTotal(), pr = ordPromo();
  const promo = pr ? Math.round(sub * pr.pct * 100) / 100 : 0;
  const all = W.lines().map((l) => ({ l, p: W.product(l.id) })).filter((x) => x.p);
  return { groups, ship, sub, list, save: list - sub, promo, promoCode: pr && pr.code, total: sub - promo + ship, items: W.count(), method,
    undecided: all.filter(ordUndecided), backordered: all.filter((x) => ordOver(x) && x.l.backorder) };
}
const ordShipOptions = (t) => Object.keys(ORD_SHIP).map((k) => ({ value: k, label: ORD_SHIP[k].label + " · " + ORD_SHIP[k].days + " · estimate " + window.WOP.money(t.groups.reduce((s, g) => s + ordShipCost(k, g.items), 0)) }));

/* ---------- Print view: a clean order sheet for internal approval ---------- */
function OrdSheet({ title, groups, po, notes, totals }) {
  const W = window.WOP, UI = window.WOPUI, a = W.account();
  return (
    <div className="ord-sheet">
      <div className="ord-sheet-head">
        <UI.BrandMark brand={W.look()} />
        <div><strong>{title}</strong><span>{a.name} · Account #{a.number}</span><span>PO {po || "not entered"} · {W.date(ordToday())}</span></div>
      </div>
      {groups.map((g) => (
        <table key={g.addr.id} className="ord-sheet-t">
          <caption>Ship to {g.addr.label}, {g.addr.line}</caption>
          <thead><tr><th scope="col">SKU</th><th scope="col">Title</th><th scope="col">Qty</th><th scope="col">Each</th><th scope="col">Total</th></tr></thead>
          <tbody>
            {g.lines.map((x) => { const pr = W.price(x.p); return <tr key={x.p.id}><td>{x.p.id}</td><td>{x.p.t}<span>{x.p.by} · {x.p.fmt}{x.l.backorder && ordOver(x) ? " · partly backordered" : ""}</span></td><td>{x.l.qty}</td><td>{W.money(pr.net)}</td><td>{W.money(pr.net * x.l.qty)}</td></tr>; })}
          </tbody>
        </table>
      ))}
      {notes && <p className="ord-sheet-notes"><strong>Notes:</strong> {notes}</p>}
      <dl className="ord-sheet-tot">
        <div><dt>Wholesale subtotal</dt><dd>{W.money(totals.sub)}</dd></div>
        {totals.promo > 0 && <div><dt>Promo {totals.promoCode}</dt><dd>−{W.money(totals.promo)}</dd></div>}
        <div><dt>Shipping estimate</dt><dd>{W.money(totals.ship)}</dd></div>
        <div><dt>Tax</dt><dd>Tax-exempt</dd></div>
        <div><dt>Estimated total</dt><dd>{W.money(totals.total)}</dd></div>
      </dl>
      <p className="ord-sheet-sign">Approved by ______________________ Date __________</p>
    </div>
  );
}
function OrdPrintDialog({ open, onClose, children }) {
  const { Dialog, Button } = window.DeseretBookDesignSystem_609afa;
  return (
    <Dialog open={open} onClose={onClose} title="Print View" size="lg" className="ord-printdlg"
      footer={<Button variant="primary" onClick={onClose}>Done</Button>}>
      <p className="ord-print-tip">Use your browser’s print command to print this sheet or save it as a PDF.</p>
      {children}
    </Dialog>
  );
}

/* ---------- 10% inventory rule (OR1): decide on lines over what can ship now ---------- */
function OrdLimit({ x }) {
  const W = window.WOP, DS = window.DeseretBookDesignSystem_609afa, { Button, Icon } = DS;
  const { l, p } = x, n = W.maxShip(p);
  if (!ordOver(x)) return null;
  const mark = (v) => W.setLines(W.lines().map((y) => y.id === l.id ? Object.assign({}, y, { backorder: v }) : y));
  if (l.backorder) {
    return (
      <div className="ord-limit is-done" role="status">
        <Icon name="schedule" size={16} />
        <div>
          <p><strong>{n > 0 ? n + (n === 1 ? " ships" : " ship") + " with your order, " + (l.qty - n) + " backordered." : "Backordered."}</strong> Backordered copies ship when stock returns. Backorders not filled in 90 days are canceled.</p>
          <button type="button" className="ord-textlink" onClick={() => n > 0 ? (W.setQty(l.id, n), mark(false)) : mark(false)}><span className="ul-t">{n > 0 ? "Change to " + n + " instead" : "Undo"}</span></button>
        </div>
      </div>
    );
  }
  return (
    <div className="ord-limit" role="alert">
      <Icon name="error" size={16} />
      <div>
        <p>{n > 0 ? <>We can ship up to <strong>{n} {n === 1 ? "copy" : "copies"}</strong> of this title now.</> : <>This title is <strong>out of stock</strong>{p.eta ? ", expected " + W.date(p.eta, true) : ""}.</>}</p>
        <div className="ord-limit-acts">
          {n > 0 && <Button variant="secondary" size="sm" onClick={() => { W.setQty(l.id, n); mark(false); }}>Change to {n}</Button>}
          <Button variant={n > 0 ? "ghost" : "secondary"} size="sm" onClick={() => mark(true)}>{n > 0 ? "Backorder the Rest" : "Backorder"}</Button>
          {n === 0 && <Button variant="ghost" size="sm" onClick={() => W.remove(l.id)}>Remove</Button>}
        </div>
      </div>
    </div>
  );
}

/* ---------- Cart line ---------- */
function OrdLine({ x, split, editable = true }) {
  const W = window.WOP, DS = window.DeseretBookDesignSystem_609afa, UI = window.WOPUI;
  const { QuantityStepper, IconButton, Select, Badge } = DS;
  const { l, p } = x, pr = W.price(p), a = W.account();
  const av = W.availability(p);
  return (
    <li className="ord-line">
      <a className="ord-thumb" href={"#/p/" + p.id} tabIndex={-1} aria-hidden="true"><img src={p.img} alt="" /></a>
      <div className="ord-line-info">
        <a className="ord-line-title" href={"#/p/" + p.id}>{p.t}</a>
        <span className="wop-muted">{p.by} · {p.fmt} · SKU {p.id}</span>
        <UI.Avail p={p} />
        {editable && <OrdLimit x={x} />}
        {!editable && x.l.backorder && ordOver(x) && <Badge tone="yellow" className="ord-bo-tag">{W.maxShip(p) > 0 ? "Ships " + W.maxShip(p) + " now, " + (l.qty - W.maxShip(p)) + " backordered" : "Backordered"}</Badge>}
        {split && editable && (
          <div className="ord-shipto">
            <Select label="Ship to" value={l.shipTo || a.shipTo[0].id} options={a.shipTo.map((s) => ({ value: s.id, label: s.label }))}
              onChange={(e) => W.setLines(W.lines().map((y) => y.id === l.id ? Object.assign({}, y, { shipTo: e.target.value }) : y))} />
          </div>
        )}
      </div>
      <div className="ord-line-price">
        <span className="ord-unit">{W.money(pr.net)} <s className="wop-muted"><span className="sr">List price </span>{W.money(pr.list)}</s></span>
        <span className="wop-muted">{pr.pct}% off each</span>
      </div>
      <div className="ord-line-qty">
        {editable ? <QuantityStepper size="sm" value={l.qty} min={1} max={999} onChange={(v) => W.setQty(l.id, v)} label={"Quantity, " + p.t} /> : <span className="wop-muted">Qty {l.qty}</span>}
      </div>
      <div className="ord-line-total">
        <strong>{W.money(pr.net * l.qty)}</strong>
        {editable && <IconButton icon="delete" label={"Remove " + p.t} variant="outline" size="sm" onClick={() => { const keep = W.lines(); W.remove(l.id); W.toast({ tone: "undo", message: "Removed from your order", link: { label: "Undo", onClick: () => W.setLines(keep) } }); }} />}
      </div>
    </li>
  );
}

/* ---------- Summary panel ---------- */
function OrdPromoField() {
  const W = window.WOP, { Input, Button } = window.DeseretBookDesignSystem_609afa;
  const [code, setCode] = React.useState("");
  const [err, setErr] = React.useState("");
  const cur = ordPromo();
  const apply = (e) => {
    if (e) e.preventDefault();
    const c = code.trim().toUpperCase();
    if (!c) { setErr("Enter a promo code."); return; }
    const m = ORD_PROMOS[c];
    if (!m) { setErr("We don’t recognize that code."); return; }
    if (m.locked) { setErr("This code is assigned to a different account email."); return; }
    W.setField("promo", c); setCode(""); setErr("");
    W.toast({ tone: "success", message: "Promo " + c + " applied" });
  };
  if (cur) return (
    <div className="ord-promo is-on"><span><strong>Promo {cur.code}</strong><span className="wop-muted">{ORD_PROMOS[cur.code].label}</span></span>
      <button type="button" className="ord-textlink" onClick={() => W.setField("promo", "")}><span className="ul-t">Remove</span></button></div>
  );
  return (
    <form className="ord-promo" onSubmit={apply} noValidate>
      <div className="ord-promo-row">
        <Input label="Promo code" value={code} error={err || undefined} onChange={(e) => { setCode(e.target.value); setErr(""); }} autoComplete="off" />
        <Button variant="secondary" type="submit">Apply</Button>
      </div>
      <p className="ord-hint">Promo codes don’t combine with other promotions.</p>
    </form>
  );
}

function OrdSummary({ t, action, children }) {
  const W = window.WOP, a = W.account(), { Icon } = window.DeseretBookDesignSystem_609afa;
  const short = t.sub < a.minimum;
  return (
    <aside className="ord-summary wop-panel" aria-labelledby="ord-sum-h">
      <h2 className="wop-h3" id="ord-sum-h">Order Summary</h2>
      <dl className="ord-sum-dl">
        <div><dt>List price, {t.items} items</dt><dd>{W.money(t.list)}</dd></div>
        <div className="ord-save"><dt>Your wholesale savings</dt><dd>−{W.money(t.save)}</dd></div>
        <div><dt>Wholesale subtotal</dt><dd>{W.money(t.sub)}</dd></div>
        {t.promo > 0 && <div className="ord-save"><dt>Promo {t.promoCode}</dt><dd>−{W.money(t.promo)}</dd></div>}
        <div><dt>Shipping estimate, {ORD_SHIP[t.method].label.toLowerCase()}{t.groups.length > 1 ? " (" + t.groups.length + " shipments)" : ""}</dt><dd>{W.money(t.ship)}</dd></div>
        <div><dt>Tax</dt><dd>Tax-exempt</dd></div>
        <div className="ord-sum-total"><dt>Estimated total</dt><dd>{W.money(t.total)}</dd></div>
      </dl>
      {short && t.items > 0 && (
        <div className="ord-min" role="status">
          <Icon name="error" size={20} />
          <p>Add <strong>{W.money(a.minimum - t.sub)}</strong> more to reach the {W.money(a.minimum)} order minimum.</p>
        </div>
      )}
      <OrdPromoField />
      {t.backordered.length > 0 && (
        <div className="ord-min ord-complete" role="status">
          <Icon name="info" size={20} />
          <p>Wholesale orders ship complete. Everything ships together once the backordered copies are in.</p>
        </div>
      )}
      {action}
      <p className="ord-note"><Icon name="schedule" size={16} /><span>{W.hasTerms() ? "Nothing is charged today. Terms orders are invoiced when they ship; card orders are charged then." : ORD_CARD_CHARGE}</span></p>
      {children}
    </aside>
  );
}

/* ---------- Cart ---------- */
function OrdCart() {
  const W = window.WOP, UI = window.WOPUI, DS = window.DeseretBookDesignSystem_609afa;
  const { Button, Input, Radio, Switch, EmptyState, Dialog } = DS;
  UI.useWop();
  const a = W.account(), t = ordTotals(), split = ordSplit(), canSplit = W.splitShip() && a.shipTo.length > 1;
  const [draftOpen, setDraftOpen] = React.useState(false);
  const [printOpen, setPrintOpen] = React.useState(false);
  const [draftName, setDraftName] = React.useState("");
  const [draftErr, setDraftErr] = React.useState("");
  const lines = W.lines().map((l) => ({ l, p: W.product(l.id) })).filter((x) => x.p);

  const sample = () => {
    const ps = W.products().filter((p) => p.stock > 0).slice(0, 6), qty = [12, 8, 10, 6, 15, 4];
    W.setLines(ps.map((p, i) => ({ id: p.id, qty: qty[i], shipTo: a.shipTo[i % a.shipTo.length].id })));
  };
  const saveDraft = () => {
    if (!draftName.trim()) { setDraftErr("Name the draft so you can find it later."); return; }
    const st = W.get(), list = (st.savedDrafts || []).slice();
    /* savedDrafts item: { id: "D-4nn", brand: "sm"|"db", name, updated: "YYYY-MM-DD", lines: [{ id, qty, shipTo }],
       po, notes, split (bool), items (units), total (wholesale subtotal) } */
    list.unshift({ id: "D-" + (400 + list.length), brand: W.brand(), name: draftName.trim(), updated: ordToday(), lines: W.lines().map((l) => Object.assign({}, l)), po: W.field("po") || "", notes: W.field("notes") || "", split, items: t.items, total: Math.round(t.sub * 100) / 100 });
    W.set({ savedDrafts: list });
    setDraftOpen(false); setDraftName(""); setDraftErr("");
    W.toast({ tone: "success", message: "Draft saved", link: { label: "View drafts", onClick: () => W.go("#/drafts") } });
  };

  if (!lines.length) {
    return (
      <UI.Page title="Cart">
        <div className="ord-empty">
          <EmptyState icon="shopping_cart" title="Your Cart Is Empty" action={<Button variant="primary" onClick={() => W.go("#/catalog")}>Browse the Catalog</Button>}>
            Add titles from the catalog, or enter ISBNs and quantities on the quick order page.
          </EmptyState>
          <div className="ord-empty-more">
            <Button variant="secondary" icon="edit_note" onClick={() => W.go("#/quick-order")}>Quick Order</Button>
            <Button variant="ghost" onClick={sample}>Load a Sample Order</Button>
          </div>
        </div>
      </UI.Page>
    );
  }

  return (
    <UI.Page title="Cart" intro={"Ordering for " + a.name + ". Every price is your wholesale price."}
      actions={<><Button variant="ghost" icon="print" onClick={() => setPrintOpen(true)}>Print</Button><Button variant="secondary" icon="edit_note" onClick={() => setDraftOpen(true)}>Save as Draft</Button></>}>
      <div className="ord-layout">
        <div className="ord-main">
          {t.sub < a.minimum && <div className="ord-min ord-min-top" role="status"><DS.Icon name="error" size={20} /><p>Your order is under the {W.money(a.minimum)} minimum. Add <strong>{W.money(a.minimum - t.sub)}</strong> more to check out.</p></div>}
          <section className="wop-panel ord-sec" aria-labelledby="ord-items-h">
            <div className="ord-sec-head">
              <h2 className="wop-h3" id="ord-items-h">{t.items} Items</h2>
              {canSplit && <Switch checked={split} onChange={(e) => W.setField("split", e.target.checked)} label="Ship to more than one address" />}
            </div>
            {split && <p className="ord-hint ord-hint-box">Each address becomes its own order and shipment. The {W.money(a.minimum)} minimum applies to the combined order, so one branch can be under it.</p>}
            {split ? t.groups.map((g) => (
              <div key={g.addr.id} className="ord-group">
                <p className="ord-group-h"><strong>{g.addr.label}</strong><span className="wop-muted">{g.addr.line}</span><span className="ord-group-sum">{g.items} {g.items === 1 ? "item" : "items"} · {W.money(g.sub)}</span></p>
                <ul className="ord-lines">{g.lines.map((x) => <OrdLine key={x.l.id} x={x} split />)}</ul>
              </div>
            )) : <ul className="ord-lines">{lines.map((x) => <OrdLine key={x.l.id} x={x} split={false} />)}</ul>}
          </section>

          <section className="wop-panel ord-sec" aria-labelledby="ord-po-h">
            <h2 className="wop-h3" id="ord-po-h">Purchase Order</h2>
            <div className="ord-fields">
              <Input label="PO number" hint="Shown on your invoice and packing slip." value={W.field("po") || ""} onChange={(e) => W.setField("po", e.target.value)} />
              <Input label="Notes for the wholesale team" multiline rows={3} hint="Special instructions, delivery details, or the date you need the order by." value={W.field("notes") || ""} onChange={(e) => W.setField("notes", e.target.value)} />
            </div>
          </section>

          <section className="wop-panel ord-sec" aria-labelledby="ord-ship-h">
            <h2 className="wop-h3" id="ord-ship-h">Shipping</h2>
            <Radio name="ord-ship" value={t.method} onChange={(v) => W.setField("shipping", v)} options={ordShipOptions(t)} />
            <p className="ord-hint">Estimates use each title’s weight and size. The final cost is on your invoice.</p>
          </section>
        </div>
        <OrdSummary t={t} action={<Button variant="primary" size="lg" fullWidth disabled={t.sub < a.minimum} onClick={() => W.go("#/checkout")}>Checkout</Button>}>
          {t.undecided.length > 0 && <p className="ord-note ord-note-warn"><DS.Icon name="error" size={16} /><span>{t.undecided.length === 1 ? "1 title needs" : t.undecided.length + " titles need"} a decision: more copies than we can ship now.</span></p>}
          <a className="wop-link ord-cont" href="#/catalog">Continue shopping</a>
        </OrdSummary>
      </div>
      <Dialog open={draftOpen} onClose={() => setDraftOpen(false)} title="Save as Draft" size="md"
        footer={<><Button variant="secondary" onClick={() => setDraftOpen(false)}>Cancel</Button><Button variant="primary" onClick={saveDraft}>Save Draft</Button></>}>
        <p className="wop-body">A draft keeps these titles, quantities, and your PO number, so you can come back later, print it, or share it for approval. Nothing is reserved until you order.</p>
        <Input label="Draft name" placeholder="Spring branch replenishment" value={draftName} error={draftErr || undefined} onChange={(e) => { setDraftName(e.target.value); setDraftErr(""); }} />
      </Dialog>
      <OrdPrintDialog open={printOpen} onClose={() => setPrintOpen(false)}>
        <OrdSheet title="Wholesale Order for Approval" groups={t.groups} po={W.field("po")} notes={W.field("notes")} totals={t} />
      </OrdPrintDialog>
      <div className="ord-print-only"><OrdSheet title="Wholesale Order for Approval" groups={t.groups} po={W.field("po")} notes={W.field("notes")} totals={t} /></div>
    </UI.Page>
  );
}

/* ---------- Quick order (OR2): fast replenishment by ISBN, SKU or title. Bulk uploads are out of scope. ---------- */
function ordMatch(q) {
  const W = window.WOP, s = String(q || "").trim().toLowerCase().replace(/[’']/g, "'");
  if (!s) return null;
  const ps = W.products(), norm = (x) => x.toLowerCase().replace(/[’']/g, "'");
  return ps.find((p) => p.id.toLowerCase() === s) || ps.find((p) => norm(p.t).indexOf(s) > -1) || null;
}
const ORD_BLANK = () => [{ key: "", qty: 1 }, { key: "", qty: 1 }, { key: "", qty: 1 }];
function OrdQuick() {
  const W = window.WOP, UI = window.WOPUI, DS = window.DeseretBookDesignSystem_609afa;
  const { Button, Input, IconButton, Icon, QuantityStepper } = DS;
  UI.useWop();
  const [rows, setRows] = React.useState(ORD_BLANK);
  const set = (i, k, v) => setRows(rows.map((r, j) => j === i ? Object.assign({}, r, { [k]: v }) : r));
  const filled = rows.filter((r) => r.key.trim());
  const matched = filled.map((r) => ({ r, p: ordMatch(r.key) }));
  const good = matched.filter((m) => m.p);
  const total = good.reduce((s, m) => s + W.price(m.p).net * Math.max(1, +m.r.qty || 1), 0);
  const addAll = () => {
    const lines = W.lines().slice(), first = W.account().shipTo[0].id;
    good.forEach((m) => { const i = lines.findIndex((l) => l.id === m.p.id); const q = Math.max(1, +m.r.qty || 1); if (i > -1) lines[i] = Object.assign({}, lines[i], { qty: lines[i].qty + q }); else lines.push({ id: m.p.id, qty: q, shipTo: first }); });
    W.setLines(lines);
    const n = new Set(good.map((m) => m.p.id)).size;
    W.toast({ tone: "success", message: n + (n === 1 ? " title" : " titles") + " added to your order", link: { label: "View cart", onClick: () => W.go("#/cart") } });
    setRows(ORD_BLANK());
  };
  return (
    <UI.Page title="Quick Order" intro="Replenish your shelves fast. Enter ISBNs, SKUs, or titles with quantities, then add them all at once.">
      <div className="ord-layout">
        <div className="ord-main">
          <section className="wop-panel ord-sec" aria-labelledby="ord-q-h">
            <h2 className="wop-h3" id="ord-q-h">Enter Titles</h2>
            <div className="ord-qhead" aria-hidden="true"><span>ISBN, SKU, OR TITLE</span><span>QTY</span></div>
            <ol className="ord-qrows">
              {rows.map((r, i) => {
                const m = r.key.trim() ? ordMatch(r.key) : null;
                return (
                  <li key={i} className="ord-qrow">
                    <div className="ord-qkey"><Input aria-label={"Line " + (i + 1) + ": ISBN, SKU, or title"} placeholder="6073624 or Wendy’s Ever After" value={r.key} onChange={(e) => set(i, "key", e.target.value)} /></div>
                    <div className="ord-qqty"><QuantityStepper size="md" value={+r.qty || 1} min={1} max={999} onChange={(v) => set(i, "qty", v)} label={"Line " + (i + 1) + " quantity"} /></div>
                    <IconButton icon="delete" label={"Remove line " + (i + 1)} variant="outline" size="sm" onClick={() => setRows(rows.length > 1 ? rows.filter((_, j) => j !== i) : ORD_BLANK())} />
                    {r.key.trim() ? (
                      <div className={"ord-qmatch" + (m ? " is-ok" : " is-miss")} role="status">
                        {m ? <><Icon name="check_circle" size={16} /><span>{m.t} · {W.money(W.price(m).net)} each</span></> : <><Icon name="cancel" size={16} /><span>No title matches. Check the number or search the catalog.</span></>}
                      </div>
                    ) : null}
                  </li>
                );
              })}
            </ol>
            <Button variant="ghost" icon="add" onClick={() => setRows(rows.concat([{ key: "", qty: 1 }]))}>Add a Line</Button>
          </section>

          <a className="wop-panel ord-reorder" href="#/orders">
            <Icon name="replay" size={24} />
            <span><strong>Reorder a Past Order</strong><span className="wop-muted">Open an order in your history and reorder the same titles and quantities.</span></span>
            <Icon name="arrow_forward" size={14} />
          </a>
        </div>
        <aside className="ord-summary wop-panel" aria-labelledby="ord-qs-h">
          <h2 className="wop-h3" id="ord-qs-h">Review</h2>
          <dl className="ord-sum-dl">
            <div><dt>Lines entered</dt><dd>{filled.length}</dd></div>
            <div><dt>Titles found</dt><dd>{good.length}</dd></div>
            {filled.length > good.length && <div className="ord-miss"><dt>Not found</dt><dd>{filled.length - good.length}</dd></div>}
            <div className="ord-sum-total"><dt>Wholesale subtotal</dt><dd>{W.money(total)}</dd></div>
          </dl>
          <Button variant="primary" size="lg" fullWidth disabled={!good.length} onClick={addAll}>Add All to Cart</Button>
          {filled.length > good.length && <p className="ord-note"><span>Lines with no match aren’t added. Fix them or leave them out.</span></p>}
        </aside>
      </div>
    </UI.Page>
  );
}

/* ---------- Checkout (AM6, PA1) ----------
   Card-only accounts pay by card in the checkout (Shopify's native checkout in the real build; the card fields here are a
   mock and nothing is stored). Accounts approved for terms choose card or a Net 30 invoice; the invoice is emailed when
   the order ships and paid by ACH, check, or card through its secure link, never in this checkout. */
function OrdCheckout() {
  const W = window.WOP, UI = window.WOPUI, DS = window.DeseretBookDesignSystem_609afa;
  const { Button, Input, Radio, Accordion, Icon, EmptyState, Select } = DS;
  UI.useWop();
  const a = W.account(), t = ordTotals(), terms = W.hasTerms(), split = ordSplit();
  const [pay, setPay] = React.useState(terms ? "terms" : "card");
  const [cardNo, setCardNo] = React.useState("4111 1111 1111 4417");
  const [poErr, setPoErr] = React.useState("");
  const [payErr, setPayErr] = React.useState("");
  const [limitErr, setLimitErr] = React.useState(false);
  const po = W.field("po") || "";
  const method = terms ? pay : "card";

  if (!t.items) {
    return <UI.Page title="Checkout"><EmptyState icon="shopping_cart" title="Your Cart Is Empty" action={<Button variant="primary" onClick={() => W.go("#/catalog")}>Browse the Catalog</Button>}>There’s nothing to check out yet.</EmptyState></UI.Page>;
  }
  if (t.sub < a.minimum) {
    return <UI.Page title="Checkout"><EmptyState icon="info" title="Your Order Is Under the Minimum" action={<Button variant="primary" onClick={() => W.go("#/cart")}>Back to Cart</Button>}>Add {W.money(a.minimum - t.sub)} more to reach the {W.money(a.minimum)} order minimum.</EmptyState></UI.Page>;
  }

  const digits = cardNo.replace(/\D/g, "");
  const place = () => {
    let ok = true;
    if (t.undecided.length) { setLimitErr(true); ok = false; }
    if (!po.trim()) { setPoErr("Enter your PO number. It goes on the invoice."); ok = false; }
    if (method === "card" && digits.length < 12) { setPayErr("Enter a card number."); ok = false; }
    if (!ok) { setTimeout(() => { const el = document.querySelector(".ord-co .ord-err-anchor"); if (el && el.scrollIntoView) el.scrollIntoView({ block: "center", behavior: "smooth" }); }, 0); return; }
    const st = W.get(), placed = (st.placed || []).slice(), today = ordToday();
    const payment = method === "card"
      ? { method: "card", label: "Card ending in " + digits.slice(-4) + ". " + ORD_CARD_CHARGE }
      : { method: "terms", label: a.terms + " terms. The invoice is emailed when the order ships" };
    const group = "G" + Date.now();
    const share = t.sub ? t.promo / t.sub : 0;
    const ids = t.groups.map((g, i) => {
      /* placed item: { id: "W-1005nn", group (shared by the orders of one split checkout), brand, po, date: "YYYY-MM-DD",
         status: "placed", shipToId, shipTo (label), shipToLine, lines: [{ id, qty, net, list, backorder }], items (units),
         subtotal, promo (code or ""), promoAmount, shipping ("ground"|"priority"), shippingCost, total,
         payment: { method: "card"|"terms", label }, notes } */
      const id = "W-1005" + String(10 + placed.length).padStart(2, "0");
      const ship = ordShipCost(t.method, g.items), promoAmt = Math.round(g.sub * share * 100) / 100;
      placed.unshift({ id, group, brand: W.brand(), po: po.trim() + (t.groups.length > 1 ? "-" + (i + 1) : ""), date: today, status: "placed", shipToId: g.addr.id, shipTo: g.addr.label, shipToLine: g.addr.line,
        lines: g.lines.map((x) => ({ id: x.p.id, qty: x.l.qty, net: W.price(x.p).net, list: x.p.list, backorder: !!(x.l.backorder && ordOver(x)) })), items: g.items, subtotal: Math.round(g.sub * 100) / 100,
        promo: t.promoCode || "", promoAmount: promoAmt,
        shipping: t.method, shippingCost: ship, total: Math.round((g.sub - promoAmt + ship) * 100) / 100, payment, notes: W.field("notes") || "" });
      return id;
    });
    const b = W.brand(), cart = Object.assign({}, st.cart); cart[b] = [];
    const clr = (k, v) => { const o = Object.assign({}, st[k]); o[b] = v; return o; };
    W.set({ placed, cart, po: clr("po", ""), notes: clr("notes", ""), split: clr("split", false), promo: clr("promo", ""), toastMsg: null });
    W.go("#/confirmation/" + ids[ids.length - 1]);
  };

  const cardFields = (
    <div className={"ord-card" + (payErr ? " ord-err-anchor" : "")}>
      <p className="ord-gw-tag"><Icon name="lock" size={16} /><span>Mock of the checkout’s card fields. Nothing you type here is saved.</span></p>
      <div className="ord-fields">
        <Input label="Card number" icon="credit_card" inputMode="numeric" value={cardNo} error={payErr || undefined} onChange={(e) => { setCardNo(e.target.value); setPayErr(""); }} />
        <div className="ord-two"><Input label="Expires" defaultValue="08 / 29" /><Input label="Security code" defaultValue="123" inputMode="numeric" /></div>
        <Input label="Name on card" defaultValue={a.buyer.first + " " + a.buyer.last} />
      </div>
      <p className="ord-paynote"><Icon name="schedule" size={18} /><span>{ORD_CARD_CHARGE}</span></p>
    </div>
  );

  return (
    <UI.Page title="Checkout" crumbs={[{ label: "Cart", href: "#/cart", onClick: (e) => { e.preventDefault(); W.go("#/cart"); } }, { label: "Checkout" }]}>
      <div className="ord-layout ord-co">
        <div className="ord-main">
          {t.undecided.length > 0 && (
            <div className={"ord-limit ord-limit-co" + (limitErr ? " ord-err-anchor is-err" : "")} role={limitErr ? "alert" : "status"}>
              <Icon name={limitErr ? "cancel" : "error"} size={20} />
              <div>
                <p><strong>{t.undecided.length === 1 ? "One title needs" : t.undecided.length + " titles need"} a decision before you can order.</strong> You’ve asked for more copies than we can ship now: {t.undecided.map((x) => x.p.t + " (up to " + W.maxShip(x.p) + ")").join(", ")}.</p>
                <Button variant="secondary" size="sm" onClick={() => W.go("#/cart")}>Fix in Cart</Button>
              </div>
            </div>
          )}
          <section className="wop-panel ord-sec" aria-labelledby="co-ship-h">
            <div className="ord-sec-head"><h2 className="wop-h3" id="co-ship-h"><span className="ord-step">1</span>Ship To</h2>{split && <a className="wop-link" href="#/cart">Change in cart</a>}</div>
            {split ? (
              <>
                <p className="ord-hint">This order ships to {t.groups.length} addresses. Each becomes its own order with its own tracking number.</p>
                <ul className="ord-addrs">
                  {t.groups.map((g) => <li key={g.addr.id}><Icon name="location_on" size={20} /><span className="ord-addr-t"><strong>{g.addr.label}</strong><span className="wop-muted">{g.addr.line}</span></span><span className="wop-muted ord-addr-n">{g.items} items · {W.money(g.sub)}</span></li>)}
                </ul>
              </>
            ) : a.shipTo.length > 1 ? (
              <div className="ord-fields">
                <Select label="Ship this order to" value={t.groups[0].addr.id} options={a.shipTo.map((x) => ({ value: x.id, label: x.label + " · " + x.line }))} onChange={(e) => W.setField("shipTo", e.target.value)} />
                <p className="ord-hint">Each order ships to one address. For another branch, place a separate order.</p>
              </div>
            ) : (
              <ul className="ord-addrs"><li><Icon name="location_on" size={20} /><span className="ord-addr-t"><strong>{t.groups[0].addr.label}</strong><span className="wop-muted">{t.groups[0].addr.line}</span></span></li></ul>
            )}
          </section>

          <section className="wop-panel ord-sec" aria-labelledby="co-po-h">
            <h2 className="wop-h3" id="co-po-h"><span className="ord-step">2</span>Purchase Order</h2>
            <div className={"ord-fields" + (poErr ? " ord-err-anchor" : "")}>
              <Input label="PO number (required)" value={po} error={poErr || undefined} onChange={(e) => { W.setField("po", e.target.value); setPoErr(""); }} />
              {W.field("notes") && <p className="ord-hint"><strong>Notes:</strong> {W.field("notes")}</p>}
            </div>
          </section>

          <section className="wop-panel ord-sec" aria-labelledby="co-sm-h">
            <h2 className="wop-h3" id="co-sm-h"><span className="ord-step">3</span>Shipping Method</h2>
            <Radio name="co-ship" value={t.method} onChange={(v) => W.setField("shipping", v)} options={ordShipOptions(t)} />
          </section>

          <section className="wop-panel ord-sec" aria-labelledby="co-pay-h">
            <h2 className="wop-h3" id="co-pay-h"><span className="ord-step">4</span>Payment</h2>
            {terms ? (
              <>
                <Radio name="co-pay" value={pay} onChange={(v) => { setPay(v); setPayErr(""); }} options={[{ value: "terms", label: "Invoice me on " + a.terms + " terms" }, { value: "card", label: "Pay by card" }]} />
                {pay === "terms" ? (
                  <div className="ord-terms">
                    <p className="ord-paynote"><Icon name="mail" size={18} /><span>You aren’t charged now. When your order ships, we email an invoice to {a.buyer.email}.</span></p>
                    <p className="ord-hint">Pay the invoice by ACH, check, or card through the secure link in that email, within 30 days. Once you choose terms, this order can’t be paid by card here.</p>
                  </div>
                ) : cardFields}
              </>
            ) : (
              <>
                {cardFields}
                <p className="ord-hint">After your first order, you can <a href="#/help?topic=terms">apply for Net 30 terms</a> and be invoiced instead.</p>
              </>
            )}
            <div className="ord-bill"><span className="wop-muted">Billing address</span><span>{a.billTo}</span></div>
          </section>

          <section className="ord-review" aria-label="Items in this order">
            <Accordion items={[{ title: "Review " + t.items + " items", content: <ul className="ord-lines">{t.groups.flatMap((g) => g.lines).map((x) => <OrdLine key={x.l.id} x={x} editable={false} />)}</ul> }]} />
          </section>
        </div>
        <OrdSummary t={t} action={<Button variant="primary" size="lg" fullWidth onClick={place}>Place Order</Button>}>
          <p className="ord-note"><span>By placing this order, you agree to the wholesale terms for {a.name}.</span></p>
        </OrdSummary>
      </div>
    </UI.Page>
  );
}

/* ---------- Confirmation ---------- */
function OrdConfirmation({ route }) {
  const W = window.WOP, UI = window.WOPUI, DS = window.DeseretBookDesignSystem_609afa;
  const { Button, Icon, ProgressTracker, EmptyState } = DS;
  UI.useWop();
  const [printOpen, setPrintOpen] = React.useState(false);
  const placed = W.get().placed || [];
  const o = placed.find((x) => x.id === route.parts[1]);
  if (!o) return <UI.Page title="Order Not Found"><EmptyState icon="receipt_long" title="We Couldn’t Find That Order" action={<Button variant="primary" onClick={() => W.go("#/orders")}>View Orders</Button>}>It may have been placed on another device. Your order history lists every order.</EmptyState></UI.Page>;
  const all = placed.filter((x) => x.group === o.group).sort((x, y) => x.id.localeCompare(y.id));
  const total = all.reduce((s, x) => s + x.total, 0), items = all.reduce((n, x) => n + x.items, 0), ship = all.reduce((s, x) => s + x.shippingCost, 0);
  const a = W.account(), terms = o.payment && o.payment.method !== "card";
  const sheetGroups = all.map((x) => ({ addr: { id: x.id, label: x.shipTo + " (order " + x.id + ")", line: x.shipToLine }, lines: x.lines.map((ln) => ({ l: { qty: ln.qty }, p: W.product(ln.id) })).filter((y) => y.p) }));
  return (
    <main className="wop-page ord-conf" id="main">
      <div className="ord-conf-head">
        <span className="ord-conf-ic"><Icon name="check_circle" size={28} filled /></span>
        <p className="wop-eyebrow">ORDER PLACED</p>
        <h1 className="wop-h1">Thank You, {a.buyer.first}</h1>
        <p className="wop-intro">{all.length > 1 ? "Your order is split into " + all.length + " orders, one for each address." : "Your order is in, and the warehouse has it."}</p>
      </div>
      <div className="ord-inbox" role="status">
        <Icon name="mail" size={28} />
        <div>
          <p className="ord-inbox-h">Check Your Inbox</p>
          <p>We sent the order confirmation to <strong>{a.buyer.email}</strong>. {terms ? "Your invoice comes to the same inbox when the order ships." : "Your card receipt and tracking come to the same inbox when the order ships."}</p>
        </div>
      </div>
      <div className="ord-layout">
        <div className="ord-main">
          <section className="wop-panel ord-sec" aria-labelledby="cf-h">
            <h2 className="wop-h3" id="cf-h">{all.length > 1 ? "Your Orders" : "Your Order"}</h2>
            <ul className="ord-cf-list">
              {all.map((x) => (
                <li key={x.id}>
                  <span className="ord-cf-t"><strong>Order {x.id}</strong><span className="wop-muted">PO {x.po} · {x.shipTo} · {x.items} items</span></span>
                  <strong className="ord-cf-n">{W.money(x.total)}</strong>
                  <a className="wop-link" href={"#/orders/" + x.id}>View Order<Icon name="arrow_forward" size={14} /></a>
                </li>
              ))}
            </ul>
            <div className="ord-pt"><ProgressTracker steps={["Order placed", "Processing", "Shipped", "Delivered"]} current={0} label="Order progress" /></div>
          </section>
          <section className="wop-panel ord-sec" aria-labelledby="cf-next-h">
            <h2 className="wop-h3" id="cf-next-h">What Happens Next</h2>
            <ol className="ord-next">
              <li><Icon name="mail" size={20} /><span><strong>Now: confirmation email</strong>A copy of this order is in {a.buyer.email}. If you don’t see it, check your spam folder.</span></li>
              <li><Icon name="local_shipping" size={20} /><span><strong>When it ships: tracking email</strong>You get tracking for each shipment by email. It also shows in your order history.</span></li>
              {terms
                ? <li><Icon name="receipt_long" size={20} /><span><strong>After it ships: invoice email</strong>We email your {a.terms} invoice when the order ships. Pay it by ACH, check, or card through the secure link in that email. Wholesale orders are tax-exempt.</span></li>
                : <li><Icon name="credit_card" size={20} /><span><strong>Payment</strong>{o.payment.label} Wholesale orders are tax-exempt.</span></li>}
              {all.some((x) => (x.lines || []).some((ln) => ln.backorder))
                ? <li><Icon name="schedule" size={20} /><span><strong>Backorders</strong>This order ships complete, once the backordered copies are in. Backorders not filled in 90 days are canceled.</span></li>
                : <li><Icon name="schedule" size={20} /><span><strong>Backorders</strong>If a title runs out before it ships, it follows your account’s backorder rule ({a.backorder.charAt(0).toLowerCase() + a.backorder.slice(1)}). Backorders older than 90 days are canceled.</span></li>}
            </ol>
          </section>
        </div>
        <aside className="ord-summary wop-panel" aria-label="Order total">
          <h2 className="wop-h3">Order Total</h2>
          <dl className="ord-sum-dl">
            <div><dt>Items</dt><dd>{items}</dd></div>
            {o.promo && <div><dt>Promo {o.promo}</dt><dd>−{W.money(all.reduce((s, x) => s + (x.promoAmount || 0), 0))}</dd></div>}
            <div><dt>Shipping estimate, {ORD_SHIP[o.shipping].label.toLowerCase()}</dt><dd>{W.money(ship)}</dd></div>
            <div><dt>Tax</dt><dd>Tax-exempt</dd></div>
            <div className="ord-sum-total"><dt>Estimated total</dt><dd>{W.money(total)}</dd></div>
          </dl>
          <div className="ord-conf-actions">
            <Button variant="primary" fullWidth onClick={() => W.go("#/orders/" + o.id)}>View Order</Button>
            <Button variant="secondary" fullWidth icon="print" onClick={() => setPrintOpen(true)}>Print</Button>
            <Button variant="ghost" fullWidth onClick={() => W.go("#/catalog")}>Continue Shopping</Button>
          </div>
        </aside>
      </div>
      <OrdPrintDialog open={printOpen} onClose={() => setPrintOpen(false)}>
        <OrdSheet title={"Order Confirmation · " + all.map((x) => x.id).join(", ")} groups={sheetGroups} po={all.map((x) => x.po).join(", ")} notes={o.notes} totals={{ sub: all.reduce((s, x) => s + x.subtotal, 0), promo: all.reduce((s, x) => s + (x.promoAmount || 0), 0), promoCode: o.promo, ship, total }} />
      </OrdPrintDialog>
    </main>
  );
}

const ORD_ICONS = /*icons*/ { a: "shopping_cart", b: "replay", u: "inventory_2", c: "print", d: "edit_note", e: "lock", f: "credit_card", g: "location_on", h: "receipt_long", i: "mail", j: "local_shipping", k: "schedule", l: "check_circle", m: "error", n: "info", o: "description", p: "delete", q: "close", r: "add", s: "arrow_forward", t: "content_copy", v: "cancel" };

window.WOP_SCREENS.cart = { render: OrdCart, shell: "app" };
window.WOP_SCREENS["quick-order"] = { render: OrdQuick, shell: "app" };
window.WOP_SCREENS.checkout = { render: OrdCheckout, shell: "app" };
window.WOP_SCREENS.confirmation = { render: OrdConfirmation, shell: "app" };
