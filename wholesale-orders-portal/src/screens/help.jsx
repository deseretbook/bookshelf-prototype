/* Ask a question: the inquiry form for order questions, billing corrections and sign-in trouble (PA2, AD2, NF5).
   Signed in, it is prefilled from the account; before sign-in (#/help?public=1) it is blank. Styles: css/screens/help.css (.hlp-). */
(function () {
  const DS = window.DeseretBookDesignSystem_609afa || {};
  const { Button, Icon, Input, Select } = DS;
  const { useState } = React;
  const W = window.WOP;
  /*icons*/ const ICONS = { a: "call", b: "mail", c: "schedule", d: "check_circle", e: "send", f: "receipt_long", g: "arrow_back" };

  const TOPICS = [
    { value: "", label: "Choose a topic" },
    { value: "order", label: "A question about an order" },
    { value: "billing", label: "Billing error or invoice correction" },
    { value: "terms", label: "Apply for Net 30 terms" },
    { value: "shipping", label: "Shipping or tracking" },
    { value: "product", label: "A product or availability" },
    { value: "signin", label: "Signing in" },
    { value: "other", label: "Something else" }
  ];

  function Help({ route }) {
    window.WOPUI.useWop();
    const isPublic = !!route.q.public;
    const a = W.account(), h = W.data.help, brand = W.brand();
    const orders = window.WOP_ORDERS && window.WOP_ORDERS.all ? window.WOP_ORDERS.all() : W.data.orders[brand].concat((W.get().placed || []).filter((o) => !o.brand || o.brand === brand));
    const pre = isPublic ? {} : { name: a.buyer.first + " " + a.buyer.last, email: a.buyer.email, business: a.name };
    const [f, setF] = useState({ name: pre.name || "", email: pre.email || "", business: pre.business || "", phone: "", topic: route.q.topic || (route.q.order ? "order" : ""), po: route.q.po || (route.q.order ? ((orders.find((o) => o.id === route.q.order) || {}).po || "") : ""), message: "" });
    const [errors, setErrors] = useState({});
    const [sent, setSent] = useState(false);
    const set = (k) => (e) => setF(Object.assign({}, f, { [k]: e.target.value }));
    const needsOrder = f.topic === "order" || f.topic === "billing" || f.topic === "shipping";

    const submit = (e) => {
      e.preventDefault();
      const er = {};
      if (!f.name.trim()) er.name = "Enter your name.";
      if (!f.email.trim()) er.email = "Enter an email address.";
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) er.email = "Enter an email address like name@example.com.";
      if (!f.topic) er.topic = "Choose a topic.";
      if (!f.message.trim()) er.message = f.topic === "billing" ? "Tell us what needs correcting on the invoice." : "Write your question.";
      setErrors(er);
      if (!Object.keys(er).length) { setSent(true); window.scrollTo(0, 0); }
    };

    const contact = (
      <aside className="hlp-aside" aria-label="Other ways to reach us">
        <h2 className="wop-h3">Other Ways to Reach Us</h2>
        <p className="hlp-line"><Icon name="call" size={20} /><span><a href={"tel:" + h.phone.replace(/\D/g, "")}>{h.phone}</a><span className="wop-muted">Wholesale team and sign-in help</span></span></p>
        <p className="hlp-line"><Icon name="mail" size={20} /><span><a href={"mailto:" + h.email}>{h.email}</a><span className="wop-muted">For purchase orders and documents</span></span></p>
        <p className="hlp-line"><Icon name="schedule" size={20} /><span>{h.hours}<span className="wop-muted">We reply within one business day.</span></span></p>
      </aside>
    );

    if (sent) {
      const t = TOPICS.find((x) => x.value === f.topic);
      return (
        <main className="wop-page hlp" id="main">
          <div className="hlp-grid">
            <div className="hlp-done">
              <Icon name="check_circle" size={56} filled />
              <h1 className="wop-h1">Your Question Is On Its Way</h1>
              <p className="wop-intro">The wholesale team replies within one business day, to {f.email}.</p>
              <dl className="wop-dl hlp-summary">
                <div><dt>Topic</dt><dd>{t ? t.label : ""}</dd></div>
                {f.po && <div><dt>Order</dt><dd>PO {f.po}</dd></div>}
                <div><dt>Reference</dt><dd>Q-{String(Date.now()).slice(-6)}</dd></div>
              </dl>
              <Button variant="secondary" icon="arrow_back" onClick={() => W.go(isPublic ? "#/" : "#/home")}>{isPublic ? "Back to Wholesale Home" : "Back to Home"}</Button>
            </div>
            {contact}
          </div>
        </main>
      );
    }

    return (
      <main className="wop-page hlp" id="main">
        <div className="hlp-head">
          <p className="wop-eyebrow">WHOLESALE TEAM</p>
          <h1 className="wop-h1">Ask a Question</h1>
          <p className="wop-intro">{isPublic ? "Ask about an account, pricing, or signing in. We reply within one business day." : "Ask about an order, an invoice, or a product. Your account details are filled in for you."}</p>
        </div>
        <div className="hlp-grid">
          <form className="hlp-form" onSubmit={submit} noValidate>
            {!isPublic && (
              <div className="hlp-acct">
                <Icon name="receipt_long" size={20} />
                <span><strong>{a.name}</strong><span className="wop-muted">Account #{a.number} · {a.buyer.first} {a.buyer.last} · {a.buyer.email}</span></span>
              </div>
            )}
            <p className="wop-caption">Fields marked * are required.</p>
            {isPublic && (<>
              <div className="hlp-row2">
                <Input id="hq-name" label="Your name *" autoComplete="name" value={f.name} onChange={set("name")} error={errors.name} />
                <Input id="hq-business" label="Business or organization" autoComplete="organization" value={f.business} onChange={set("business")} />
              </div>
              <div className="hlp-row2">
                <Input id="hq-email" label="Email *" type="email" autoComplete="email" value={f.email} onChange={set("email")} error={errors.email} />
                <Input id="hq-phone" label="Phone" type="tel" autoComplete="tel" value={f.phone} onChange={set("phone")} hint="Optional. For a call back." />
              </div>
            </>)}
            <div>
              <Select id="hq-topic" label="Topic *" value={f.topic} onChange={set("topic")} options={isPublic ? TOPICS.filter((t) => t.value !== "order" && t.value !== "shipping") : TOPICS} />
              {errors.topic && <p className="hlp-err">{errors.topic}</p>}
            </div>
            {!isPublic && needsOrder && (
              <Select id="hq-po" label="Order" value={f.po} onChange={set("po")} options={[{ value: "", label: "Not about a specific order" }].concat(orders.map((o) => ({ value: o.po, label: "PO " + o.po + " · " + W.date(o.date, true) + " · " + W.money(o.total) })))} hint="Choose the order so the team can find it quickly." />
            )}
            <Input id="hq-msg" label={(f.topic === "billing" ? "What needs correcting" : "Your question") + " *"} multiline rows={6} value={f.message} onChange={set("message")} error={errors.message}
              hint={f.topic === "billing" ? "Include the invoice number and the line that’s wrong, if you have them." : undefined} />
            <div className="hlp-submit">
              <Button type="submit" variant="primary" size="lg" iconAfter="send">Send Question</Button>
            </div>
          </form>
          {contact}
        </div>
      </main>
    );
  }

  window.WOP_SCREENS = window.WOP_SCREENS || {};
  window.WOP_SCREENS.help = { render: Help, shell: (r) => (r.q.public ? "public" : "app") };
})();
