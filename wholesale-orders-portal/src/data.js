/* Wholesale Orders Portal: sample data for the prototype (window.WOP_DATA).
   Products, names, authors, list prices and covers come from the Improved eComm prototype's catalog (deseretbook.com names).
   Which titles are Shadow Mountain (pub "sm") and which are Deseret Book (pub "db") is a prototype assumption to review.
   Accounts, orders, stock and the help phone number are invented placeholders.
   The wholesale catalog holds only wholesale-eligible items (about 3,400 ISBNs), almost all books: it is not the full
   deseretbook.com catalog (Wholesale Briefing, Dec 16). */
(function () {
  var C = function (id) { return "assets/covers/" + id + ".jpg"; };

  /* pub: sm | db. group: fiction | children | gospel | scripture | journals | gifts. Journals use the 50% product-category rule.
     stock: units the warehouse can release now; eta: expected date when stock is 0. release: publication date. */
  var products = [
    { id: "PR00001543", t: "Silent Strike (Luke Steele, Book 3)", by: "Traci Hunter Abramson", list: 32.99, fmt: "Hardcover", pub: "sm", group: "fiction", release: "2026-12-01", stock: 240, season: ["Holiday"] },
    { id: "6017019", t: "The Candy Shop War Complete Boxed Set", by: "Brandon Mull", list: 44.99, fmt: "Paperback", pub: "sm", group: "children", release: "2025-10-07", stock: 86, season: ["Holiday"], clearance: 0.6 },
    { id: "P5068623", t: "Seeking Persephone (The Lancaster Family, Book 1)", by: "Sarah M. Eden", list: 17.99, fmt: "Paperback", pub: "sm", group: "fiction", release: "2024-04-02", stock: 310 },
    { id: "P5043081", t: "Courting Miss Lancaster (The Lancaster Family, Book 2)", by: "Sarah M. Eden", list: 15.99, fmt: "Paperback", pub: "sm", group: "fiction", release: "2024-04-02", stock: 204 },
    { id: "P5183500", t: "Romancing Daphne (The Lancaster Family, Book 3)", by: "Sarah M. Eden", list: 17.99, fmt: "Paperback", pub: "sm", group: "fiction", release: "2024-08-06", stock: 0, eta: "2027-01-12" },
    { id: "P5197705", t: "Loving Lieutenant Lancaster (The Lancaster Family, Book 4)", by: "Sarah M. Eden", list: 16.99, fmt: "Paperback", pub: "sm", group: "fiction", release: "2025-02-04", stock: 150 },
    { id: "P5258117", t: "Charming Artemis (The Lancaster Family Book 5 & The Jonquil Brothers Book 7)", by: "Sarah M. Eden", list: 18.99, fmt: "Paperback", pub: "sm", group: "fiction", release: "2025-06-03", stock: 18 },
    { id: "6073624", t: "Wendy's Ever After", by: "Julie Wright", list: 19.99, fmt: "Hardcover", pub: "sm", group: "fiction", release: "2026-09-02", stock: 132, season: ["Back to School"] },
    { id: "P6054216", t: "Casters and Crowns (Casters & Crowns Book 1)", by: "Elizabeth Lowham", list: 18.99, fmt: "Hardcover", pub: "sm", group: "fiction", release: "2025-05-06", stock: 64 },
    { id: "6054221", t: "The Art of Us", by: "Julie Wright", list: 19.99, fmt: "Hardcover", pub: "sm", group: "fiction", release: "2024-10-01", stock: 40, clearance: 0.6 },
    { id: "P6087437", t: "Love in a Mist (The Gents, Book 5)", by: "Sarah M. Eden", list: 17.99, fmt: "Paperback", pub: "sm", group: "fiction", release: "2026-11-04", stock: 280 },
    { id: "P5226193", t: "The Heart of a Vicar (The Jonquil Brothers, Book 6)", by: "Sarah M. Eden", list: 16.99, fmt: "Paperback", pub: "sm", group: "fiction", release: "2023-09-05", stock: 95 },
    { id: "P6001424", t: "Lily of the Valley (The Gents, Book 2)", by: "Sarah M. Eden", list: 16.99, fmt: "Paperback", pub: "sm", group: "fiction", release: "2024-02-06", stock: 120 },
    { id: "P6027265", t: "Christmas at Falstone Castle", by: "Sarah M. Eden", list: 12.99, fmt: "Paperback", pub: "sm", group: "fiction", release: "2025-10-07", stock: 75, season: ["Christmas"] },
    { id: "PR00001671", t: "Spy Sisters Versus Snake Ten-Fangs", by: "Alan Markham", list: 18.99, fmt: "Hardcover", pub: "sm", group: "children", release: "2026-10-07", stock: 160, season: ["Summer Reading"] },
    { id: "PR00001045", t: "Forever Ripley", by: "McCall Hoyle", list: 18.99, fmt: "Hardcover", pub: "sm", group: "children", release: "2026-03-03", stock: 110, season: ["Summer Reading"] },
    { id: "PR815", t: "The Invincible List of Lani Li", by: "Veeda Bybee", list: 18.99, fmt: "Hardcover", pub: "sm", group: "children", release: "2025-08-05", stock: 72, season: ["Back to School"] },
    { id: "PR00001104", t: "War of the Wasteland (Janitors School of Garbage, Book 3)", by: "Tyler Whitesides", list: 18.99, fmt: "Hardcover", pub: "sm", group: "children", release: "2026-11-18", stock: 0, eta: "2027-01-06" },

    { id: "PR00001860", t: "Learning the Great Fundamentals", by: "Dallin H. Oaks", list: 25.99, fmt: "Hardcover", pub: "db", group: "gospel", release: "2026-10-07", stock: 420 },
    { id: "PR00001662", t: "Words Matter", by: "Ronald A. Rasband", list: 18.99, fmt: "Hardcover", pub: "db", group: "gospel", release: "2026-09-02", stock: 180 },
    { id: "P5232737", t: "The Divine Gift of Forgiveness", by: "Neil L. Andersen", list: 8.99, fmt: "Paperback", pub: "db", group: "gospel", release: "2019-09-03", stock: 260 },
    { id: "P3941679", t: "The Infinite Atonement", by: "Tad R. Callister", list: 12.99, fmt: "Hardcover", pub: "db", group: "gospel", release: "2000-09-01", stock: 140 },
    { id: "PR00001661", t: "Direct Messages: Words from God's Prophets to You", by: "Various", list: 14.99, fmt: "Paperback", pub: "db", group: "gospel", release: "2026-08-05", stock: 96 },
    { id: "PR00001477", t: "Learning to Listen: Principles for Personal Revelation", by: "Dale G. Renlund", list: 12.99, fmt: "Paperback", pub: "db", group: "gospel", release: "2026-04-07", stock: 210 },
    { id: "6080309", t: "Expressions of Jesus", by: "Various", list: 59.00, fmt: "Hardcover", pub: "db", group: "gospel", release: "2025-11-04", stock: 22, season: ["Christmas"] },
    { id: "6089743", t: "Doctrine and Covenants Scripture Stories", by: "Various", list: 5.50, fmt: "Paperback", pub: "db", group: "children", release: "2024-12-03", stock: 500 },
    { id: "PR00001705", t: "Waiting with Wonder: An Advent Storybook", by: "Josh and Sarah Sabey", list: 24.99, fmt: "Hardcover", pub: "db", group: "children", release: "2025-10-07", stock: 58, season: ["Christmas"], clearance: 0.65 },
    { id: "6097197", t: "Mighty Kids: An Interactive Graphic Novel of the New Testament", by: "Shannon Foster", list: 27.99, fmt: "Spiral-bound", pub: "db", group: "children", release: "2026-12-02", stock: 300, season: ["New Church Year"] },
    { id: "5212882", t: "The Book of Mormon Legacy Edition", by: "Deseret Book", list: 49.99, fmt: "Hardcover", pub: "db", group: "scripture", release: "2023-10-03", stock: 48, season: ["Baptism", "Missionary"] },
    { id: "5254477", t: "And These Words Scripture Study Journal", by: "Emily Belle Freeman", list: 24.99, fmt: "Hardcover", pub: "db", group: "journals", release: "2022-11-01", stock: 130, season: ["New Church Year"] },
    { id: "6020732", t: "The Book of Mormon, Journal Edition, Aqua Floral (Lined)", by: "Deseret Book", list: 24.99, fmt: "Hardcover", pub: "db", group: "journals", release: "2024-01-09", stock: 210 },
    { id: "5230632", t: "The Old Testament, Journal Edition, Green Floral (Lined)", by: "Deseret Book", list: 27.99, fmt: "Hardcover", pub: "db", group: "journals", release: "2025-11-04", stock: 340, season: ["New Church Year"] },
    { id: "5255079", t: "The Old Testament, Journal Edition, Patterned Unlined (No Index)", by: "Deseret Book", list: 19.99, fmt: "Paperback", pub: "db", group: "journals", release: "2025-11-04", stock: 0, eta: "2027-01-20" },
    { id: "5034652", t: "The Book of Mormon, Regular Paperback", by: "The Church of Jesus Christ of Latter-day Saints", list: 4.00, fmt: "Paperback", pub: "db", group: "scripture", release: "2013-03-01", stock: 900, season: ["Missionary"] }
  ];
  products.forEach(function (p) { p.img = C(p.id); });

  /* Pricing rules from the requirements (AM5). The buyer gets the greater of the two discounts that apply. */
  var RULES = {
    sm: 0.45, smNonReturnable: 0.50,
    db: 0.40, dbNonReturnable: 0.45, dbCategory: 0.50, dbKey: 0.45, dbKeyNonReturnable: 0.47,
    library: 0.40, distributor: 0.50
  };

  /* One sample buyer per brand. Admins flag each account as Shadow Mountain or Deseret Book (AM1). */
  var accounts = {
    sm: {
      brand: "sm", name: "Juniper Ridge Library District", type: "Library", number: "SM-204816",
      buyer: { first: "Ellen", last: "Marsh", email: "emarsh@juniperridgelibrary.org", role: "Buyer and approver" },
      tier: "Shadow Mountain 45%", tierKey: "sm", terms: "Net 30", backorder: "Accept backorders, checked weekly",
      shipTo: [
        { id: "main", label: "Main Library", line: "410 Aspen Way, Heber City, UT 84032" },
        { id: "north", label: "North Branch", line: "88 Mill Road, Kamas, UT 84036" },
        { id: "south", label: "South Branch", line: "1220 Canyon View Drive, Midway, UT 84049" }
      ],
      billTo: "Accounts Payable, 410 Aspen Way, Heber City, UT 84032",
      minimum: 250, users: 3
    },
    db: {
      brand: "db", name: "Canyon Road Books", type: "Independent bookstore", number: "DB-118402",
      buyer: { first: "Marcus", last: "Hale", email: "marcus@canyonroadbooks.com", role: "Buyer and approver" },
      tier: "Key Account 45%", tierKey: "dbKey", terms: "Net 30", backorder: "Accept backorders, checked weekly",
      shipTo: [
        { id: "store", label: "Store", line: "27 North Main Street, Spanish Fork, UT 84660" }
      ],
      billTo: "Canyon Road Books, 27 North Main Street, Spanish Fork, UT 84660",
      minimum: 250, users: 2
    }
  };

  /* Recent orders for the buyer home and order history. status: placed | processing | shipped | delivered | backordered */
  var orders = {
    sm: [
      { id: "W-100482", po: "JRLD-2026-118", date: "2026-12-09", status: "shipped", total: 612.40, items: 46, tracking: "1Z 999 AA1 01 2345 6784", shipTo: "Main Library" },
      { id: "W-100455", po: "JRLD-2026-112", date: "2026-11-21", status: "delivered", total: 388.15, items: 28, shipTo: "North Branch" },
      { id: "W-100431", po: "JRLD-2026-104", date: "2026-11-03", status: "backordered", total: 254.90, items: 19, shipTo: "South Branch", note: "2 titles on backorder" }
    ],
    db: [
      { id: "W-100488", po: "CRB-1217", date: "2026-12-11", status: "processing", total: 1284.60, items: 92, shipTo: "Store" },
      { id: "W-100461", po: "CRB-1188", date: "2026-11-24", status: "delivered", total: 942.35, items: 64, shipTo: "Store" },
      { id: "W-100417", po: "CRB-1142", date: "2026-10-30", status: "delivered", total: 716.20, items: 51, shipTo: "Store" }
    ]
  };

  var drafts = {
    sm: [{ id: "D-311", name: "Spring 2027 branch replenishment", items: 34, updated: "2026-12-14", total: 486.80 }],
    db: [{ id: "D-318", name: "January reorder", items: 58, updated: "2026-12-15", total: 902.10 }, { id: "D-302", name: "Easter display", items: 22, updated: "2026-12-02", total: 311.60 }]
  };

  var help = {
    phone: "(801) 555-0142", /* placeholder until the call center number is confirmed */
    email: "wholesale.orders@deseretbook.com",
    hours: "Monday to Friday, 8 a.m. to 5 p.m. MT"
  };

  var announcements = {
    sm: { title: "Spring 2027 Catalog Is Here", body: "Browse the new Shadow Mountain frontlist for spring, with titles shipping from February.", cta: "SEE NEW RELEASES", by: "wholesale team" },
    db: { title: "New Church Year Titles Are In Stock", body: "Journals, study guides, and scripture stories for 2027 are ready to ship.", cta: "SEE NEW RELEASES", by: "wholesale team" }
  };

  window.WOP_DATA = { products: products, RULES: RULES, accounts: accounts, orders: orders, drafts: drafts, help: help, announcements: announcements };
})();
