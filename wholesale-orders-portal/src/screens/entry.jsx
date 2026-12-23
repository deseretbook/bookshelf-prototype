/* Screens before sign-in: the welcome page with the Shadow Mountain and Deseret Book entry points (DBD-49, AM1),
   the shared branded sign-in (password or email code, with its errors) and the account request / question form
   (DBD-51, AM2, AD2). Styles: css/screens/entry.css (.ent-). */
(function () {
  const DS = window.DeseretBookDesignSystem_609afa || {};
  const { Button, IconButton, Icon, Input, Select, Radio, Checkbox, SegmentedControl, Tabs, Accordion } = DS;
  const { useState, useEffect, useRef } = React;
  const W = window.WOP;
  const NAMES = { sm: "Shadow Mountain", db: "Deseret Book" };
  const HOSTS = { sm: "wholesale.shadowmountain.com", db: "wholesale.deseretbook.com" };
  const tel = (p) => "tel:" + p.replace(/\D/g, "");
  /*icons*/ const ICONS = { a: "visibility", b: "visibility_off", c: "mark_email_read", d: "check_circle", e: "lock", f: "call", g: "upload_file", h: "chat_add_on", i: "storefront", j: "arrow_back", k: "send", l: "group", m: "landscape", n: "person", o: "mail", p: "info" };

  /* ---------- Welcome (DBD-49) ---------- */

  const COPY = {
    sm: {
      h: "Libraries, Schools, and Bookstores",
      who: "Order Shadow Mountain titles at your account’s wholesale pricing.",
      points: ["Shadow Mountain frontlist and backlist", "Your account’s wholesale pricing", "Turn on Deseret Book products when you need them"]
    },
    db: {
      h: "Bookstores and Wholesale Partners",
      who: "Order from the full Deseret Book catalog at your account’s wholesale pricing.",
      points: ["The full Deseret Book and Shadow Mountain catalogs", "Your account’s wholesale pricing", "Order history, tracking, and quick reorders"]
    }
  };

  function EntryPanel({ brand, solo }) {
    const { BrandMark } = window.WOPUI;
    const c = COPY[brand];
    return (
      <section className={"ent-panel ent-panel-" + brand + (solo ? " is-solo" : "")} aria-labelledby={"ent-h-" + brand}>
        <div className="ent-panel-mark"><BrandMark brand={brand} size="lg" /></div>
        <p className="ent-panel-eyebrow">WHOLESALE ORDERING</p>
        <h2 className="ent-panel-h" id={"ent-h-" + brand}>{c.h}</h2>
        <p className="ent-panel-who">{c.who}</p>
        <ul className="ent-panel-list">{c.points.map((t) => <li key={t}><Icon name="check" size={16} />{t}</li>)}</ul>
        <div className="ent-panel-actions">
          <Button variant={brand === "db" ? "dark" : "primary"} size="lg" icon="login" onClick={() => W.go("#/sign-in/" + brand)}>Sign In to {NAMES[brand]}</Button>
          <a className="ent-panel-req" href={"#/request?brand=" + brand}>Request a wholesale account</a>
        </div>
        <p className="ent-panel-host">{HOSTS[brand]}</p>
      </section>
    );
  }

  /* deseretbook.com sign-in with a second tab for wholesale buyers (Candianne's idea, Wholesale Briefing Dec 16). */
  function TabSignIn() {
    const { BrandMark } = window.WOPUI;
    const [tab, setTab] = useState("wholesale");
    return (
      <main className="ent-signin ent-signin-db ent-tabs" id="main">
        <div className="ent-signin-card">
          <div className="ent-signin-mark"><BrandMark brand="db" size="lg" /></div>
          <h1 className="wop-h1 ent-signin-h">Sign In</h1>
          <div className="ent-tabbar">
            <Tabs tabs={[{ value: "personal", label: "Personal Account" }, { value: "wholesale", label: "Wholesale Buyer" }]} value={tab} onChange={setTab} />
          </div>
          {tab === "personal" ? (
            <div className="ent-personal">
              <Icon name="person" size={24} />
              <p className="wop-body">Personal accounts sign in on deseretbook.com, for Platinum Rewards, Bookshelf+, and your order history. This prototype shows only the wholesale tab.</p>
              <Button variant="secondary" onClick={() => setTab("wholesale")}>I’m a Wholesale Buyer</Button>
            </div>
          ) : (<>
            <p className="ent-signin-note"><Icon name="storefront" size={16} />Wholesale buyers sign in here. You’ll shop the wholesale catalog at your account’s pricing, clearly marked as a wholesale account on every page.</p>
            <SignInForm brand="db" />
            <div className="ent-signin-foot">
              <p>Shadow Mountain buyer? Sign in at <a href="#/sign-in/sm">wholesale.shadowmountain.com</a>.</p>
              <p>New to wholesale? <a href="#/request?brand=db">Request an account</a></p>
            </div>
          </>)}
        </div>
      </main>
    );
  }

  function Welcome() {
    window.WOPUI.useWop();
    const mode = W.tw("welcome", "both");
    if (mode === "tab") return <TabSignIn />;
    const h = W.data.help;
    const brands = mode === "both" ? ["sm", "db"] : [mode];
    return (
      <main className="ent-welcome" id="main">
        <div className={"ent-top" + (mode === "both" ? "" : " is-solo")}>
        <div className="ent-intro">
          <p className="wop-eyebrow">{mode === "both" ? "SHADOW MOUNTAIN · DESERET BOOK" : NAMES[mode].toUpperCase()}</p>
          <h1 className="wop-h1">{mode === "both" ? "Welcome to Wholesale Ordering" : "Welcome to " + NAMES[mode] + " Wholesale"}</h1>
          <p className="wop-intro">{mode === "both" ? "Choose the account you order for. Each opens its own wholesale catalog and pricing." : "Sign in to order at your account’s wholesale pricing, track shipments, and reorder in a few steps."}</p>
        </div>
        <div className={"ent-panels" + (mode === "both" ? "" : " is-solo")}>
          {brands.map((b) => <EntryPanel key={b} brand={b} solo={mode !== "both"} />)}
        </div>
        </div>
        <div className="ent-new">
          <div className="ent-new-item">
            <Icon name="storefront" size={24} />
            <div><h2 className="wop-h3">New to Wholesale Ordering?</h2><p className="wop-body">Libraries, schools, and bookstores can request an account. The wholesale team reviews each request.</p>
              <Button variant="secondary" onClick={() => W.go("#/request" + (mode === "both" ? "" : "?brand=" + mode))}>Request an Account</Button></div>
          </div>
          <div className="ent-new-item">
            <Icon name="chat_add_on" size={24} />
            <div><h2 className="wop-h3">Have a Question First?</h2><p className="wop-body">Ask about pricing, terms, or ordering before you apply.</p>
              <Button variant="secondary" onClick={() => W.go("#/help?public=1")}>Ask a Question</Button></div>
          </div>
          <div className="ent-new-item">
            <Icon name="call" size={24} />
            <div><h2 className="wop-h3">Trouble Signing In?</h2><p className="wop-body">Call <a href={tel(h.phone)}>{h.phone}</a>, {h.hours}, or email <a href={"mailto:" + h.email}>{h.email}</a>.</p></div>
          </div>
        </div>
      </main>
    );
  }

  /* ---------- Sign-in (DBD-49) ---------- */

  function SignIn({ route }) {
    window.WOPUI.useWop();
    const { BrandMark } = window.WOPUI;
    const brand = route.parts[1] === "db" ? "db" : "sm";
    const h = W.data.help;
    return (
      <main className={"ent-signin ent-signin-" + brand} id="main">
        <div className="ent-signin-card">
          <a className="ent-back" href="#/"><Icon name="arrow_back" size={16} />All wholesale accounts</a>
          <div className="ent-signin-mark"><BrandMark brand={brand} size="lg" /></div>
          <p className="ent-panel-eyebrow">WHOLESALE SIGN-IN</p>
          <h1 className="wop-h1 ent-signin-h">Sign In to {NAMES[brand]} Wholesale</h1>
          <p className="ent-signin-note"><Icon name="lock" size={16} />This is the sign-in for wholesale accounts. It isn’t your personal deseretbook.com account.</p>
          {brand === "sm" && <p className="ent-signin-after">After you sign in, you’ll see Shadow Mountain titles at your wholesale prices. Orders go through Deseret Book, and invoices come from Deseret Book Company.</p>}
          <SignInForm brand={brand} />
          <div className="ent-signin-foot">
            <p>New to wholesale? <a href={"#/request?brand=" + brand}>Request an account</a></p>
            <p>Trouble signing in? Call <a href={tel(h.phone)}>{h.phone}</a>, {h.hours}.</p>
          </div>
        </div>
      </main>
    );
  }

  /* The sign-in form itself, shared by both front doors and the deseretbook.com Wholesale tab. Default: passwordless,
     an emailed sign-in link plus a 6-digit code (Shopify customer accounts). Anyone with access to the account's inbox
     can sign in, which is how several people at one library or school share an account. */
  function SignInForm({ brand }) {
    window.WOPUI.useWop();
    const method = W.tw("signinMethod", "code") === "password" ? "password" : "code";
    const result = W.tw("signinResult", "success");
    const h = W.data.help;
    const [email, setEmail] = useState("");
    const [pw, setPw] = useState("");
    const [show, setShow] = useState(false);
    const [step, setStep] = useState("email"); /* code method: email -> code */
    const [code, setCode] = useState("");
    const [err, setErr] = useState({});
    const [busy, setBusy] = useState(false);
    const [resent, setResent] = useState(false);
    useEffect(() => { setStep("email"); setErr({}); setCode(""); }, [method, brand]);

    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    const noAccount = () => setErr({ email: "noaccount" });
    const succeed = () => { W.setTweak("brand", brand); W.set({ signedIn: true }); W.go("#/home"); };
    const wait = (fn) => { setBusy(true); setTimeout(() => { setBusy(false); fn(); }, 500); };

    const submitPassword = (e) => {
      e.preventDefault();
      const er = {};
      if (!email.trim()) er.email = "Enter your email address.";
      else if (!emailOk) er.email = "Enter an email address like name@example.com.";
      if (!pw) er.pw = "Enter your password.";
      setErr(er); if (Object.keys(er).length) return;
      wait(() => { if (result === "noaccount") noAccount(); else if (result === "wrong") setErr({ pw: "That password doesn’t match this account. Try again or reset your password." }); else succeed(); });
    };
    const submitEmail = (e) => {
      e.preventDefault();
      if (!email.trim()) return setErr({ email: "Enter your email address." });
      if (!emailOk) return setErr({ email: "Enter an email address like name@example.com." });
      wait(() => { if (result === "noaccount") noAccount(); else { setErr({}); setStep("code"); } });
    };
    const submitCode = (e) => {
      e.preventDefault();
      if (code.replace(/\D/g, "").length !== 6) return setErr({ code: "Enter the 6-digit code from the email." });
      wait(() => { if (result === "wrong") setErr({ code: "That code doesn’t match or has expired. Check the latest email or send a new code." }); else succeed(); });
    };

    const emailError = err.email === "noaccount" ? "No wholesale account uses this email address." : err.email;
    return (
        <div className="ent-formwrap">
          {method === "password" && (
            <form className="ent-form" onSubmit={submitPassword} noValidate>
              <Input id="ent-email" label="Email" type="email" autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} error={emailError} />
              {err.email === "noaccount" && <NoAccount brand={brand} />}
              <div className="ent-pw">
                <Input id="ent-pw" label="Password" type={show ? "text" : "password"} autoComplete="current-password" value={pw} onChange={(e) => setPw(e.target.value)} error={err.pw} />
                <IconButton className="ent-pw-toggle" icon={show ? "visibility_off" : "visibility"} label={show ? "Hide password" : "Show password"} aria-pressed={show} variant="ghost" size="sm" iconSize={20} onClick={() => setShow(!show)} />
              </div>
              <a className="ent-forgot" href="#/help?public=1">Forgot your password?</a>
              <Button type="submit" variant={brand === "db" ? "dark" : "primary"} size="lg" fullWidth disabled={busy}>{busy ? "Signing In…" : "Sign In"}</Button>
            </form>
          )}

          {method === "code" && step === "email" && (
            <form className="ent-form" onSubmit={submitEmail} noValidate>
              <p className="wop-body">Enter your account’s email. We’ll send a sign-in link and a 6-digit code, so there’s no password to remember.</p>
              <Input id="ent-email" label="Account email" type="email" autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} error={emailError} />
              {err.email === "noaccount" && <NoAccount brand={brand} />}
              <Button type="submit" variant={brand === "db" ? "dark" : "primary"} size="lg" fullWidth disabled={busy}>{busy ? "Sending…" : "Email Me a Sign-In Link"}</Button>
              <p className="ent-shared"><Icon name="group" size={16} /><span>Anyone with access to the account’s inbox can sign in, so a librarian and a school secretary can share one account.</span></p>
            </form>
          )}

          {method === "code" && step === "code" && (
            <form className="ent-form" onSubmit={submitCode} noValidate>
              <div className="ent-sent"><Icon name="mark_email_read" size={24} /><div><p className="ent-sent-h">Check Your Email</p><p>We sent a sign-in link and a code to <strong>{email}</strong>. Open the link on this device, or enter the code. Both expire in 10 minutes.</p></div></div>
              <Input id="ent-code" label="6-digit code" inputMode="numeric" autoComplete="one-time-code" maxLength={6} value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))} error={err.code} />
              <Button type="submit" variant={brand === "db" ? "dark" : "primary"} size="lg" fullWidth disabled={busy}>{busy ? "Signing In…" : "Sign In"}</Button>
              <Button type="button" variant="ghost" fullWidth onClick={() => wait(() => { if (result === "wrong") setErr({ code: "That link has expired. Enter the code, or send a new link." }); else succeed(); })}>Prototype: Open the Emailed Link</Button>
              <div className="ent-code-links">
                <button type="button" className="ent-textbtn" onClick={() => { setResent(true); setErr({}); }}>{resent ? "New link and code sent" : "Send a new link and code"}</button>
                <button type="button" className="ent-textbtn" onClick={() => { setStep("email"); setCode(""); setErr({}); }}>Use a different email</button>
              </div>
            </form>
          )}
        </div>
    );
  }

  function NoAccount({ brand }) {
    return (
      <div className="ent-noacct" role="alert">
        <p>Check the spelling, or use the email the wholesale team set up for your account. Everyone at a business signs in with that same email.</p>
        <p><a href={"#/request?brand=" + brand}>Request a wholesale account</a> or <a href="#/help?public=1">ask the wholesale team</a>.</p>
      </div>
    );
  }

  /* ---------- Request an account or ask a question (DBD-51, AM2, AD2) ---------- */

  const BLANK_ADDR = { street: "", city: "", state: "", zip: "" };
  const STATES = ["", "AZ", "CA", "CO", "ID", "MT", "NV", "OR", "TX", "UT", "WA", "WY", "Other"];

  function Address({ prefix, value, onChange, errors }) {
    const set = (k) => (e) => onChange(Object.assign({}, value, { [k]: e.target.value }));
    return (
      <div className="ent-addr">
        <Input id={prefix + "-street"} label="Street address *" value={value.street} onChange={set("street")} error={errors[prefix + ".street"]} autoComplete={prefix + " street-address"} />
        <div className="ent-row3">
          <Input id={prefix + "-city"} label="City *" value={value.city} onChange={set("city")} error={errors[prefix + ".city"]} />
          <Select id={prefix + "-state"} label="State *" value={value.state} onChange={set("state")} options={STATES.map((s) => ({ value: s, label: s || "Choose" }))} />
          <Input id={prefix + "-zip"} label="ZIP code *" inputMode="numeric" value={value.zip} onChange={set("zip")} error={errors[prefix + ".zip"]} />
        </div>
        {errors[prefix + ".state"] && <p className="ent-err">{errors[prefix + ".state"]}</p>}
      </div>
    );
  }

  function Request({ route }) {
    window.WOPUI.useWop();
    const h = W.data.help;
    const [path, setPath] = useState(route.q.ask ? "question" : "account");
    const [sent, setSent] = useState(null);
    const [errors, setErrors] = useState({});
    const [f, setF] = useState({
      business: "", type: "", contact: "", email: "", phone: "", website: "",
      store: Object.assign({}, BLANK_ADDR), billing: Object.assign({}, BLANK_ADDR), shipping: Object.assign({}, BLANK_ADDR),
      billingSame: true, shippingSame: true,
      taxId: "", cert: null, backorder: "weekly", brands: route.q.brand === "db" ? "db" : route.q.brand === "sm" ? "sm" : "both", heard: "",
      topic: "", message: "", note: ""
    });
    const set = (k) => (e) => setF(Object.assign({}, f, { [k]: e && e.target ? (e.target.type === "checkbox" ? e.target.checked : e.target.value) : e }));
    const setAddr = (k) => (v) => setF(Object.assign({}, f, { [k]: v }));
    const top = useRef(null);
    useEffect(() => { setErrors({}); }, [path]);

    const validate = () => {
      const er = {};
      const need = (k, msg) => { if (!String(f[k] || "").trim()) er[k] = msg; };
      need("contact", "Enter your name.");
      need("email", "Enter an email address.");
      if (f.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) er.email = "Enter an email address like name@example.com.";
      need("business", "Enter the name of your business or organization.");
      if (path === "account") {
        need("type", "Choose the kind of business.");
        need("phone", "Enter a phone number.");
        const addr = (k) => { ["street", "city", "zip"].forEach((x) => { if (!f[k][x].trim()) er[k + "." + x] = "Enter the " + (x === "zip" ? "ZIP code" : x === "street" ? "street address" : "city") + "."; }); if (!f[k].state) er[k + ".state"] = "Choose the state."; };
        addr("store");
      } else {
        need("topic", "Choose a topic.");
        need("message", "Write your question.");
      }
      return er;
    };
    const submit = (e) => {
      e.preventDefault();
      const er = validate();
      setErrors(er);
      if (Object.keys(er).length) {
        setTimeout(() => { const el = document.querySelector(".ent-request [aria-invalid='true'], .ent-request .ent-err"); const first = document.querySelector(".ent-summary"); (first || el) && (first || el).scrollIntoView({ block: "center" }); }, 0);
        return;
      }
      setSent(path);
      window.scrollTo(0, 0);
    };

    if (sent) {
      return (
        <main className="wop-page is-narrow ent-request" id="main">
          <div className="ent-done">
            <Icon name="check_circle" size={56} filled />
            {sent === "account" ? (<>
              <h1 className="wop-h1">Your Request Is In</h1>
              <p className="wop-intro">Thank you, {f.contact.split(" ")[0]}. We sent a copy to {f.email}.</p>
              <ol className="ent-steps">
                <li><strong>The wholesale team reviews your request.</strong> They may call or email if anything is missing.</li>
                <li><strong>We email you an application form to complete</strong>, with your business plan and resale details.</li>
                <li><strong>Once your account is approved,</strong> you’ll get your account number and a link to sign in. Your first order is paid by card; after that you can apply for Net 30 terms.</li>
              </ol>
              <p className="wop-body">Reviews usually take a few business days. You’ll hear from us by email either way.</p>
            </>) : (<>
              <h1 className="wop-h1">Your Question Is on Its Way</h1>
              <p className="wop-intro">The wholesale team replies within one business day, to {f.email}.</p>
            </>)}
            <p className="wop-body">Questions in the meantime? Call {h.phone}, {h.hours}.</p>
            <Button variant="secondary" icon="arrow_back" onClick={() => W.go("#/")}>Back to Wholesale Home</Button>
          </div>
        </main>
      );
    }

    const errCount = Object.keys(errors).length;
    return (
      <main className="wop-page is-narrow ent-request" id="main" ref={top}>
        <a className="ent-back" href="#/"><Icon name="arrow_back" size={16} />Wholesale home</a>
        <p className="wop-eyebrow">WHOLESALE ACCOUNTS</p>
        <h1 className="wop-h1">{path === "account" ? "Request a Wholesale Account" : "Ask the Wholesale Team"}</h1>
        <p className="wop-intro">{path === "account" ? "Tell us about your business. The wholesale team reviews every request and replies by email." : "Ask about pricing, terms, or ordering. We reply within one business day."}</p>
        <p className="ent-alt"><Icon name="mail" size={16} /><span>Prefer email? Write to <a href={"mailto:" + h.email}>{h.email}</a>.</span></p>

        <div className="ent-path">
          <SegmentedControl options={[{ value: "account", label: "Request an Account" }, { value: "question", label: "Ask a Question" }]} value={path} onChange={setPath} fullWidth />
        </div>

        {path === "account" && (
          <div className="ent-next">
            <h2 className="wop-h3">What Happens Next</h2>
            <ol className="ent-steps">
              <li>The wholesale team reviews your request and recommends pricing and payment terms.</li>
              <li>We email you an application form to complete.</li>
              <li>Once the account is approved, you get an account number and a link to sign in.</li>
            </ol>
            <p className="wop-caption">There’s no card or bank information on this form.</p>
          </div>
        )}

        <form className="ent-request-form" onSubmit={submit} noValidate>
          <p className="wop-caption">Fields marked * are required.</p>
          {errCount > 0 && <div className="ent-summary" role="alert"><Icon name="error" size={20} /><p>{errCount === 1 ? "One field needs" : errCount + " fields need"} your attention before you send.</p></div>}

          <fieldset className="ent-fs">
            <legend className="wop-h3">{path === "account" ? "Your Business" : "About You"}</legend>
            <Input id="rq-contact" label="Your name *" autoComplete="name" value={f.contact} onChange={set("contact")} error={errors.contact} />
            <Input id="rq-business" label={path === "account" ? "Business or organization name *" : "Business or organization *"} autoComplete="organization" value={f.business} onChange={set("business")} error={errors.business} />
            {path === "account" && (
              <div className="ent-field">
                <span className="db-label ent-legend">Kind of business *</span>
                <Radio name="rq-type" value={f.type} onChange={(v) => setF(Object.assign({}, f, { type: v }))} options={[{ value: "library", label: "Library" }, { value: "school", label: "School" }, { value: "bookstore", label: "Bookstore" }, { value: "other", label: "Other business" }]} className="ent-radio-row" />
                {errors.type && <p className="ent-err">{errors.type}</p>}
              </div>
            )}
            <div className="ent-row2">
              <Input id="rq-email" label="Email *" type="email" autoComplete="email" value={f.email} onChange={set("email")} error={errors.email} />
              <Input id="rq-phone" label={path === "account" ? "Phone *" : "Phone"} type="tel" autoComplete="tel" value={f.phone} onChange={set("phone")} error={errors.phone} />
            </div>
            {path === "account" && <Input id="rq-web" label="Website" hint="Optional. Helps the team review your request." value={f.website} onChange={set("website")} />}
          </fieldset>

          {path === "account" && (<>
            <fieldset className="ent-fs">
              <legend className="wop-h3">Store or Organization Address</legend>
              <Address prefix="store" value={f.store} onChange={setAddr("store")} errors={errors} />
            </fieldset>

            <fieldset className="ent-fs">
              <legend className="wop-h3">What You’d Like to Order</legend>
              <div className="ent-field">
                <span className="db-label ent-legend">Catalogs</span>
                <Radio name="rq-brands" value={f.brands} onChange={(v) => setF(Object.assign({}, f, { brands: v }))} options={[{ value: "sm", label: "Shadow Mountain" }, { value: "db", label: "Deseret Book" }, { value: "both", label: "Both" }]} className="ent-radio-row" />
              </div>
              <Input id="rq-note" label="Anything else we should know?" hint="Optional. For example, how many branches or schools you order for." multiline rows={3} value={f.note} onChange={set("note")} />
            </fieldset>

            <div className="ent-more">
              <Accordion headingLevel="h2" items={[{ title: "Add more details now (optional)", content: (
                <div className="ent-more-in">
                  <p className="wop-caption">The wholesale team collects these with your application. Adding them now can speed up the review.</p>
                  <h3 className="ent-sub">Billing Address</h3>
                  <Checkbox label="Same as the store address" checked={f.billingSame} onChange={set("billingSame")} />
                  {!f.billingSame && <Address prefix="billing" value={f.billing} onChange={setAddr("billing")} errors={errors} />}
                  <h3 className="ent-sub">Shipping Address</h3>
                  <Checkbox label="Same as the store address" checked={f.shippingSame} onChange={set("shippingSame")} />
                  {!f.shippingSame && <Address prefix="shipping" value={f.shipping} onChange={setAddr("shipping")} errors={errors} />}
                  <Input id="rq-tax" label="Tax exemption number" value={f.taxId} onChange={set("taxId")} hint="Wholesale orders are tax-free with a valid exemption." />
                  <div className="ent-field">
                    <span className="db-label ent-legend">Resale certificate</span>
                    <label className="ent-upload">
                      <input type="file" accept=".pdf,.jpg,.jpeg,.png" onChange={(e) => setF(Object.assign({}, f, { cert: e.target.files && e.target.files[0] ? e.target.files[0].name : null }))} />
                      <Icon name="upload_file" size={20} />
                      <span>{f.cert ? f.cert : "Upload a PDF or photo"}</span>
                    </label>
                  </div>
                  <Select id="rq-backorder" label="When an item is out of stock" value={f.backorder} onChange={set("backorder")} options={[{ value: "weekly", label: "Backorder it and check weekly" }, { value: "daily", label: "Backorder it and check daily" }, { value: "biweekly", label: "Backorder it and check every two weeks" }, { value: "none", label: "Don’t backorder; remove it from the order" }]} />
                  <Select id="rq-heard" label="How did you hear about wholesale ordering?" value={f.heard} onChange={set("heard")} options={[{ value: "", label: "Choose" }, { value: "rep", label: "The wholesale team" }, { value: "edelweiss", label: "Edelweiss" }, { value: "tradeshow", label: "A trade show" }, { value: "web", label: "deseretbook.com or shadowmountain.com" }, { value: "other", label: "Other" }]} />
                </div>
              ) }]} />
            </div>
          </>)}

          {path === "question" && (
            <fieldset className="ent-fs">
              <legend className="wop-h3">Your Question</legend>
              <Select id="rq-topic" label="Topic *" value={f.topic} onChange={set("topic")} options={[{ value: "", label: "Choose a topic" }, { value: "pricing", label: "Wholesale pricing and discounts" }, { value: "terms", label: "Payment terms" }, { value: "apply", label: "Applying for an account" }, { value: "catalog", label: "Titles and availability" }, { value: "other", label: "Something else" }]} />
              {errors.topic && <p className="ent-err">{errors.topic}</p>}
              <Input id="rq-msg" label="Question *" multiline rows={5} value={f.message} onChange={set("message")} error={errors.message} />
            </fieldset>
          )}

          <div className="ent-submit">
            <Button type="submit" variant="primary" size="lg" iconAfter="send">{path === "account" ? "Send Request" : "Send Question"}</Button>
            <p className="wop-caption">Prefer to talk? Call {h.phone}, {h.hours}.</p>
          </div>
        </form>
      </main>
    );
  }

  window.WOP_SCREENS = window.WOP_SCREENS || {};
  window.WOP_SCREENS.welcome = { render: Welcome, shell: "public" };
  window.WOP_SCREENS["sign-in"] = { render: SignIn, shell: "public" };
  window.WOP_SCREENS.request = { render: Request, shell: "public" };
})();
