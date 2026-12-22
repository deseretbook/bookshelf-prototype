/* Test pages for UserTesting (DBD-45 Bookshelf gifting ad, DBD-46 Temple Open House page).
   One artifact, four links: the version is picked by ?test=gift-a | gift-b | temple-a | temple-b on the artifact link
   (kept in sessionStorage for the visit, so a reload or an in-page link keeps the version). With no parameter nothing here runs
   and the prototype is the normal Improved eComm site.
   In a test version: no Tweaks panel and no device frame (the real, responsive page), and the "Mock ..." chips are hidden so testers
   see the page as it would ship. Add &labels=1 to the link to show the chips again (for the team).
   - gift-a / gift-b: the homepage hero is the ad under test; both tap through to the same gifting page (#/info/gift-a-subscription).
   - temple-a / temple-b: the homepage hero is the open house entry; A is the full Temple Open House page, B is the same hero plus
     Temple products only (see TempleOpenHouse in footer-pages-feature.js). */
(function () {
  var KEY = "db-test-version";
  var m = /[?&]test=(gift|temple|ad)-(a|b)\b/i.exec(location.search), id = m ? (m[1] + "-" + m[2]).toLowerCase() : null;
  var labels = /[?&]labels=1\b/.test(location.search);
  try { if (id) sessionStorage.setItem(KEY, id + (labels ? "+labels" : "")); else { var s = sessionStorage.getItem(KEY) || ""; var mm = /^(gift|temple|ad)-(a|b)(\+labels)?$/.exec(s); if (mm) { id = mm[1] + "-" + mm[2]; labels = !!mm[3]; } } } catch (e) {}
  if (window.DB_TEST_FORCE) id = window.DB_TEST_FORCE;   /* each published test artifact bakes in its version (the viewer drops the link's query string) */
  if (!id) return;
  var kind = id.split("-")[0], v = id.split("-")[1];
  window.DB_TEST = { id: id, kind: kind, v: v, labels: labels };
  window.DB_FRAME = true;   /* no Tweaks panel, no device frame */
  var root = document.documentElement;
  root.classList.add("db-test", "db-test-" + kind, "db-test-" + id);
  if (labels) root.classList.add("db-test-labels");

  var h = React.createElement;
  var DS = function () { return window.DeseretBookDesignSystem_609afa || {}; };
  var GIFT = "#/info/gift-a-subscription", TEMPLE = "#/info/temple-open-house";

  /* ---- Gifting ad: version A is the current homepage hero, version B says what the recipient gets ---- */
  var COVERS = ["PR00001662", "P5043081", "PR00001380", "P6087437"];
  function cover(i) {
    var D = window.DB_DATA, p; try { p = D && D.byId(COVERS[i]); } catch (e) { p = null; }
    var u = p && p.img && p.img[0]; return u ? (window.RES ? window.RES(u) : u) : "";
  }
  function Logo() { return h("span", { className: "tp-logo", role: "img", "aria-label": "Bookshelf PLUS" }); }
  function giftCard(term, i) {
    return h("div", { className: "tp-card tp-card-" + i, "aria-hidden": "true" },
      h("span", { className: "tp-card-mark" }),
      h("span", { className: "tp-card-t" }, "Press play on a great read"),
      h("span", { className: "tp-card-term" }, term));
  }
  function GiftHero(props) {
    var Button = DS().Button, go = props.go, b = v === "b";
    var open = function () { go(GIFT); };
    if (!b) return h("section", { className: "tp-hero tp-gift-img", "data-screen-label": "Homepage hero, gifting ad A", onClick: open, role: "link", tabIndex: 0, onKeyDown: function (e) { if (e.key === "Enter") open(); } },
      h("picture", null,
        h("source", { media: "(min-width: 900px)", srcSet: "assets/bookshelf-gift/ad-a-desktop.jpg" }),
        h("img", { src: "assets/bookshelf-gift/ad-a-mobile.jpg", alt: "Can’t pick one book? Gift them all. Bookshelf+ gift subscriptions. Shop now.", decoding: "async" })));
    return h("section", { className: "tp-hero tp-gift tp-gift-" + v, "data-screen-label": "Homepage hero, gifting ad " + v.toUpperCase(), onClick: open },
      h("div", { className: "tp-in" },
        h("div", { className: "tp-copy" },
          h(Logo),
          
          h("h1", { className: "tp-h" }, b ? "Give 4000+ Gospel & Clean Fiction Audiobooks and eBooks" : "Can’t pick one book? Gift them all."),
          h(Button, { size: "md", className: b ? "tp-gift-cta" : undefined, onClick: function (e) { e.stopPropagation(); open(); } }, b ? "Gift Now" : "Shop Now"),
          b ? h("p", { className: "tp-sub tp-sub-after" }, "3, 6, 12 months gift subscriptions now available.") : null),
        b
          ? null
          : h("div", { className: "tp-art tp-art-a", "aria-hidden": "true" }, giftCard("6 months", 0), giftCard("12 months", 1))));
  }

  /* ---- Temple Open House: the homepage entry (hero), the same for both versions ---- */
  function TempleHero(props) {
    var Button = DS().Button, go = props.go;
    var open = function () { go(TEMPLE); };
    return h("section", { className: "tp-hero tp-temple", "data-screen-label": "Homepage hero, Temple Open House", onClick: open },
      h("div", { className: "tp-t-bg", "aria-hidden": "true" }),
      h("div", { className: "tp-in" },
        h("div", { className: "tp-copy" },
          h("span", { className: "tp-kick" }, "Salt Lake Temple Open House"),
          h("h1", { className: "tp-h" }, "See Him. Know Him. Live Like Him."),
          h("p", { className: "tp-sub" }, "Let this moment draw you closer to Christ, from April 5 to October 1, 2027."),
          h(Button, { size: "md", onClick: function (e) { e.stopPropagation(); open(); } }, "Explore the open house"))));
  }

  /* ---- Gift guide (DBD-47): A = the guide page (varied section layouts), B = a standard gifts listing page, same products ---- */
  var GG = "assets/img/gift/", GIFTPAGE = "#/info/christmas-gift-guide";
  var G_SECTIONS = [
    { id: "women", eye: "For her", blurb: "A scripture tote with a little style, a necklace with a reminder, a book she has been waiting on.", t: "Thoughtful Gifts for the Women in Your Life", layout: "split", img: "women", cat: "church-resources_scriptures_scripture-totes", ids: ["P6087552", "6001459", "P6087437", "6016730"] },
    { id: "men", eye: "For him", blurb: "Short, thoughtful reads and journals for the man who is always learning.", t: "Gifts to Inspire the Men in Your Life", layout: "stack", img: "men", cat: "books_gospel-voices", ids: ["PR00001477", "PR00001860", "P6018191", "P6053198"] },
    { id: "min", eye: "Small gifts, big heart", blurb: "A little something says a lot. Find small, thoughtful gifts to share with the people you minister to, your neighbors and friends.", t: "Heartfelt Gifts for Those You Minister To", layout: "tiles", cat: "games-puzzles", tiles: [["P6027265", "min-joy"], ["6087246", "min-puzzle"], ["5180010", "min-christus"], ["6091385", null]] },
    { id: "teens", eye: "For teens", blurb: "Stories and books that help young women and men build their faith.", t: "Faith-Building Gifts for Young Women and Men", layout: "split rev", img: "teens", cat: "books_fiction_teen-fiction", ids: ["6073624", "6054221", "P6054216", "6087108"] },
    { id: "kids", eye: "For kids", blurb: "Scripture stories and games that help Primary-age kids love the gospel.", t: "Gifts to Help Primary Kids Love the Gospel", layout: "rail", img: "kids", cat: "books_childrens-books", ids: ["6097197", "PR00001705", "6089743", "6096268", "5201866", "6073642"] },
    { id: "family", eye: "For the family", blurb: "Games, puzzles and stories that turn a quiet evening into a tradition.", t: "Gifts to Bring the Whole Family Together", layout: "mosaic", img: "family", cat: "games-puzzles", ids: ["6091852", "6099041", "6058448"] }
  ];
  function gp(id) { try { return window.DB_DATA.byId(id); } catch (e) { return null; } }
  function gimg(p) { var u = p && p.img && p.img[0]; return u ? (window.RES ? window.RES(u) : u) : ""; }
  function money(n) { return "$" + (Math.round(n * 100) / 100).toFixed(2); }
  function gname(p) { return p.t.replace(/\s*\([^)]*\)\s*$/, ""); }
  function gprice(p) { return money(p.price) + (p.priceHigh && p.priceHigh > p.price ? " – " + money(p.priceHigh) : ""); }
  function GTile(go, p, cls) {
    return h("a", { key: p.id, className: "gg-t " + (cls || ""), href: "#/p/" + p.id, onClick: function (e) { e.preventDefault(); go("#/p/" + p.id); } },
      h("span", { className: "gg-ti" }, h("img", { src: gimg(p), alt: "", loading: "lazy", decoding: "async" })),
      h("span", { className: "gg-tx" }, h("span", { className: "gg-tn" }, gname(p)), h("span", { className: "gg-tp" }, gprice(p))));
  }
  /* Product blocks use the site's own ProductCard (the same one the PLP and the wishlist use) */
  function GCard(go, add, p, layout) {
    var PC = typeof ProductCard !== "undefined" ? ProductCard : null;
    if (!PC) return GTile(go, p, "gg-t-sq");
    return h(PC, { key: p.id, p: p, layout: layout, onOpen: function (pid) { go("#/p/" + pid); }, onAdd: add || function () {} });
  }
  function GHead(go, sec) {
    var D = window.DB_DATA, Button = DS().Button;
    return h("div", { className: "gg-hd" }, h("div", { className: "gg-hd-t" }, sec.eye ? h("span", { className: "db-eyebrow gg-eb" }, sec.eye) : null, h("h2", { className: "gg-h2" }, sec.t), sec.blurb ? h("p", { className: "gg-blurb" }, sec.blurb) : null),
      Button ? h(Button, { variant: "secondary", size: "sm", onClick: function () { go("#/c/" + sec.cat); } }, "Shop all " + (D && D.catName ? D.catName(sec.cat).toLowerCase() : "")) : null);
  }
  function GHero(props) {
    var Button = DS().Button;
    return h("section", { className: "gg-hero" + (props.home ? " gg-hero-home" : ""), "data-screen-label": props.home ? "Homepage hero, Christmas Gift Guide" : "Christmas Gift Guide hero", onClick: props.home ? props.onShop : undefined },
      h("div", { className: "gg-hero-t" },
        h("h1", { className: "gg-h1" }, "Christmas Gift Guide"),
        h(Button, { size: "md", onClick: function (e) { e.stopPropagation(); props.onShop(); } }, "Shop Gifts")),
      h("div", { className: "gg-hero-i", "aria-hidden": "true" }, h("img", { src: GG + "hero-family.jpg", alt: "", decoding: "async" })));
  }
  function GiftGuide(props) {
    var go = props.go, add = props.add;
    React.useEffect(function () { window.scrollTo(0, 0); }, []);
    var secs = G_SECTIONS.map(function (sec) {
      var ps = (sec.ids || []).map(gp).filter(Boolean);
      var banner = sec.img ? h("div", { className: "gg-bn" }, h("img", { src: GG + sec.img + ".jpg", alt: "", loading: "lazy", decoding: "async" })) : null;
      var body;
      if (sec.layout.indexOf("split") === 0 || sec.layout === "stack") {
        body = h("div", { className: "gg-stack" }, GHead(go, sec), banner, h("div", { className: "gg-grid4" }, ps.map(function (p) { return GCard(go, add, p); })));
      } else if (sec.layout === "rail") {
        body = h("div", { className: "gg-stack" }, GHead(go, sec), banner, h("div", { className: "gg-rail" }, ps.map(function (p) { return GCard(go, add, p); })));
      } else if (sec.layout === "mosaic") {
        body = h("div", { className: "gg-mosaic" }, GHead(go, sec), h("div", { className: "gg-mo" }, banner, h("div", { className: "gg-mo-l" }, ps.map(function (p) { return GTile(go, p, "gg-t-row"); }))));
      } else {
        var SC = DS().SubcategoryCard;
        body = h("div", { className: "gg-stack" }, GHead(go, sec), h("ul", { className: "gg-tiles" }, sec.tiles.map(function (t) {
          var p = gp(t[0]); if (!p) return null;
          return h("li", { key: p.id }, SC ? h(SC, { image: t[1] ? GG + t[1] + ".jpg" : gimg(p), label: gname(p), href: "#/p/" + p.id, onClick: function (e) { if (e && e.preventDefault) e.preventDefault(); go("#/p/" + p.id); } }) : null);
        })));
      }
      return h("section", { key: sec.id, id: "gg-" + sec.id, className: "gg-sec gg-sec-" + sec.id }, body);
    });
    var CATS = [["women", "For Her", "women"], ["men", "For Him", "men"], ["min", "Ministering", "min-joy"], ["teens", "Teens", "teens"], ["kids", "Kids", "kids"], ["family", "Family", "family"]];
    var bsp = h("section", { key: "ad-bsp", className: "gg-sec gg-sec-ad" }, h("a", { className: "gg-ad gg-ad-bsp", href: GIFT, onClick: function (e) { e.preventDefault(); go(GIFT); } },
      h("p", null, "Give over 4,000 audiobooks & eBooks.", h("br"), "A Bookshelf+ gift subscription keeps on giving."), h("img", { src: "assets/bookshelfplus.svg", alt: "Bookshelf+" })));
    var tmp = h("section", { key: "ad-temple", className: "gg-sec gg-sec-ad" }, h("a", { className: "gg-ad gg-ad-temple", href: TEMPLE, onClick: function (e) { e.preventDefault(); go(TEMPLE); } },
      h("span", { className: "gg-ad-k" }, "Salt Lake Temple Open House"), h("p", null, "See Him. Know Him. Live Like Him."), h("span", { className: "gg-ad-c" }, "Explore the open house")));
    secs.splice(5, 0, tmp); secs.splice(2, 0, bsp);
    var jump = function (id) { return function (e) { e.preventDefault(); var el = document.getElementById("gg-" + id); if (el) el.scrollIntoView({ behavior: "smooth", block: "start" }); }; };
    return h("main", { className: "gg gg2", "data-screen-label": "Christmas Gift Guide" },
      h("h1", { className: "gg-sr" }, "Gift Guide"),
      h("section", { className: "gg-intro" }, h("div", { className: "gg-bn" }, h("img", { src: GG + "hero-family.jpg", alt: "", decoding: "async" })),
        h("div", { className: "gg-intro-t" }, h("h2", { className: "gg-h2" }, "Give Something Worth Keeping"), h("p", null, "Choose a gift they\u2019ll reach for again and again. Find the one that feels like them, for every person on your list."))),
      h("section", { className: "gg-cats", "aria-label": "Browse by recipient" },
        h("ul", { className: "gg-cat-list" }, CATS.map(function (c) {
          var SC = DS().SubcategoryCard;
          return h("li", { key: c[0] }, SC ? h(SC, { image: GG + c[2] + ".jpg", label: c[1], href: "#gg-" + c[0], onClick: jump(c[0]) }) : h("a", { href: "#gg-" + c[0], onClick: jump(c[0]) }, c[1]));
        }))),
      secs);
  }
  function GiftShop(props) {
    React.useEffect(function () { window.scrollTo(0, 0); }, []);
    var seen = {}, products = [];
    G_SECTIONS.forEach(function (sec) { (sec.ids || (sec.tiles || []).map(function (t) { return t[0]; })).forEach(function (id) { var p = gp(id); if (p && !seen[p.id]) { seen[p.id] = 1; products.push(p); } }); });
    return h("main", { className: "gg-shop", "data-screen-label": "Gifts, product listing" },
      h(window.PLP.Page, { id: "all-categories", go: props.go, add: props.add, custom: { title: "Gifts", intro: "Find a gift for everyone on your list.", products: products } }));
  }
  window.DBGiftPages = { Guide: GiftGuide, Shop: GiftShop };

  /* Homepage entry for the gift test: the Christmas Gift Guide hero, the same for both versions */
  function GiftHome(props) { return h(GHero, { home: true, onShop: function () { props.go(GIFTPAGE); } }); }

  window.DBTestHero = function (props) { return kind === "gift" ? h(GiftHome, props) : kind === "ad" ? h(GiftHero, props) : h(TempleHero, props); };   /* "ad" = the Bookshelf gifting ad test (DBD-45), A and B */
})();
