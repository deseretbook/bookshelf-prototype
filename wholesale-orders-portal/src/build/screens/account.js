/* BUILT from src/screens/account.jsx by tools/build.js. Edit the source, then rebuild. */
(function () {
/* Account (AM4, AM5, AM6, AM7): details and pricing, backorder preference, addresses, who can sign in, payment,
   notifications and sign out. Routes: #/account/<section> (#/account alone opens Account Details, and on phones shows the
   menu); the old #/account?s=<id> still works. Layout and navigation copy the Improved eComm account page (.acp-*):
   a Pearl side card with the avatar, the grouped pill navigation and Sign Out, the section in the two columns beside it.
   Users and roles aren't managed here: one account email is shared by everyone who orders, and permissions are set up
   natively in Shopify (Wholesale Briefing, Dec 16).
   Changes made here live in the prototype's store under acc_* keys, per brand account. */
(function () {
  const DS = window.DeseretBookDesignSystem_609afa || {};
  const {
    Button,
    IconButton,
    Icon,
    Dialog,
    Input,
    Select,
    Switch
  } = DS;
  const {
    useState,
    useEffect
  } = React;
  const W = () => window.WOP;
  const UI = () => window.WOPUI;
  const BACKORDER = [{
    value: "daily",
    label: "Accept backorders, checked daily"
  }, {
    value: "weekly",
    label: "Accept backorders, checked weekly"
  }, {
    value: "biweekly",
    label: "Accept backorders, checked every two weeks"
  }, {
    value: "none",
    label: "Don’t accept backorders"
  }];
  const STATES = ["AZ", "CA", "CO", "ID", "MT", "NV", "NM", "OR", "TX", "UT", "WA", "WY"];
  const SECTIONS = [["details", "Account Details"], ["addresses", "Addresses"], ["signin", "Who Can Sign In"], ["payment", "Payment"], ["notifications", "Notifications"]];
  /* Account navigation items, in the Improved eComm style. The account sections come first; Orders and Saved Drafts open
     their own pages, so they sit last, after a divider, with an arrow on the right. */
  const NAV = [{
    id: "details",
    label: "Account Information",
    icon: "person"
  }, {
    id: "addresses",
    label: "Addresses",
    icon: "location_on"
  }, {
    id: "payment",
    label: "Payment",
    icon: "credit_card"
  }, {
    id: "signin",
    label: "Who Can Sign In",
    icon: "group"
  }, {
    id: "notifications",
    label: "Notifications",
    icon: "notifications"
  }];
  const NAV_OUT = [{
    id: "orders",
    label: "Orders",
    icon: "package_2",
    href: "#/orders"
  }, {
    id: "drafts",
    label: "Saved Drafts",
    icon: "edit_note",
    href: "#/drafts"
  }];

  /* Per-brand value kept in the store under key k. */
  const getB = (k, d) => {
    const w = W(),
      v = (w.get()[k] || {})[w.brand()];
    return v === undefined ? d : v;
  };
  const setB = (k, v) => {
    const w = W(),
      o = Object.assign({}, w.get()[k]);
    o[w.brand()] = v;
    w.set({
      [k]: o
    });
  };
  function pct(n) {
    return Math.round(n * 100) + "%";
  }
  function Section({
    id,
    title,
    intro,
    action,
    children
  }) {
    return /*#__PURE__*/React.createElement("section", {
      className: "acc-sec",
      id: "acc-" + id,
      "aria-labelledby": "acc-h-" + id
    }, /*#__PURE__*/React.createElement("div", {
      className: "acc-sec-head"
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h1", {
      className: "wop-h1 acc-title",
      id: "acc-h-" + id
    }, title), intro && /*#__PURE__*/React.createElement("p", {
      className: "wop-caption acc-intro"
    }, intro)), action), children);
  }
  function Details() {
    const w = W(),
      a = w.account(),
      R = w.data.RULES,
      brand = w.brand();
    const back = getB("acc_backorder", a.backorder.indexOf("daily") > -1 ? "daily" : "weekly");
    const rules = brand === "sm" ? [["Shadow Mountain titles", pct(Math.max(R.sm, a.type === "Library" ? R.library : 0)) + " off list"], ["Deseret Book products, when you turn them on", pct(a.type === "Library" ? R.library : R.db) + " off list"], ["Sale and clearance titles", "Up to 60% off list"]] : [["Deseret Book products", pct(R.dbKey) + " off list"], ["Journals and other select categories", pct(R.dbCategory) + " off list"], ["Shadow Mountain titles", pct(R.sm) + " off list"], ["Sale and clearance titles", "Up to 65% off list"]];
    return /*#__PURE__*/React.createElement(Section, {
      id: "details",
      title: "Account Details",
      intro: "Your account number, pricing, and terms come from your wholesale agreement. To change them, contact the wholesale team."
    }, /*#__PURE__*/React.createElement("div", {
      className: "acc-cols"
    }, /*#__PURE__*/React.createElement("div", {
      className: "wop-panel"
    }, /*#__PURE__*/React.createElement("dl", {
      className: "wop-dl acc-dl"
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("dt", null, "Account"), /*#__PURE__*/React.createElement("dd", null, a.name)), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("dt", null, "Account number"), /*#__PURE__*/React.createElement("dd", null, a.number)), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("dt", null, "Account type"), /*#__PURE__*/React.createElement("dd", null, a.type)), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("dt", null, "Ordering portal"), /*#__PURE__*/React.createElement("dd", null, brand === "sm" ? "Shadow Mountain (wholesale.shadowmountain.com)" : "Deseret Book (wholesale.deseretbook.com)")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("dt", null, "Payment"), /*#__PURE__*/React.createElement("dd", null, w.hasTerms() ? a.terms + " terms approved. You’re invoiced when your order ships." : "Card at checkout. You can apply for Net 30 terms.")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("dt", null, "Order minimum"), /*#__PURE__*/React.createElement("dd", null, w.money(a.minimum), " per order", w.splitShip() ? ". Orders split across several addresses count together." : ".")))), /*#__PURE__*/React.createElement("div", {
      className: "wop-panel"
    }, /*#__PURE__*/React.createElement("h3", {
      className: "wop-h3"
    }, "Your Pricing: ", a.tier), /*#__PURE__*/React.createElement("dl", {
      className: "acc-rules"
    }, rules.map(([k, v]) => /*#__PURE__*/React.createElement("div", {
      key: k
    }, /*#__PURE__*/React.createElement("dt", null, k), /*#__PURE__*/React.createElement("dd", null, v)))), /*#__PURE__*/React.createElement("p", {
      className: "wop-caption"
    }, "When two discounts apply to a title, you get the greater one. Wholesale orders are tax-exempt."))), /*#__PURE__*/React.createElement("div", {
      className: "wop-panel acc-back"
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h3", {
      className: "wop-h3"
    }, "Backorders"), /*#__PURE__*/React.createElement("p", {
      className: "wop-caption"
    }, "Your account’s rule for titles that are out of stock. Orders don’t ship in parts: an order with a backordered title ships when it arrives. Backorders older than 90 days are canceled.")), /*#__PURE__*/React.createElement(Select, {
      label: "Backorder preference",
      value: back,
      options: BACKORDER,
      onChange: e => {
        setB("acc_backorder", e.target.value);
        w.toast({
          tone: "success",
          message: "Backorder preference saved"
        });
      }
    })));
  }
  function Addresses() {
    const w = W(),
      a = w.account();
    const added = getB("acc_addresses", []);
    const list = a.shipTo.concat(added);
    const [open, setOpen] = useState(false);
    const [f, setF] = useState({
      label: "",
      street: "",
      city: "",
      state: "UT",
      zip: ""
    });
    const [err, setErr] = useState({});
    const set = k => e => setF(Object.assign({}, f, {
      [k]: e.target.value
    }));
    const save = () => {
      const e = {};
      if (!f.label.trim()) e.label = "Enter a name for this address, like North Branch.";
      if (!f.street.trim()) e.street = "Enter a street address.";
      if (!f.city.trim()) e.city = "Enter a city.";
      if (!/^\d{5}(-\d{4})?$/.test(f.zip.trim())) e.zip = "Enter a 5-digit ZIP code.";
      setErr(e);
      if (Object.keys(e).length) return;
      setB("acc_addresses", added.concat({
        id: "a" + Date.now(),
        label: f.label.trim(),
        line: f.street.trim() + ", " + f.city.trim() + ", " + f.state + " " + f.zip.trim(),
        added: true
      }));
      setOpen(false);
      setF({
        label: "",
        street: "",
        city: "",
        state: "UT",
        zip: ""
      });
      w.toast({
        tone: "success",
        message: "Address added"
      });
    };
    return /*#__PURE__*/React.createElement(Section, {
      id: "addresses",
      title: "Addresses",
      intro: w.splitShip() ? "Ship-to addresses show at checkout, where you can send one order to several of them." : "Choose a ship-to address at checkout. To ship to several addresses, place one order for each.",
      action: /*#__PURE__*/React.createElement(Button, {
        variant: "secondary",
        icon: "add",
        onClick: () => {
          setErr({});
          setOpen(true);
        }
      }, "Add Address")
    }, /*#__PURE__*/React.createElement("ul", {
      className: "acc-addr"
    }, list.map((x, i) => /*#__PURE__*/React.createElement("li", {
      key: x.id,
      className: "wop-panel"
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "location_on",
      size: 20
    }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("strong", null, x.label), /*#__PURE__*/React.createElement("span", null, x.line), i === 0 && /*#__PURE__*/React.createElement("span", {
      className: "acc-pill"
    }, "DEFAULT")), x.added && /*#__PURE__*/React.createElement(IconButton, {
      icon: "delete",
      label: "Remove " + x.label,
      variant: "ghost",
      size: "sm",
      onClick: () => setB("acc_addresses", added.filter(y => y.id !== x.id))
    }))), /*#__PURE__*/React.createElement("li", {
      className: "wop-panel acc-bill"
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "receipt_long",
      size: 20
    }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("strong", null, "Bill to"), /*#__PURE__*/React.createElement("span", null, a.billTo), /*#__PURE__*/React.createElement("span", {
      className: "wop-muted"
    }, "To change your billing address, ", /*#__PURE__*/React.createElement("a", {
      href: "#/help"
    }, "contact the wholesale team"), ".")))), /*#__PURE__*/React.createElement(Dialog, {
      open: open,
      onClose: () => setOpen(false),
      title: "Add a Ship-To Address",
      size: "md",
      footer: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Button, {
        variant: "secondary",
        onClick: () => setOpen(false)
      }, "Cancel"), /*#__PURE__*/React.createElement(Button, {
        variant: "primary",
        onClick: save
      }, "Save Address"))
    }, /*#__PURE__*/React.createElement("div", {
      className: "acc-form"
    }, /*#__PURE__*/React.createElement(Input, {
      label: "Address name",
      hint: "How it shows at checkout, like Main Library or North Branch.",
      value: f.label,
      onChange: set("label"),
      error: err.label
    }), /*#__PURE__*/React.createElement(Input, {
      label: "Street address",
      value: f.street,
      onChange: set("street"),
      error: err.street,
      autoComplete: "address-line1"
    }), /*#__PURE__*/React.createElement("div", {
      className: "acc-row3"
    }, /*#__PURE__*/React.createElement(Input, {
      label: "City",
      value: f.city,
      onChange: set("city"),
      error: err.city,
      autoComplete: "address-level2"
    }), /*#__PURE__*/React.createElement(Select, {
      label: "State",
      value: f.state,
      options: STATES,
      onChange: set("state")
    }), /*#__PURE__*/React.createElement(Input, {
      label: "ZIP code",
      value: f.zip,
      onChange: set("zip"),
      error: err.zip,
      inputMode: "numeric",
      autoComplete: "postal-code"
    })))));
  }

  /* Who can sign in: one shared account email, sign-in by emailed link or code. */
  function SignInAccess() {
    const w = W(),
      a = w.account();
    return /*#__PURE__*/React.createElement(Section, {
      id: "signin",
      title: "Who Can Sign In",
      intro: "Everyone at your business signs in with the same account email."
    }, /*#__PURE__*/React.createElement("div", {
      className: "wop-panel acc-access"
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "mail",
      size: 24
    }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("p", {
      className: "acc-access-label"
    }, "ACCOUNT EMAIL"), /*#__PURE__*/React.createElement("p", {
      className: "acc-access-email"
    }, a.buyer.email), /*#__PURE__*/React.createElement("p", {
      className: "wop-caption"
    }, "To sign in, enter this email and we send a sign-in link and a 6-digit code to it. Anyone with access to this inbox can sign in and order, so a librarian and a secretary can share the account without separate logins."), /*#__PURE__*/React.createElement("p", {
      className: "wop-caption"
    }, "To use a different email for the account, ", /*#__PURE__*/React.createElement("a", {
      href: "#/help"
    }, "contact the wholesale team"), "."))));
  }
  function Payment() {
    const w = W(),
      a = w.account();
    const terms = w.hasTerms();
    const [open, setOpen] = useState(false);
    return /*#__PURE__*/React.createElement(Section, {
      id: "payment",
      title: "Payment",
      intro: terms ? "Invoices are emailed when orders ship." : "You pay by card when you check out."
    }, terms ? /*#__PURE__*/React.createElement("div", {
      className: "acc-cols"
    }, /*#__PURE__*/React.createElement("div", {
      className: "wop-panel acc-pay"
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "receipt_long",
      size: 24
    }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h3", {
      className: "wop-h3"
    }, a.terms, " Terms Approved"), /*#__PURE__*/React.createElement("p", {
      className: "wop-caption"
    }, "Choose Net 30 terms at checkout and we email an invoice when the order ships. Pay it within 30 days by ACH, by check, or by card through the link in the invoice email."), /*#__PURE__*/React.createElement("p", {
      className: "wop-caption"
    }, "Invoices go to: ", a.billTo))), /*#__PURE__*/React.createElement("div", {
      className: "wop-panel acc-pay"
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "credit_card",
      size: 24
    }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h3", {
      className: "wop-h3"
    }, "Card at Checkout"), /*#__PURE__*/React.createElement("p", {
      className: "wop-caption"
    }, "You can still pay an order by card at checkout. An order placed on terms can’t be paid by card at checkout afterward; use the link in its invoice."), /*#__PURE__*/React.createElement("p", {
      className: "wop-caption"
    }, "Questions about an invoice? ", /*#__PURE__*/React.createElement("a", {
      href: "#/help?topic=billing"
    }, "Ask the wholesale team"), ".")))) : /*#__PURE__*/React.createElement("div", {
      className: "wop-panel acc-pay acc-pay-wide"
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "credit_card",
      size: 24
    }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h3", {
      className: "wop-h3"
    }, "You Pay by Card at Checkout"), /*#__PURE__*/React.createElement("p", {
      className: "wop-caption"
    }, "New accounts pay by card. After your first order, you can apply for Net 30 terms so orders are invoiced when they ship and paid by ACH, check, or card."), /*#__PURE__*/React.createElement(Button, {
      variant: "secondary",
      icon: "description",
      onClick: () => setOpen(true)
    }, "Apply for Net 30 Terms"))), /*#__PURE__*/React.createElement(Dialog, {
      open: open,
      onClose: () => setOpen(false),
      title: "Apply for Net 30 Terms",
      size: "md",
      footer: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Button, {
        variant: "secondary",
        onClick: () => setOpen(false)
      }, "Cancel"), /*#__PURE__*/React.createElement(Button, {
        variant: "primary",
        icon: "send",
        onClick: () => {
          setOpen(false);
          w.toast({
            tone: "success",
            message: "Application requested. Watch for an email from the wholesale team."
          });
        }
      }, "Request the Application"))
    }, /*#__PURE__*/React.createElement("ol", {
      className: "acc-steps"
    }, /*#__PURE__*/React.createElement("li", null, "The wholesale team emails you a credit application."), /*#__PURE__*/React.createElement("li", null, "You complete it and send it back. It no longer asks for Social Security or bank account numbers."), /*#__PURE__*/React.createElement("li", null, "Finance reviews it and sets your terms on the account. You’ll get an email when Net 30 is available at checkout."))));
  }
  function Notifications() {
    const w = W();
    const n = getB("acc_notify", {
      confirm: true,
      ship: true,
      invoices: true,
      releases: true,
      promos: false
    });
    const tog = k => e => {
      setB("acc_notify", Object.assign({}, n, {
        [k]: e.target.checked
      }));
    };
    return /*#__PURE__*/React.createElement(Section, {
      id: "notifications",
      title: "Notifications",
      intro: "Emails go to " + w.account().buyer.email + "."
    }, /*#__PURE__*/React.createElement("div", {
      className: "wop-panel acc-notify"
    }, /*#__PURE__*/React.createElement(Switch, {
      label: "Order confirmations",
      checked: n.confirm,
      onChange: tog("confirm")
    }), /*#__PURE__*/React.createElement(Switch, {
      label: "Shipping and tracking updates, with the packing slip",
      checked: n.ship,
      onChange: tog("ship")
    }), /*#__PURE__*/React.createElement(Switch, {
      label: "Invoices",
      checked: n.invoices !== false,
      onChange: tog("invoices")
    }), /*#__PURE__*/React.createElement(Switch, {
      label: "New releases and announcements",
      checked: n.releases,
      onChange: tog("releases")
    }), /*#__PURE__*/React.createElement(Switch, {
      label: "Promotions and trade-show pricing",
      checked: n.promos,
      onChange: tog("promos")
    })));
  }
  function AcctNav({
    cur,
    onPick
  }) {
    const item = n => /*#__PURE__*/React.createElement("button", {
      key: n.id,
      type: "button",
      className: "acp-it" + (cur === n.id ? " on" : "") + (n.href ? " acp-out" : ""),
      "aria-current": cur === n.id ? "page" : undefined,
      onClick: () => onPick(n)
    }, /*#__PURE__*/React.createElement("span", {
      className: "acp-icw"
    }, /*#__PURE__*/React.createElement(Icon, {
      name: n.icon,
      size: 20,
      weight: 400,
      className: "acp-ic acp-ic-o"
    }), /*#__PURE__*/React.createElement(Icon, {
      name: n.icon,
      size: 20,
      weight: 400,
      filled: true,
      className: "acp-ic acp-ic-f"
    })), /*#__PURE__*/React.createElement("span", {
      className: "acp-lb"
    }, n.label), n.href && /*#__PURE__*/React.createElement(Icon, {
      name: "arrow_outward",
      size: 18,
      weight: 400,
      className: "acp-ic acp-go hf-skip",
      "aria-hidden": "true"
    }));
    return /*#__PURE__*/React.createElement("nav", {
      className: "acp-nav",
      "aria-label": "Account sections"
    }, /*#__PURE__*/React.createElement("div", {
      className: "acp-grp",
      role: "group",
      "aria-label": "Account"
    }, /*#__PURE__*/React.createElement("span", {
      className: "acp-eb"
    }, "ACCOUNT"), NAV.map(item)), /*#__PURE__*/React.createElement("div", {
      className: "acp-grp acp-grp-out",
      role: "group",
      "aria-label": "Orders and drafts"
    }, NAV_OUT.map(item)));
  }
  function Account({
    route
  }) {
    const w = W();
    UI().useWop();
    const a = w.account();
    /* Phones (below 640px): #/account is the menu alone; a section opens full screen with a back arrow. */
    const [mob, setMob] = useState(() => !!(window.matchMedia && window.matchMedia("(max-width:639px)").matches));
    useEffect(() => {
      if (!window.matchMedia) return;
      const mq = window.matchMedia("(max-width:639px)"),
        on = () => setMob(mq.matches);
      on();
      mq.addEventListener ? mq.addEventListener("change", on) : mq.addListener(on);
      return () => {
        mq.removeEventListener ? mq.removeEventListener("change", on) : mq.removeListener(on);
      };
    }, []);
    const asked = route.parts[1] || route.q.s || "";
    const sec = SECTIONS.some(([id]) => id === asked) ? asked : "details";
    const root = !route.parts[1] && !route.q.s;
    const signOut = () => {
      w.set({
        signedIn: false
      });
      w.go("#/");
    };
    const pick = n => w.go(n.href || "#/account/" + n.id);
    const initials = (a.buyer.first[0] + a.buyer.last[0]).toUpperCase();
    const body = {
      details: /*#__PURE__*/React.createElement(Details, null),
      addresses: /*#__PURE__*/React.createElement(Addresses, null),
      signin: /*#__PURE__*/React.createElement(SignInAccess, null),
      payment: /*#__PURE__*/React.createElement(Payment, null),
      notifications: /*#__PURE__*/React.createElement(Notifications, null)
    }[sec];
    return /*#__PURE__*/React.createElement("main", {
      className: "acp " + (root ? "is-root" : "is-sec"),
      id: "main",
      "data-screen-label": "My Account"
    }, /*#__PURE__*/React.createElement("aside", {
      className: "acp-side",
      "aria-label": "My account"
    }, /*#__PURE__*/React.createElement("div", {
      className: "acct-id"
    }, /*#__PURE__*/React.createElement("span", {
      className: "acct-av",
      "aria-hidden": "true"
    }, initials), /*#__PURE__*/React.createElement("span", {
      className: "acct-meta"
    }, /*#__PURE__*/React.createElement("strong", null, a.buyer.first, " ", a.buyer.last), /*#__PURE__*/React.createElement("span", null, a.name, " · #", a.number))), /*#__PURE__*/React.createElement(AcctNav, {
      cur: root && mob ? null : sec,
      onPick: pick
    }), /*#__PURE__*/React.createElement("button", {
      type: "button",
      className: "btn-out acct-signout",
      onClick: signOut
    }, "Sign out")), /*#__PURE__*/React.createElement("div", {
      className: "acp-main"
    }, /*#__PURE__*/React.createElement("div", {
      className: "acp-back-bar"
    }, /*#__PURE__*/React.createElement(Button, {
      className: "acp-back",
      variant: "ghost",
      size: "sm",
      icon: "arrow_back",
      onClick: () => w.go("#/account")
    }, "My Account")), body));
  }
  window.WOP_SCREENS.account = {
    render: Account,
    shell: "app"
  };
})();
})();
