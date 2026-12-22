/* BUILT from src/screens/entry.jsx by tools/build.js. Edit the source, then rebuild. */
(function () {
/* Screens before sign-in: the welcome page with the Shadow Mountain and Deseret Book entry points (DBD-49, AM1),
   the shared branded sign-in (password or email code, with its errors) and the account request / question form
   (DBD-51, AM2, AD2). Styles: css/screens/entry.css (.ent-). */
(function () {
  const DS = window.DeseretBookDesignSystem_609afa || {};
  const {
    Button,
    Icon,
    Input,
    Select,
    Radio,
    Checkbox,
    SegmentedControl,
    Tabs,
    Accordion
  } = DS;
  const {
    useState,
    useEffect,
    useRef
  } = React;
  const W = window.WOP;
  const NAMES = {
    sm: "Shadow Mountain",
    db: "Deseret Book"
  };
  const HOSTS = {
    sm: "wholesale.shadowmountain.com",
    db: "wholesale.deseretbook.com"
  };
  const tel = p => "tel:" + p.replace(/\D/g, "");
  /*icons*/
  const ICONS = {
    a: "visibility",
    b: "visibility_off",
    c: "mark_email_read",
    d: "check_circle",
    e: "lock",
    f: "call",
    g: "upload_file",
    h: "chat_add_on",
    i: "storefront",
    j: "arrow_back",
    k: "send",
    l: "group",
    m: "landscape",
    n: "person",
    o: "mail",
    p: "info"
  };

  /* ---------- Welcome (DBD-49) ---------- */

  const COPY = {
    sm: {
      h: "Libraries, Schools & Bookstores",
      who: "Order Shadow Mountain titles at your account’s wholesale pricing.",
      points: ["Shadow Mountain frontlist and backlist", "Your account’s wholesale pricing", "Turn on Deseret Book products when you need them"]
    },
    db: {
      h: "Bookstores & Wholesale Partners",
      who: "Order from the full Deseret Book catalog at your account’s wholesale pricing.",
      points: ["The full Deseret Book and Shadow Mountain catalogs", "Your account’s wholesale pricing", "Order history, tracking, and quick reorders"]
    }
  };
  function EntryPanel({
    brand,
    solo
  }) {
    const {
      BrandMark
    } = window.WOPUI;
    const c = COPY[brand];
    return /*#__PURE__*/React.createElement("section", {
      className: "ent-panel ent-panel-" + brand + (solo ? " is-solo" : ""),
      "aria-labelledby": "ent-h-" + brand
    }, /*#__PURE__*/React.createElement("div", {
      className: "ent-panel-mark"
    }, /*#__PURE__*/React.createElement(BrandMark, {
      brand: brand,
      size: "lg"
    })), /*#__PURE__*/React.createElement("p", {
      className: "ent-panel-eyebrow"
    }, "WHOLESALE ORDERING"), /*#__PURE__*/React.createElement("h2", {
      className: "ent-panel-h",
      id: "ent-h-" + brand
    }, c.h), /*#__PURE__*/React.createElement("p", {
      className: "ent-panel-who"
    }, c.who), /*#__PURE__*/React.createElement("ul", {
      className: "ent-panel-list"
    }, c.points.map(t => /*#__PURE__*/React.createElement("li", {
      key: t
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "check",
      size: 16
    }), t))), /*#__PURE__*/React.createElement("div", {
      className: "ent-panel-actions"
    }, /*#__PURE__*/React.createElement(Button, {
      variant: brand === "db" ? "dark" : "primary",
      size: "lg",
      icon: "login",
      onClick: () => W.go("#/sign-in/" + brand)
    }, "Sign In to ", NAMES[brand]), /*#__PURE__*/React.createElement("a", {
      className: "ent-panel-req",
      href: "#/request?brand=" + brand
    }, "Request a wholesale account")), /*#__PURE__*/React.createElement("p", {
      className: "ent-panel-host"
    }, HOSTS[brand]));
  }

  /* deseretbook.com sign-in with a second tab for wholesale buyers (Candianne's idea, Wholesale Briefing Dec 16). */
  function TabSignIn() {
    const {
      BrandMark
    } = window.WOPUI;
    const [tab, setTab] = useState("wholesale");
    return /*#__PURE__*/React.createElement("main", {
      className: "ent-signin ent-signin-db ent-tabs",
      id: "main"
    }, /*#__PURE__*/React.createElement("div", {
      className: "ent-signin-card"
    }, /*#__PURE__*/React.createElement("div", {
      className: "ent-signin-mark"
    }, /*#__PURE__*/React.createElement(BrandMark, {
      brand: "db",
      size: "lg"
    })), /*#__PURE__*/React.createElement("h1", {
      className: "wop-h1 ent-signin-h"
    }, "Sign In"), /*#__PURE__*/React.createElement("div", {
      className: "ent-tabbar"
    }, /*#__PURE__*/React.createElement(Tabs, {
      tabs: [{
        value: "personal",
        label: "Personal Account"
      }, {
        value: "wholesale",
        label: "Wholesale Buyer"
      }],
      value: tab,
      onChange: setTab
    })), tab === "personal" ? /*#__PURE__*/React.createElement("div", {
      className: "ent-personal"
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "person",
      size: 24
    }), /*#__PURE__*/React.createElement("p", {
      className: "wop-body"
    }, "Personal accounts sign in on deseretbook.com, for Platinum Rewards, Bookshelf+, and your order history. This prototype shows only the wholesale tab."), /*#__PURE__*/React.createElement(Button, {
      variant: "secondary",
      onClick: () => setTab("wholesale")
    }, "I’m a Wholesale Buyer")) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("p", {
      className: "ent-signin-note"
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "storefront",
      size: 16
    }), "Wholesale buyers sign in here. You’ll shop the wholesale catalog at your account’s pricing, clearly marked as a wholesale account on every page."), /*#__PURE__*/React.createElement(SignInForm, {
      brand: "db"
    }), /*#__PURE__*/React.createElement("div", {
      className: "ent-signin-foot"
    }, /*#__PURE__*/React.createElement("p", null, "Shadow Mountain buyer? Sign in at ", /*#__PURE__*/React.createElement("a", {
      href: "#/sign-in/sm"
    }, "wholesale.shadowmountain.com"), "."), /*#__PURE__*/React.createElement("p", null, "New to wholesale? ", /*#__PURE__*/React.createElement("a", {
      href: "#/request?brand=db"
    }, "Request an account"))))));
  }
  function Welcome() {
    window.WOPUI.useWop();
    const mode = W.tw("welcome", "both");
    if (mode === "tab") return /*#__PURE__*/React.createElement(TabSignIn, null);
    const h = W.data.help;
    const brands = mode === "both" ? ["sm", "db"] : [mode];
    return /*#__PURE__*/React.createElement("main", {
      className: "ent-welcome",
      id: "main"
    }, /*#__PURE__*/React.createElement("div", {
      className: "ent-top" + (mode === "both" ? "" : " is-solo")
    }, /*#__PURE__*/React.createElement("div", {
      className: "ent-intro"
    }, /*#__PURE__*/React.createElement("p", {
      className: "wop-eyebrow"
    }, mode === "both" ? "SHADOW MOUNTAIN · DESERET BOOK" : NAMES[mode].toUpperCase()), /*#__PURE__*/React.createElement("h1", {
      className: "wop-h1"
    }, mode === "both" ? "Welcome to Wholesale Ordering" : "Welcome to " + NAMES[mode] + " Wholesale"), /*#__PURE__*/React.createElement("p", {
      className: "wop-intro"
    }, mode === "both" ? "Choose the account you order for. Each opens its own wholesale catalog and pricing." : "Sign in to order at your account’s wholesale pricing, track shipments, and reorder in a few steps.")), /*#__PURE__*/React.createElement("div", {
      className: "ent-panels" + (mode === "both" ? "" : " is-solo")
    }, brands.map(b => /*#__PURE__*/React.createElement(EntryPanel, {
      key: b,
      brand: b,
      solo: mode !== "both"
    })))), /*#__PURE__*/React.createElement("div", {
      className: "ent-new"
    }, /*#__PURE__*/React.createElement("div", {
      className: "ent-new-item"
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "storefront",
      size: 24
    }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h2", {
      className: "wop-h3"
    }, "New to Wholesale Ordering?"), /*#__PURE__*/React.createElement("p", {
      className: "wop-body"
    }, "Libraries, schools, and bookstores can request an account. The wholesale team reviews each request."), /*#__PURE__*/React.createElement(Button, {
      variant: "secondary",
      onClick: () => W.go("#/request" + (mode === "both" ? "" : "?brand=" + mode))
    }, "Request an Account"))), /*#__PURE__*/React.createElement("div", {
      className: "ent-new-item"
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "chat_add_on",
      size: 24
    }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h2", {
      className: "wop-h3"
    }, "Have a Question First?"), /*#__PURE__*/React.createElement("p", {
      className: "wop-body"
    }, "Ask about pricing, terms, or ordering before you apply."), /*#__PURE__*/React.createElement(Button, {
      variant: "secondary",
      onClick: () => W.go("#/help?public=1")
    }, "Ask a Question"))), /*#__PURE__*/React.createElement("div", {
      className: "ent-new-item"
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "call",
      size: 24
    }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h2", {
      className: "wop-h3"
    }, "Trouble Signing In?"), /*#__PURE__*/React.createElement("p", {
      className: "wop-body"
    }, "Call ", /*#__PURE__*/React.createElement("a", {
      href: tel(h.phone)
    }, h.phone), ", ", h.hours, ", or email ", /*#__PURE__*/React.createElement("a", {
      href: "mailto:" + h.email
    }, h.email), ".")))));
  }

  /* ---------- Sign-in (DBD-49) ---------- */

  function SignIn({
    route
  }) {
    window.WOPUI.useWop();
    const {
      BrandMark
    } = window.WOPUI;
    const brand = route.parts[1] === "db" ? "db" : "sm";
    const h = W.data.help;
    return /*#__PURE__*/React.createElement("main", {
      className: "ent-signin ent-signin-" + brand,
      id: "main"
    }, /*#__PURE__*/React.createElement("div", {
      className: "ent-signin-card"
    }, /*#__PURE__*/React.createElement("a", {
      className: "ent-back",
      href: "#/"
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "arrow_back",
      size: 16
    }), "All wholesale accounts"), /*#__PURE__*/React.createElement("div", {
      className: "ent-signin-mark"
    }, /*#__PURE__*/React.createElement(BrandMark, {
      brand: brand,
      size: "lg"
    })), /*#__PURE__*/React.createElement("p", {
      className: "ent-panel-eyebrow"
    }, "WHOLESALE SIGN-IN"), /*#__PURE__*/React.createElement("h1", {
      className: "wop-h1 ent-signin-h"
    }, "Sign In to ", NAMES[brand], " Wholesale"), /*#__PURE__*/React.createElement("p", {
      className: "ent-signin-note"
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "lock",
      size: 16
    }), "This is the sign-in for wholesale accounts. It isn’t your personal deseretbook.com account."), brand === "sm" && /*#__PURE__*/React.createElement("p", {
      className: "ent-signin-after"
    }, "After you sign in, you’ll see Shadow Mountain titles at your wholesale prices. Orders go through Deseret Book, and invoices come from Deseret Book Company."), /*#__PURE__*/React.createElement(SignInForm, {
      brand: brand
    }), /*#__PURE__*/React.createElement("div", {
      className: "ent-signin-foot"
    }, /*#__PURE__*/React.createElement("p", null, "New to wholesale? ", /*#__PURE__*/React.createElement("a", {
      href: "#/request?brand=" + brand
    }, "Request an account")), /*#__PURE__*/React.createElement("p", null, "Trouble signing in? Call ", /*#__PURE__*/React.createElement("a", {
      href: tel(h.phone)
    }, h.phone), ", ", h.hours, "."))));
  }

  /* The sign-in form itself, shared by both front doors and the deseretbook.com Wholesale tab. Default: passwordless,
     an emailed sign-in link plus a 6-digit code (Shopify customer accounts). Anyone with access to the account's inbox
     can sign in, which is how several people at one library or school share an account. */
  function SignInForm({
    brand
  }) {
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
    useEffect(() => {
      setStep("email");
      setErr({});
      setCode("");
    }, [method, brand]);
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    const noAccount = () => setErr({
      email: "noaccount"
    });
    const succeed = () => {
      W.setTweak("brand", brand);
      W.set({
        signedIn: true
      });
      W.go("#/home");
    };
    const wait = fn => {
      setBusy(true);
      setTimeout(() => {
        setBusy(false);
        fn();
      }, 500);
    };
    const submitPassword = e => {
      e.preventDefault();
      const er = {};
      if (!email.trim()) er.email = "Enter your email address.";else if (!emailOk) er.email = "Enter an email address like name@example.com.";
      if (!pw) er.pw = "Enter your password.";
      setErr(er);
      if (Object.keys(er).length) return;
      wait(() => {
        if (result === "noaccount") noAccount();else if (result === "wrong") setErr({
          pw: "That password doesn’t match this account. Try again or reset your password."
        });else succeed();
      });
    };
    const submitEmail = e => {
      e.preventDefault();
      if (!email.trim()) return setErr({
        email: "Enter your email address."
      });
      if (!emailOk) return setErr({
        email: "Enter an email address like name@example.com."
      });
      wait(() => {
        if (result === "noaccount") noAccount();else {
          setErr({});
          setStep("code");
        }
      });
    };
    const submitCode = e => {
      e.preventDefault();
      if (code.replace(/\D/g, "").length !== 6) return setErr({
        code: "Enter the 6-digit code from the email."
      });
      wait(() => {
        if (result === "wrong") setErr({
          code: "That code doesn’t match or has expired. Check the latest email or send a new code."
        });else succeed();
      });
    };
    const emailError = err.email === "noaccount" ? "No wholesale account uses this email address." : err.email;
    return /*#__PURE__*/React.createElement("div", {
      className: "ent-formwrap"
    }, method === "password" && /*#__PURE__*/React.createElement("form", {
      className: "ent-form",
      onSubmit: submitPassword,
      noValidate: true
    }, /*#__PURE__*/React.createElement(Input, {
      id: "ent-email",
      label: "Email",
      type: "email",
      autoComplete: "username",
      value: email,
      onChange: e => setEmail(e.target.value),
      error: emailError
    }), err.email === "noaccount" && /*#__PURE__*/React.createElement(NoAccount, {
      brand: brand
    }), /*#__PURE__*/React.createElement("div", {
      className: "ent-pw"
    }, /*#__PURE__*/React.createElement(Input, {
      id: "ent-pw",
      label: "Password",
      type: show ? "text" : "password",
      autoComplete: "current-password",
      value: pw,
      onChange: e => setPw(e.target.value),
      error: err.pw
    }), /*#__PURE__*/React.createElement("button", {
      type: "button",
      className: "ent-pw-toggle",
      onClick: () => setShow(!show),
      "aria-label": show ? "Hide password" : "Show password",
      "aria-pressed": show
    }, /*#__PURE__*/React.createElement(Icon, {
      name: show ? "visibility_off" : "visibility",
      size: 20
    }))), /*#__PURE__*/React.createElement("a", {
      className: "ent-forgot",
      href: "#/help?public=1"
    }, "Forgot your password?"), /*#__PURE__*/React.createElement(Button, {
      type: "submit",
      variant: brand === "db" ? "dark" : "primary",
      size: "lg",
      fullWidth: true,
      disabled: busy
    }, busy ? "Signing In…" : "Sign In")), method === "code" && step === "email" && /*#__PURE__*/React.createElement("form", {
      className: "ent-form",
      onSubmit: submitEmail,
      noValidate: true
    }, /*#__PURE__*/React.createElement("p", {
      className: "wop-body"
    }, "Enter your account’s email. We’ll send a sign-in link and a 6-digit code, so there’s no password to remember."), /*#__PURE__*/React.createElement(Input, {
      id: "ent-email",
      label: "Account email",
      type: "email",
      autoComplete: "username",
      value: email,
      onChange: e => setEmail(e.target.value),
      error: emailError
    }), err.email === "noaccount" && /*#__PURE__*/React.createElement(NoAccount, {
      brand: brand
    }), /*#__PURE__*/React.createElement(Button, {
      type: "submit",
      variant: brand === "db" ? "dark" : "primary",
      size: "lg",
      fullWidth: true,
      disabled: busy
    }, busy ? "Sending…" : "Email Me a Sign-In Link"), /*#__PURE__*/React.createElement("p", {
      className: "ent-shared"
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "group",
      size: 16
    }), /*#__PURE__*/React.createElement("span", null, "Anyone with access to the account’s inbox can sign in, so a librarian and a school secretary can share one account."))), method === "code" && step === "code" && /*#__PURE__*/React.createElement("form", {
      className: "ent-form",
      onSubmit: submitCode,
      noValidate: true
    }, /*#__PURE__*/React.createElement("div", {
      className: "ent-sent"
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "mark_email_read",
      size: 24
    }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("p", {
      className: "ent-sent-h"
    }, "Check Your Email"), /*#__PURE__*/React.createElement("p", null, "We sent a sign-in link and a code to ", /*#__PURE__*/React.createElement("strong", null, email), ". Open the link on this device, or enter the code. Both expire in 10 minutes."))), /*#__PURE__*/React.createElement(Input, {
      id: "ent-code",
      label: "6-digit code",
      inputMode: "numeric",
      autoComplete: "one-time-code",
      maxLength: 6,
      value: code,
      onChange: e => setCode(e.target.value.replace(/\D/g, "")),
      error: err.code
    }), /*#__PURE__*/React.createElement(Button, {
      type: "submit",
      variant: brand === "db" ? "dark" : "primary",
      size: "lg",
      fullWidth: true,
      disabled: busy
    }, busy ? "Signing In…" : "Sign In"), /*#__PURE__*/React.createElement(Button, {
      type: "button",
      variant: "ghost",
      fullWidth: true,
      onClick: () => wait(() => {
        if (result === "wrong") setErr({
          code: "That link has expired. Enter the code, or send a new link."
        });else succeed();
      })
    }, "Prototype: Open the Emailed Link"), /*#__PURE__*/React.createElement("div", {
      className: "ent-code-links"
    }, /*#__PURE__*/React.createElement("button", {
      type: "button",
      className: "ent-textbtn",
      onClick: () => {
        setResent(true);
        setErr({});
      }
    }, resent ? "New link and code sent" : "Send a new link and code"), /*#__PURE__*/React.createElement("button", {
      type: "button",
      className: "ent-textbtn",
      onClick: () => {
        setStep("email");
        setCode("");
        setErr({});
      }
    }, "Use a different email"))));
  }
  function NoAccount({
    brand
  }) {
    return /*#__PURE__*/React.createElement("div", {
      className: "ent-noacct",
      role: "alert"
    }, /*#__PURE__*/React.createElement("p", null, "Check the spelling, or use the email the wholesale team set up for your account. Everyone at a business signs in with that same email."), /*#__PURE__*/React.createElement("p", null, /*#__PURE__*/React.createElement("a", {
      href: "#/request?brand=" + brand
    }, "Request a wholesale account"), " or ", /*#__PURE__*/React.createElement("a", {
      href: "#/help?public=1"
    }, "ask the wholesale team"), "."));
  }

  /* ---------- Request an account or ask a question (DBD-51, AM2, AD2) ---------- */

  const BLANK_ADDR = {
    street: "",
    city: "",
    state: "",
    zip: ""
  };
  const STATES = ["", "AZ", "CA", "CO", "ID", "MT", "NV", "OR", "TX", "UT", "WA", "WY", "Other"];
  function Address({
    prefix,
    value,
    onChange,
    errors
  }) {
    const set = k => e => onChange(Object.assign({}, value, {
      [k]: e.target.value
    }));
    return /*#__PURE__*/React.createElement("div", {
      className: "ent-addr"
    }, /*#__PURE__*/React.createElement(Input, {
      id: prefix + "-street",
      label: "Street address *",
      value: value.street,
      onChange: set("street"),
      error: errors[prefix + ".street"],
      autoComplete: prefix + " street-address"
    }), /*#__PURE__*/React.createElement("div", {
      className: "ent-row3"
    }, /*#__PURE__*/React.createElement(Input, {
      id: prefix + "-city",
      label: "City *",
      value: value.city,
      onChange: set("city"),
      error: errors[prefix + ".city"]
    }), /*#__PURE__*/React.createElement(Select, {
      id: prefix + "-state",
      label: "State *",
      value: value.state,
      onChange: set("state"),
      options: STATES.map(s => ({
        value: s,
        label: s || "Choose"
      }))
    }), /*#__PURE__*/React.createElement(Input, {
      id: prefix + "-zip",
      label: "ZIP code *",
      inputMode: "numeric",
      value: value.zip,
      onChange: set("zip"),
      error: errors[prefix + ".zip"]
    })), errors[prefix + ".state"] && /*#__PURE__*/React.createElement("p", {
      className: "ent-err"
    }, errors[prefix + ".state"]));
  }
  function Request({
    route
  }) {
    window.WOPUI.useWop();
    const h = W.data.help;
    const [path, setPath] = useState(route.q.ask ? "question" : "account");
    const [sent, setSent] = useState(null);
    const [errors, setErrors] = useState({});
    const [f, setF] = useState({
      business: "",
      type: "",
      contact: "",
      email: "",
      phone: "",
      website: "",
      store: Object.assign({}, BLANK_ADDR),
      billing: Object.assign({}, BLANK_ADDR),
      shipping: Object.assign({}, BLANK_ADDR),
      billingSame: true,
      shippingSame: true,
      taxId: "",
      cert: null,
      backorder: "weekly",
      brands: route.q.brand === "db" ? "db" : route.q.brand === "sm" ? "sm" : "both",
      heard: "",
      topic: "",
      message: "",
      note: ""
    });
    const set = k => e => setF(Object.assign({}, f, {
      [k]: e && e.target ? e.target.type === "checkbox" ? e.target.checked : e.target.value : e
    }));
    const setAddr = k => v => setF(Object.assign({}, f, {
      [k]: v
    }));
    const top = useRef(null);
    useEffect(() => {
      setErrors({});
    }, [path]);
    const validate = () => {
      const er = {};
      const need = (k, msg) => {
        if (!String(f[k] || "").trim()) er[k] = msg;
      };
      need("contact", "Enter your name.");
      need("email", "Enter an email address.");
      if (f.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) er.email = "Enter an email address like name@example.com.";
      need("business", "Enter the name of your business or organization.");
      if (path === "account") {
        need("type", "Choose the kind of business.");
        need("phone", "Enter a phone number.");
        const addr = k => {
          ["street", "city", "zip"].forEach(x => {
            if (!f[k][x].trim()) er[k + "." + x] = "Enter the " + (x === "zip" ? "ZIP code" : x === "street" ? "street address" : "city") + ".";
          });
          if (!f[k].state) er[k + ".state"] = "Choose the state.";
        };
        addr("store");
      } else {
        need("topic", "Choose a topic.");
        need("message", "Write your question.");
      }
      return er;
    };
    const submit = e => {
      e.preventDefault();
      const er = validate();
      setErrors(er);
      if (Object.keys(er).length) {
        setTimeout(() => {
          const el = document.querySelector(".ent-request [aria-invalid='true'], .ent-request .ent-err");
          const first = document.querySelector(".ent-summary");
          (first || el) && (first || el).scrollIntoView({
            block: "center"
          });
        }, 0);
        return;
      }
      setSent(path);
      window.scrollTo(0, 0);
    };
    if (sent) {
      return /*#__PURE__*/React.createElement("main", {
        className: "wop-page is-narrow ent-request",
        id: "main"
      }, /*#__PURE__*/React.createElement("div", {
        className: "ent-done"
      }, /*#__PURE__*/React.createElement(Icon, {
        name: "check_circle",
        size: 56,
        filled: true
      }), sent === "account" ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("h1", {
        className: "wop-h1"
      }, "Your Request Is In"), /*#__PURE__*/React.createElement("p", {
        className: "wop-intro"
      }, "Thank you, ", f.contact.split(" ")[0], ". We sent a copy to ", f.email, "."), /*#__PURE__*/React.createElement("ol", {
        className: "ent-steps"
      }, /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("strong", null, "The wholesale team reviews your request."), " They may call or email if anything is missing."), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("strong", null, "We email you an application form to complete"), ", with your business plan and resale details."), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("strong", null, "Once your account is approved,"), " you’ll get your account number and a link to sign in. Your first order is paid by card; after that you can apply for Net 30 terms.")), /*#__PURE__*/React.createElement("p", {
        className: "wop-body"
      }, "Reviews usually take a few business days. You’ll hear from us by email either way.")) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("h1", {
        className: "wop-h1"
      }, "Your Question Is On Its Way"), /*#__PURE__*/React.createElement("p", {
        className: "wop-intro"
      }, "The wholesale team replies within one business day, to ", f.email, ".")), /*#__PURE__*/React.createElement("p", {
        className: "wop-body"
      }, "Questions in the meantime? Call ", h.phone, ", ", h.hours, "."), /*#__PURE__*/React.createElement(Button, {
        variant: "secondary",
        icon: "arrow_back",
        onClick: () => W.go("#/")
      }, "Back to Wholesale Home")));
    }
    const errCount = Object.keys(errors).length;
    return /*#__PURE__*/React.createElement("main", {
      className: "wop-page is-narrow ent-request",
      id: "main",
      ref: top
    }, /*#__PURE__*/React.createElement("a", {
      className: "ent-back",
      href: "#/"
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "arrow_back",
      size: 16
    }), "Wholesale home"), /*#__PURE__*/React.createElement("p", {
      className: "wop-eyebrow"
    }, "WHOLESALE ACCOUNTS"), /*#__PURE__*/React.createElement("h1", {
      className: "wop-h1"
    }, path === "account" ? "Request a Wholesale Account" : "Ask the Wholesale Team"), /*#__PURE__*/React.createElement("p", {
      className: "wop-intro"
    }, path === "account" ? "Tell us about your business. The wholesale team reviews every request and replies by email." : "Ask about pricing, terms, or ordering. We reply within one business day."), /*#__PURE__*/React.createElement("p", {
      className: "ent-alt"
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "mail",
      size: 16
    }), /*#__PURE__*/React.createElement("span", null, "Prefer email? Write to ", /*#__PURE__*/React.createElement("a", {
      href: "mailto:" + h.email
    }, h.email), ".")), /*#__PURE__*/React.createElement("div", {
      className: "ent-path"
    }, /*#__PURE__*/React.createElement(SegmentedControl, {
      options: [{
        value: "account",
        label: "Request an Account"
      }, {
        value: "question",
        label: "Ask a Question"
      }],
      value: path,
      onChange: setPath,
      fullWidth: true
    })), path === "account" && /*#__PURE__*/React.createElement("div", {
      className: "ent-next"
    }, /*#__PURE__*/React.createElement("h2", {
      className: "wop-h3"
    }, "What Happens Next"), /*#__PURE__*/React.createElement("ol", {
      className: "ent-steps"
    }, /*#__PURE__*/React.createElement("li", null, "The wholesale team reviews your request and recommends pricing and payment terms."), /*#__PURE__*/React.createElement("li", null, "We email you an application form to complete."), /*#__PURE__*/React.createElement("li", null, "Once the account is approved, you get an account number and a link to sign in.")), /*#__PURE__*/React.createElement("p", {
      className: "wop-caption"
    }, "There’s no card or bank information on this form.")), /*#__PURE__*/React.createElement("form", {
      className: "ent-request-form",
      onSubmit: submit,
      noValidate: true
    }, /*#__PURE__*/React.createElement("p", {
      className: "wop-caption"
    }, "Fields marked * are required."), errCount > 0 && /*#__PURE__*/React.createElement("div", {
      className: "ent-summary",
      role: "alert"
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "error",
      size: 20
    }), /*#__PURE__*/React.createElement("p", null, errCount === 1 ? "One field needs" : errCount + " fields need", " your attention before you send.")), /*#__PURE__*/React.createElement("fieldset", {
      className: "ent-fs"
    }, /*#__PURE__*/React.createElement("legend", {
      className: "wop-h3"
    }, path === "account" ? "Your Business" : "About You"), /*#__PURE__*/React.createElement(Input, {
      id: "rq-contact",
      label: "Your name *",
      autoComplete: "name",
      value: f.contact,
      onChange: set("contact"),
      error: errors.contact
    }), /*#__PURE__*/React.createElement(Input, {
      id: "rq-business",
      label: path === "account" ? "Business or organization name *" : "Business or organization *",
      autoComplete: "organization",
      value: f.business,
      onChange: set("business"),
      error: errors.business
    }), path === "account" && /*#__PURE__*/React.createElement("div", {
      className: "ent-field"
    }, /*#__PURE__*/React.createElement("span", {
      className: "db-label ent-legend"
    }, "Kind of business *"), /*#__PURE__*/React.createElement(Radio, {
      name: "rq-type",
      value: f.type,
      onChange: v => setF(Object.assign({}, f, {
        type: v
      })),
      options: [{
        value: "library",
        label: "Library"
      }, {
        value: "school",
        label: "School"
      }, {
        value: "bookstore",
        label: "Bookstore"
      }, {
        value: "other",
        label: "Other business"
      }],
      className: "ent-radio-row"
    }), errors.type && /*#__PURE__*/React.createElement("p", {
      className: "ent-err"
    }, errors.type)), /*#__PURE__*/React.createElement("div", {
      className: "ent-row2"
    }, /*#__PURE__*/React.createElement(Input, {
      id: "rq-email",
      label: "Email *",
      type: "email",
      autoComplete: "email",
      value: f.email,
      onChange: set("email"),
      error: errors.email
    }), /*#__PURE__*/React.createElement(Input, {
      id: "rq-phone",
      label: path === "account" ? "Phone *" : "Phone",
      type: "tel",
      autoComplete: "tel",
      value: f.phone,
      onChange: set("phone"),
      error: errors.phone
    })), path === "account" && /*#__PURE__*/React.createElement(Input, {
      id: "rq-web",
      label: "Website",
      hint: "Optional. Helps the team review your request.",
      value: f.website,
      onChange: set("website")
    })), path === "account" && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("fieldset", {
      className: "ent-fs"
    }, /*#__PURE__*/React.createElement("legend", {
      className: "wop-h3"
    }, "Store or Organization Address"), /*#__PURE__*/React.createElement(Address, {
      prefix: "store",
      value: f.store,
      onChange: setAddr("store"),
      errors: errors
    })), /*#__PURE__*/React.createElement("fieldset", {
      className: "ent-fs"
    }, /*#__PURE__*/React.createElement("legend", {
      className: "wop-h3"
    }, "What You’d Like to Order"), /*#__PURE__*/React.createElement("div", {
      className: "ent-field"
    }, /*#__PURE__*/React.createElement("span", {
      className: "db-label ent-legend"
    }, "Catalogs"), /*#__PURE__*/React.createElement(Radio, {
      name: "rq-brands",
      value: f.brands,
      onChange: v => setF(Object.assign({}, f, {
        brands: v
      })),
      options: [{
        value: "sm",
        label: "Shadow Mountain"
      }, {
        value: "db",
        label: "Deseret Book"
      }, {
        value: "both",
        label: "Both"
      }],
      className: "ent-radio-row"
    })), /*#__PURE__*/React.createElement(Input, {
      id: "rq-note",
      label: "Anything else we should know?",
      hint: "Optional. For example, how many branches or schools you order for.",
      multiline: true,
      rows: 3,
      value: f.note,
      onChange: set("note")
    })), /*#__PURE__*/React.createElement("div", {
      className: "ent-more"
    }, /*#__PURE__*/React.createElement(Accordion, {
      headingLevel: "h2",
      items: [{
        title: "Add more details now (optional)",
        content: /*#__PURE__*/React.createElement("div", {
          className: "ent-more-in"
        }, /*#__PURE__*/React.createElement("p", {
          className: "wop-caption"
        }, "The wholesale team collects these with your application. Adding them now can speed up the review."), /*#__PURE__*/React.createElement("h3", {
          className: "ent-sub"
        }, "Billing address"), /*#__PURE__*/React.createElement(Checkbox, {
          label: "Same as the store address",
          checked: f.billingSame,
          onChange: set("billingSame")
        }), !f.billingSame && /*#__PURE__*/React.createElement(Address, {
          prefix: "billing",
          value: f.billing,
          onChange: setAddr("billing"),
          errors: errors
        }), /*#__PURE__*/React.createElement("h3", {
          className: "ent-sub"
        }, "Shipping address"), /*#__PURE__*/React.createElement(Checkbox, {
          label: "Same as the store address",
          checked: f.shippingSame,
          onChange: set("shippingSame")
        }), !f.shippingSame && /*#__PURE__*/React.createElement(Address, {
          prefix: "shipping",
          value: f.shipping,
          onChange: setAddr("shipping"),
          errors: errors
        }), /*#__PURE__*/React.createElement(Input, {
          id: "rq-tax",
          label: "Tax exemption number",
          value: f.taxId,
          onChange: set("taxId"),
          hint: "Wholesale orders are tax-free with a valid exemption."
        }), /*#__PURE__*/React.createElement("div", {
          className: "ent-field"
        }, /*#__PURE__*/React.createElement("span", {
          className: "db-label ent-legend"
        }, "Resale certificate"), /*#__PURE__*/React.createElement("label", {
          className: "ent-upload"
        }, /*#__PURE__*/React.createElement("input", {
          type: "file",
          accept: ".pdf,.jpg,.jpeg,.png",
          onChange: e => setF(Object.assign({}, f, {
            cert: e.target.files && e.target.files[0] ? e.target.files[0].name : null
          }))
        }), /*#__PURE__*/React.createElement(Icon, {
          name: "upload_file",
          size: 20
        }), /*#__PURE__*/React.createElement("span", null, f.cert ? f.cert : "Upload a PDF or photo"))), /*#__PURE__*/React.createElement(Select, {
          id: "rq-backorder",
          label: "When an item is out of stock",
          value: f.backorder,
          onChange: set("backorder"),
          options: [{
            value: "weekly",
            label: "Backorder it and check weekly"
          }, {
            value: "daily",
            label: "Backorder it and check daily"
          }, {
            value: "biweekly",
            label: "Backorder it and check every two weeks"
          }, {
            value: "none",
            label: "Don’t backorder; remove it from the order"
          }]
        }), /*#__PURE__*/React.createElement(Select, {
          id: "rq-heard",
          label: "How did you hear about wholesale ordering?",
          value: f.heard,
          onChange: set("heard"),
          options: [{
            value: "",
            label: "Choose"
          }, {
            value: "rep",
            label: "The wholesale team"
          }, {
            value: "edelweiss",
            label: "Edelweiss"
          }, {
            value: "tradeshow",
            label: "A trade show"
          }, {
            value: "web",
            label: "deseretbook.com or shadowmountain.com"
          }, {
            value: "other",
            label: "Other"
          }]
        }))
      }]
    }))), path === "question" && /*#__PURE__*/React.createElement("fieldset", {
      className: "ent-fs"
    }, /*#__PURE__*/React.createElement("legend", {
      className: "wop-h3"
    }, "Your Question"), /*#__PURE__*/React.createElement(Select, {
      id: "rq-topic",
      label: "Topic *",
      value: f.topic,
      onChange: set("topic"),
      options: [{
        value: "",
        label: "Choose a topic"
      }, {
        value: "pricing",
        label: "Wholesale pricing and discounts"
      }, {
        value: "terms",
        label: "Payment terms"
      }, {
        value: "apply",
        label: "Applying for an account"
      }, {
        value: "catalog",
        label: "Titles and availability"
      }, {
        value: "other",
        label: "Something else"
      }]
    }), errors.topic && /*#__PURE__*/React.createElement("p", {
      className: "ent-err"
    }, errors.topic), /*#__PURE__*/React.createElement(Input, {
      id: "rq-msg",
      label: "Question *",
      multiline: true,
      rows: 5,
      value: f.message,
      onChange: set("message"),
      error: errors.message
    })), /*#__PURE__*/React.createElement("div", {
      className: "ent-submit"
    }, /*#__PURE__*/React.createElement(Button, {
      type: "submit",
      variant: "primary",
      size: "lg",
      iconAfter: "send"
    }, path === "account" ? "Send Request" : "Send Question"), /*#__PURE__*/React.createElement("p", {
      className: "wop-caption"
    }, "Prefer to talk? Call ", h.phone, ", ", h.hours, "."))));
  }
  window.WOP_SCREENS = window.WOP_SCREENS || {};
  window.WOP_SCREENS.welcome = {
    render: Welcome,
    shell: "public"
  };
  window.WOP_SCREENS["sign-in"] = {
    render: SignIn,
    shell: "public"
  };
  window.WOP_SCREENS.request = {
    render: Request,
    shell: "public"
  };
})();
})();
