/* Account (AM4, AM5, AM6, AM7): details and pricing, backorder preference, addresses, who can sign in, payment,
   notifications and sign out. Routes: #/account/<section> (#/account alone opens Account Details, and on phones shows the
   menu); the old #/account?s=<id> still works. Layout and navigation copy the Improved eComm account page (.acp-*):
   a Pearl side card with the avatar, the grouped pill navigation and Sign Out, the section in the two columns beside it.
   Users and roles aren't managed here: one account email is shared by everyone who orders, and permissions are set up
   natively in Shopify (Wholesale Briefing, Dec 16).
   Changes made here live in the prototype's store under acc_* keys, per brand account. */
(function () {
  const DS = window.DeseretBookDesignSystem_609afa || {};
  const { Button, IconButton, Icon, Dialog, Input, Select, Switch } = DS;
  const { useState, useEffect } = React;
  const W = () => window.WOP;
  const UI = () => window.WOPUI;

  const BACKORDER = [
    { value: "daily", label: "Accept backorders, checked daily" },
    { value: "weekly", label: "Accept backorders, checked weekly" },
    { value: "biweekly", label: "Accept backorders, checked every two weeks" },
    { value: "none", label: "Don’t accept backorders" }
  ];
  const STATES = ["AZ", "CA", "CO", "ID", "MT", "NV", "NM", "OR", "TX", "UT", "WA", "WY"];
  const SECTIONS = [["details", "Account Details"], ["addresses", "Addresses"], ["signin", "Who Can Sign In"], ["payment", "Payment"], ["notifications", "Notifications"]];
  /* Account navigation items, in the Improved eComm style. The account sections come first; Orders and Saved Drafts open
     their own pages, so they sit last, after a divider, with an arrow on the right. */
  const NAV = [
    { id: "details", label: "Account Information", icon: "person" },
    { id: "addresses", label: "Addresses", icon: "location_on" },
    { id: "payment", label: "Payment", icon: "credit_card" },
    { id: "signin", label: "Who Can Sign In", icon: "group" },
    { id: "notifications", label: "Notifications", icon: "notifications" }
  ];
  const NAV_OUT = [
    { id: "orders", label: "Orders", icon: "package_2", href: "#/orders" },
    { id: "drafts", label: "Saved Drafts", icon: "edit_note", href: "#/drafts" }
  ];

  /* Per-brand value kept in the store under key k. */
  const getB = (k, d) => { const w = W(), v = (w.get()[k] || {})[w.brand()]; return v === undefined ? d : v; };
  const setB = (k, v) => { const w = W(), o = Object.assign({}, w.get()[k]); o[w.brand()] = v; w.set({ [k]: o }); };

  function pct(n) { return Math.round(n * 100) + "%"; }

  function Section({ id, title, intro, action, children }) {
    return (
      <section className="acc-sec" id={"acc-" + id} aria-labelledby={"acc-h-" + id}>
        <div className="acc-sec-head">
          <div><h1 className="wop-h1 acc-title" id={"acc-h-" + id}>{title}</h1>{intro && <p className="wop-caption acc-intro">{intro}</p>}</div>
          {action}
        </div>
        {children}
      </section>
    );
  }

  function Details() {
    const w = W(), a = w.account(), R = w.data.RULES, brand = w.brand();
    const back = getB("acc_backorder", a.backorder.indexOf("daily") > -1 ? "daily" : "weekly");
    const rules = brand === "sm"
      ? [["Shadow Mountain titles", pct(Math.max(R.sm, a.type === "Library" ? R.library : 0)) + " off list"], ["Deseret Book products, when you turn them on", pct(a.type === "Library" ? R.library : R.db) + " off list"], ["Sale and clearance titles", "Up to 60% off list"]]
      : [["Deseret Book products", pct(R.dbKey) + " off list"], ["Journals and other select categories", pct(R.dbCategory) + " off list"], ["Shadow Mountain titles", pct(R.sm) + " off list"], ["Sale and clearance titles", "Up to 65% off list"]];
    return (
      <Section id="details" title="Account Details" intro="Your account number, pricing, and terms come from your wholesale agreement. To change them, contact the wholesale team.">
        <div className="acc-cols">
          <div className="wop-panel">
            <dl className="wop-dl acc-dl">
              <div><dt>Account</dt><dd>{a.name}</dd></div>
              <div><dt>Account number</dt><dd>{a.number}</dd></div>
              <div><dt>Account type</dt><dd>{a.type}</dd></div>
              <div><dt>Ordering portal</dt><dd>{brand === "sm" ? "Shadow Mountain (wholesale.shadowmountain.com)" : "Deseret Book (wholesale.deseretbook.com)"}</dd></div>
              <div><dt>Payment</dt><dd>{w.hasTerms() ? a.terms + " terms approved. You’re invoiced when your order ships." : "Card at checkout. You can apply for Net 30 terms."}</dd></div>
              <div><dt>Order minimum</dt><dd>{w.money(a.minimum)} per order{w.splitShip() ? ". Orders split across several addresses count together." : "."}</dd></div>
            </dl>
          </div>
          <div className="wop-panel">
            <h3 className="wop-h3">Your Pricing: {a.tier}</h3>
            <dl className="acc-rules">{rules.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
            <p className="wop-caption">When two discounts apply to a title, you get the greater one. Wholesale orders are tax-exempt.</p>
          </div>
        </div>
        <div className="wop-panel acc-back">
          <div>
            <h3 className="wop-h3">Backorders</h3>
            <p className="wop-caption">Your account’s rule for titles that are out of stock. Orders don’t ship in parts: an order with a backordered title ships when it arrives. Backorders older than 90 days are canceled.</p>
          </div>
          <Select label="Backorder preference" value={back} options={BACKORDER} onChange={(e) => { setB("acc_backorder", e.target.value); w.toast({ tone: "success", message: "Backorder preference saved" }); }} />
        </div>
      </Section>
    );
  }

  function Addresses() {
    const w = W(), a = w.account();
    const added = getB("acc_addresses", []);
    const list = a.shipTo.concat(added);
    const [open, setOpen] = useState(false);
    const [f, setF] = useState({ label: "", street: "", city: "", state: "UT", zip: "" });
    const [err, setErr] = useState({});
    const set = (k) => (e) => setF(Object.assign({}, f, { [k]: e.target.value }));
    const save = () => {
      const e = {};
      if (!f.label.trim()) e.label = "Enter a name for this address, like North Branch.";
      if (!f.street.trim()) e.street = "Enter a street address.";
      if (!f.city.trim()) e.city = "Enter a city.";
      if (!/^\d{5}(-\d{4})?$/.test(f.zip.trim())) e.zip = "Enter a 5-digit ZIP code.";
      setErr(e);
      if (Object.keys(e).length) return;
      setB("acc_addresses", added.concat({ id: "a" + Date.now(), label: f.label.trim(), line: f.street.trim() + ", " + f.city.trim() + ", " + f.state + " " + f.zip.trim(), added: true }));
      setOpen(false); setF({ label: "", street: "", city: "", state: "UT", zip: "" });
      w.toast({ tone: "success", message: "Address added" });
    };
    return (
      <Section id="addresses" title="Addresses" intro={w.splitShip() ? "Ship-to addresses show at checkout, where you can send one order to several of them." : "Choose a ship-to address at checkout. To ship to several addresses, place one order for each."} action={<Button variant="secondary" icon="add" onClick={() => { setErr({}); setOpen(true); }}>Add Address</Button>}>
        <ul className="acc-addr">
          {list.map((x, i) => (
            <li key={x.id} className="wop-panel">
              <Icon name="location_on" size={20} />
              <div><strong>{x.label}</strong><span>{x.line}</span>{i === 0 && <span className="acc-pill">DEFAULT</span>}</div>
              {x.added && <IconButton icon="delete" label={"Remove " + x.label} variant="ghost" size="sm" onClick={() => setB("acc_addresses", added.filter((y) => y.id !== x.id))} />}
            </li>
          ))}
          <li className="wop-panel acc-bill">
            <Icon name="receipt_long" size={20} />
            <div><strong>Bill to</strong><span>{a.billTo}</span><span className="wop-muted">To change your billing address, <a href="#/help">contact the wholesale team</a>.</span></div>
          </li>
        </ul>
        <Dialog open={open} onClose={() => setOpen(false)} title="Add a Ship-To Address" size="md" footer={<><Button variant="secondary" onClick={() => setOpen(false)}>Cancel</Button><Button variant="primary" onClick={save}>Save Address</Button></>}>
          <div className="acc-form">
            <Input label="Address name" hint="How it shows at checkout, like Main Library or North Branch." value={f.label} onChange={set("label")} error={err.label} />
            <Input label="Street address" value={f.street} onChange={set("street")} error={err.street} autoComplete="address-line1" />
            <div className="acc-row3">
              <Input label="City" value={f.city} onChange={set("city")} error={err.city} autoComplete="address-level2" />
              <Select label="State" value={f.state} options={STATES} onChange={set("state")} />
              <Input label="ZIP code" value={f.zip} onChange={set("zip")} error={err.zip} inputMode="numeric" autoComplete="postal-code" />
            </div>
          </div>
        </Dialog>
      </Section>
    );
  }

  /* Who can sign in: one shared account email, sign-in by emailed link or code. */
  function SignInAccess() {
    const w = W(), a = w.account();
    return (
      <Section id="signin" title="Who Can Sign In" intro="Everyone at your business signs in with the same account email.">
        <div className="wop-panel acc-access">
          <Icon name="mail" size={24} />
          <div>
            <p className="acc-access-label">ACCOUNT EMAIL</p>
            <p className="acc-access-email">{a.buyer.email}</p>
            <p className="wop-caption">To sign in, enter this email and we send a sign-in link and a 6-digit code to it. Anyone with access to this inbox can sign in and order, so a librarian and a secretary can share the account without separate logins.</p>
            <p className="wop-caption">To use a different email for the account, <a href="#/help">contact the wholesale team</a>.</p>
          </div>
        </div>
      </Section>
    );
  }

  function Payment() {
    const w = W(), a = w.account();
    const terms = w.hasTerms();
    const [open, setOpen] = useState(false);
    return (
      <Section id="payment" title="Payment" intro={terms ? "Invoices are emailed when orders ship." : "You pay by card when you check out."}>
        {terms ? (
          <div className="acc-cols">
            <div className="wop-panel acc-pay">
              <Icon name="receipt_long" size={24} />
              <div>
                <h3 className="wop-h3">{a.terms} Terms Approved</h3>
                <p className="wop-caption">Choose Net 30 terms at checkout and we email an invoice when the order ships. Pay it within 30 days by ACH, by check, or by card through the link in the invoice email.</p>
                <p className="wop-caption">Invoices go to: {a.billTo}</p>
              </div>
            </div>
            <div className="wop-panel acc-pay">
              <Icon name="credit_card" size={24} />
              <div>
                <h3 className="wop-h3">Card at Checkout</h3>
                <p className="wop-caption">You can still pay an order by card at checkout. An order placed on terms can’t be paid by card at checkout afterward; use the link in its invoice.</p>
                <p className="wop-caption">Questions about an invoice? <a href="#/help?topic=billing">Ask the wholesale team</a>.</p>
              </div>
            </div>
          </div>
        ) : (
          <div className="wop-panel acc-pay acc-pay-wide">
            <Icon name="credit_card" size={24} />
            <div>
              <h3 className="wop-h3">You Pay by Card at Checkout</h3>
              <p className="wop-caption">New accounts pay by card. After your first order, you can apply for Net 30 terms so orders are invoiced when they ship and paid by ACH, check, or card.</p>
              <Button variant="secondary" icon="description" onClick={() => setOpen(true)}>Apply for Net 30 Terms</Button>
            </div>
          </div>
        )}
        <Dialog open={open} onClose={() => setOpen(false)} title="Apply for Net 30 Terms" size="md" footer={<><Button variant="secondary" onClick={() => setOpen(false)}>Cancel</Button><Button variant="primary" icon="send" onClick={() => { setOpen(false); w.toast({ tone: "success", message: "Application requested. Watch for an email from the wholesale team." }); }}>Request the Application</Button></>}>
          <ol className="acc-steps">
            <li>The wholesale team emails you a credit application.</li>
            <li>You complete it and send it back. It no longer asks for Social Security or bank account numbers.</li>
            <li>Finance reviews it and sets your terms on the account. You’ll get an email when Net 30 is available at checkout.</li>
          </ol>
        </Dialog>
      </Section>
    );
  }

  function Notifications() {
    const w = W();
    const n = getB("acc_notify", { confirm: true, ship: true, invoices: true, releases: true, promos: false });
    const tog = (k) => (e) => { setB("acc_notify", Object.assign({}, n, { [k]: e.target.checked })); };
    return (
      <Section id="notifications" title="Notifications" intro={"Emails go to " + w.account().buyer.email + "."}>
        <div className="wop-panel acc-notify">
          <Switch label="Order confirmations" checked={n.confirm} onChange={tog("confirm")} />
          <Switch label="Shipping and tracking updates, with the packing slip" checked={n.ship} onChange={tog("ship")} />
          <Switch label="Invoices" checked={n.invoices !== false} onChange={tog("invoices")} />
          <Switch label="New releases and announcements" checked={n.releases} onChange={tog("releases")} />
          <Switch label="Promotions and trade-show pricing" checked={n.promos} onChange={tog("promos")} />
        </div>
      </Section>
    );
  }

  function AcctNav({ cur, onPick }) {
    const item = (n) => (
      <button key={n.id} type="button" className={"acp-it" + (cur === n.id ? " on" : "") + (n.href ? " acp-out" : "")} aria-current={cur === n.id ? "page" : undefined} onClick={() => onPick(n)}>
        <span className="acp-icw">
          <Icon name={n.icon} size={20} weight={400} className="acp-ic acp-ic-o" />
          <Icon name={n.icon} size={20} weight={400} filled className="acp-ic acp-ic-f" />
        </span>
        <span className="acp-lb">{n.label}</span>
        {n.href && <Icon name="arrow_outward" size={18} weight={400} className="acp-ic acp-go hf-skip" aria-hidden="true" />}
      </button>
    );
    return (
      <nav className="acp-nav" aria-label="Account sections">
        <div className="acp-grp" role="group" aria-label="Account">
          <span className="acp-eb">ACCOUNT</span>
          {NAV.map(item)}
        </div>
        <div className="acp-grp acp-grp-out" role="group" aria-label="Orders and drafts">
          {NAV_OUT.map(item)}
        </div>
      </nav>
    );
  }

  function Account({ route }) {
    const w = W();
    UI().useWop();
    const a = w.account();
    /* Phones (below 640px): #/account is the menu alone; a section opens full screen with a back arrow. */
    const [mob, setMob] = useState(() => !!(window.matchMedia && window.matchMedia("(max-width:639px)").matches));
    useEffect(() => {
      if (!window.matchMedia) return;
      const mq = window.matchMedia("(max-width:639px)"), on = () => setMob(mq.matches);
      on(); mq.addEventListener ? mq.addEventListener("change", on) : mq.addListener(on);
      return () => { mq.removeEventListener ? mq.removeEventListener("change", on) : mq.removeListener(on); };
    }, []);
    const asked = route.parts[1] || route.q.s || "";
    const sec = SECTIONS.some(([id]) => id === asked) ? asked : "details";
    const root = !route.parts[1] && !route.q.s;
    const signOut = () => { w.set({ signedIn: false }); w.go("#/"); };
    const pick = (n) => w.go(n.href || "#/account/" + n.id);
    const initials = (a.buyer.first[0] + a.buyer.last[0]).toUpperCase();
    const body = { details: <Details />, addresses: <Addresses />, signin: <SignInAccess />, payment: <Payment />, notifications: <Notifications /> }[sec];
    return (
      <main className={"acp " + (root ? "is-root" : "is-sec")} id="main" data-screen-label="My Account">
        <aside className="acp-side" aria-label="My account">
          <div className="acct-id">
            <span className="acct-av" aria-hidden="true">{initials}</span>
            <span className="acct-meta"><strong>{a.buyer.first} {a.buyer.last}</strong><span>{a.name} · #{a.number}</span></span>
          </div>
          <AcctNav cur={root && mob ? null : sec} onPick={pick} />
          <button type="button" className="btn-out acct-signout" onClick={signOut}>Sign out</button>
        </aside>
        <div className="acp-main">
          <div className="acp-back-bar"><Button className="acp-back" variant="ghost" size="sm" icon="arrow_back" onClick={() => w.go("#/account")}>My Account</Button></div>
          {body}
        </div>
      </main>
    );
  }

  window.WOP_SCREENS.account = { render: Account, shell: "app" };
})();
