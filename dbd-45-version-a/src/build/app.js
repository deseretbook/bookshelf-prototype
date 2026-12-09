/* SOURCE OF TRUTH: edit this file directly. Originally compiled from .jsx sources that are now stale (archived in archive/stale-jsx/). See src/build/README.md. */
/* catalog */
/* Real Deseret Book product data + image URLs (deseretbook.com / images.deseretbook.io) */
(function () {
  const IB = "assets/img/pim/";
  const FB = IB; /* same CDN host: plytix-backed assets serve from images.deseretbook.io too */
  const I = (p) => IB + p;
  const F = (p) => FB + p;
  const dbl = (n) => n + "/" + n;

  const SS_IMG = [I("4f/cf/c6/69/69c6cf4fe1d7ade0a65677a5/" + dbl("6088361_HERO_Silent-Strike_HARDBACK.jpg")), I("4c/cf/c6/69/69c6cf4ce1d7ade0a65677a3/" + dbl("6088361_FEATURE_Silent-Strike_HARDBACK_FLAP1.jpg")), I("4d/cf/c6/69/69c6cf4de1d7ade0a65677a4/" + dbl("6088361_FEATURE_Silent-Strike_HARDBACK_FLAP2.jpg")), I("n035.jpg"), I("4a/cf/c6/69/69c6cf4ae1d7ade0a65677a2/" + dbl("6088361_BACK_Silent-Strike_HARDBACK.jpg")), I("91/1f/4c/6a/6a4c1f911a4cf7e9be57409e/" + dbl("6088361_PRODGALLERY_SILENT-STRIKE-LUKE-STEEL-BOOK-3_UP.jpg"))];
  const SS = { t: "Silent Strike (Luke Steele, Book 3)", by: "Abramson, Traci Hunter", r: 5, rc: 18, cat: "books_fiction_mystery-and-suspense", parent: "PR00001543" };
  const VARIANTS = [
    Object.assign({ id: "6088361", price: 32.99, fmt: "Hardcover", img: SS_IMG }, SS),
    Object.assign({ id: "PR00001543-EB", price: 27.99, fmt: "eBook", digital: true, img: [SS_IMG[0]] }, SS),
    Object.assign({ id: "PR00001543-AB", price: 29.99, fmt: "Audiobook (Digital)", digital: true, img: [SS_IMG[0]] }, SS)
  ];
  const P = [
    { id: "PR00001543", t: "Silent Strike (Luke Steele, Book 3)", by: "Abramson, Traci Hunter", price: 27.99, priceHigh: 32.99, r: 5, rc: 18, cat: "books_fiction_mystery-and-suspense", fmt: "Hardcover", release: "2026-12-01",
      formats: ["6088361", "PR00001543-EB", "PR00001543-AB"], img: SS_IMG,
      d: "A military aide to the president and an FBI agent follow a trail of Cold War secrets from Washington to Eastern Europe." },
    { id: "6017019", t: "The Candy Shop War Complete Boxed Set", by: "Mull, Brandon", price: 15.00, r: 4.8, rc: 176, cat: "books_fiction_teen-fiction", also: ["books_childrens-books"], fmt: "Paperback",
      img: [I("n041.jpg")],
      d: "All three Candy Shop War novels in one boxed set. Clearance price, while supplies last." },
    { id: "5254477", t: "And These Words Scripture Study Journal", by: "Deseret Book", price: 6.25, r: 4.1, rc: 58, cat: "church-resources_scriptures_scripture-journal-editions", fmt: "Hardcover",
      img: [I("n140.jpg"), I("n170.jpg")],
      d: "A guided journal for daily scripture study, with prompts and room to write." },
    { id: "5212882", t: "The Book of Mormon Legacy Edition", by: "Deseret Book", price: 49.99, r: 5.0, rc: 91, cat: "church-resources_scriptures", fmt: "Hardcover",
      img: [I("n163.jpg"), I("n082.jpg")],
      d: "A keepsake edition of the Book of Mormon, printed on heavier stock with wide margins." },
    { id: "6070661", t: "The Love of God (18x22 Framed Canvas Print)", by: "Deseret Book", price: 114.50, r: 3.9, rc: 24, cat: "home_fine-art", fmt: "Framed Canvas Print", size: "18\" x 22\"",
      img: [I("n155.jpg"), I("n159.jpg")],
      d: "Canvas print in a wood frame, ready to hang. Half off during clearance." },
    { id: "5255079", t: "The Old Testament, Journal Edition, Patterned Unlined", by: "Deseret Book", price: 5.00, r: 4.6, rc: 143, cat: "church-resources_scriptures_scripture-journal-editions", fmt: "Paperback",
      img: [I("26/3f/16/69/69163f26c97833c19f56bead/" + dbl("5255079_HERO_OLD-TESTAMENT-JOURNAL-EDITION-PATTERNED-UNLINED.jpg")), I("29/3f/16/69/69163f29b4b73250f42334e9/" + dbl("5255079_PRODGALLERY_OLD-TESTAMENT-JOURNAL-EDITION-PATTERNED-UNLINED.jpg"))],
      d: "Wide unlined margins for notes and sketches. No index." },
    { id: "6024672", t: "Cable Knit Blessing Blanket", by: "Deseret Book", price: 6.25, r: 4.3, rc: 67, cat: "baptism", fmt: "Knit Cotton",
      img: [I("n146.jpg")],
      d: "A soft cable-knit blanket for a blessing day keepsake." },
    { id: "6095538", t: "Seeking Persephone (Movie Tie-in Edition)", by: "Eden, Sarah M.", price: 18.99, r: 4.8, rc: 214, cat: "books_fiction_romance", fmt: "Paperback",
      img: [I("63/79/6b/6a/6a6b7963aecf6cfadd773d25/" + dbl("6095538_HERO_SEEKING-PERSEPHONE-MOVIE-TIE-IN-EDITION_PAPERBACK_1.jpg")), I("7b/22/d9/69/69d9227b974f08152f873bca/" + dbl("5068623_HERO_SEEKING-PERSEPHONE.jpg"))],
      d: "The movie tie-in edition of Sarah M. Eden\u2019s beloved Regency romance. Persephone Lancaster marries a stranger to save her family \u2014 and finds a quiet, guarded man who needs her more than he knows." },
    { id: "P5068623", t: "Seeking Persephone (The Lancaster Family, Book 1)", by: "Eden, Sarah M.", price: 11.99, priceHigh: 17.99, r: 4.2, rc: 386, cat: "books_fiction_romance", fmt: "Paperback",
      img: [I("7b/22/d9/69/69d9227b974f08152f873bca/" + dbl("5068623_HERO_SEEKING-PERSEPHONE.jpg")), I("fe/21/d9/69/69d921fe778e76271e56f640/" + dbl("5068623_FEATURE_SEEKING-PERSEPHONE_INTERIOR1.jpg"))],
      d: "Book one of the Lancaster Family series. A marriage of convenience becomes something neither of them expected." },
    { id: "P5043081", t: "Courting Miss Lancaster (The Lancaster Family, Book 2)", by: "Eden, Sarah M.", price: 11.99, priceHigh: 15.99, r: 3.9, rc: 241, cat: "books_fiction_romance", fmt: "Paperback",
      img: [I("97/1d/d9/69/69d91d972877f3aacd15491d/" + dbl("5043081_HERO_COURTING-MISS-LANCASTER.jpg")), I("a1/1d/d9/69/69d91da1eabe6d00111fdaf4/" + dbl("5043081_FEATURE_COURTING-MISS-LANCASTER_INTERIOR1.jpg"))],
      d: "Athena Lancaster wants a romantic suitor. Her guardian asks his closest friend to help her find one \u2014 a plan with one obvious flaw." },
    { id: "P5183500", t: "Romancing Daphne (The Lancaster Family, Book 3)", by: "Eden, Sarah M.", price: 9.99, priceHigh: 17.99, r: 4.6, rc: 178, cat: "books_fiction_romance", fmt: "Paperback",
      img: [I("n024.jpg")],
      d: "The quietest Lancaster sister steps into a London season she never wanted." },
    { id: "P5197705", t: "Loving Lieutenant Lancaster (The Lancaster Family, Book 4)", by: "Eden, Sarah M.", price: 9.99, priceHigh: 16.99, r: 5, rc: 143, cat: "books_fiction_romance", fmt: "Paperback",
      img: [I("b2/23/d9/69/69d923b24ad2ea64df99c5f3/" + dbl("5197705_HERO_LOVING-LIEUTENANT-LANCASTER.jpg"))],
      d: "A soldier returns from war to a woman who remembers who he was before." },
    { id: "P5258117", t: "Charming Artemis (The Lancaster Family, Book 5)", by: "Eden, Sarah M.", price: 9.99, priceHigh: 18.99, r: 4.4, rc: 132, cat: "books_fiction_romance", fmt: "Paperback",
      img: [I("d9/1b/d9/69/69d91bd9b9ba62fc50204cd0/" + dbl("5258117_HERO_CHARMING-ARTEMIS.jpg"))],
      d: "The last Lancaster sister and the Jonquil brother who has always exasperated her." },
    { id: "PR00001380", t: "Every Beat After", by: "Various", price: 18.99, priceHigh: 32.99, r: 3.7, rc: 27, cat: "books_fiction_romance", fmt: "Paperback", release: "2026-11-04",
      img: [I("n049.jpg"), I("29/b8/ca/69/69cab829eff20acca1da5cf9/" + dbl("6087090_FEATURE_EVERY-BEAT-AFTER_PAPERBACK_INTERIOR1.jpg"))],
      d: "A new release for the reader who needs a steady hour." },
    { id: "6073624", t: "Wendy\u2019s Ever After", by: "Wright, Julie", price: 19.99, r: 4.5, cat: "books_fiction_teen-fiction", fmt: "Hardcover",
      img: [I("10/71/3f/68/683f7110096dff25dda260d2/" + dbl("6073624_HERO_WENDYS-EVER-AFTER_HARDBACK.jpg"))],
      d: "Wendy Darling is grown, and her days are full of balls and social calls, but Neverland still pulls at her. A Junior Library Guild Gold Standard Selection from Shadow Mountain. 272 pages." },
    { id: "P6054216", t: "Casters and Crowns (Casters & Crowns Book 1)", by: "Lowham, Elizabeth", price: 12.99, priceHigh: 26.99, r: 5.0, cat: "books_fiction_teen-fiction", fmt: "Hardcover",
      img: [I("n177.jpg")],
      d: "Cursed after failed peace talks with the most dangerous Caster in the realm, Crown Princess Aria turns to the charming Baron Reeves for help before the curse runs its hundred days. 384 pages." },
    { id: "6054221", t: "The Art of Us", by: "Wright, Julie", price: 19.99, cat: "books_fiction_teen-fiction", fmt: "Hardcover",
      img: [I("n101.jpg")],
      d: "High school senior Ireland Raine is keeping a secret: she\u2019s homeless. When Kal Ellis asks her out and they team up on the school mural, both of them have something to hide. A Junior Library Guild Gold Standard Selection. 272 pages." },
    { id: "PR00001397", t: "The Duke\u2019s Bargain", by: "Various", price: 18.99, priceHigh: 32.99, r: 4.9, rc: 31, cat: "books_fiction_romance", fmt: "Paperback",
      img: [I("n168.jpg")],
      d: "A bargain struck in good faith, and the season that tests it." },
    { id: "P5244938", t: "Forget Me Not (The Gents, Book 1)", by: "Eden, Sarah M.", price: 9.99, priceHigh: 17.99, r: 4.5, rc: 96, cat: "books_fiction_romance", fmt: "Paperback",
      img: [I("3c/44/0b/6a/6a0b443c186a973efff1c49c/" + dbl("5244938_HERO_FORGET-ME-NOT_PAPERBACK.jpg"))],
      d: "The first of the Gents \u2014 friends bound by school, scandal, and loyalty." },
    { id: "P6001424", t: "Lily of the Valley (The Gents, Book 2)", by: "Eden, Sarah M.", price: 9.99, priceHigh: 17.99, r: 4.1, rc: 84, cat: "books_fiction_romance", fmt: "Paperback",
      img: [I("27/45/0b/6a/6a0b4527ad820a67a64ae936/" + dbl("6001424_HERO_LILY-OF-THE-VALLEY_PAPERBACK.jpg"))],
      d: "Book two of the Gents." },
    { id: "P6087437", t: "Love in a Mist (The Gents, Book 5)", by: "Eden, Sarah M.", price: 17.99, priceHigh: 19.99, r: 4.7, rc: 44, cat: "books_fiction_romance", fmt: "Paperback", release: "2026-11-17",
      img: [I("80/02/0e/6a/6a0e02809a628cfe734712de/" + dbl("6087437_HERO_LOVE-IN-A-MIST_PAPERBACK.jpg"))],
      d: "Book five of the Gents." },
    { id: "P5226193", t: "The Heart of a Vicar (The Jonquil Brothers, Book 6)", by: "Eden, Sarah M.", price: 11.99, priceHigh: 17.99, r: 3.5, rc: 118, cat: "books_fiction_romance", fmt: "Paperback",
      img: [I("21/27/d9/69/69d92721d03449848d30e4e8/" + dbl("5226516_HERO_HEART-OF-A-VICAR.jpg"))],
      d: "A vicar, a childhood friend, and the version of himself he left behind." },
    { id: "P5076966", t: "Friends and Foes (The Jonquil Brothers, Book 1)", by: "Eden, Sarah M.", price: 9.99, priceHigh: 15.99, r: 4.3, rc: 165, cat: "books_fiction_romance", fmt: "Paperback",
      img: [I("01/28/d9/69/69d9280125a976d06b27952a/" + dbl("5076966_HERO_FRIENDS-AND-FOES.jpg"))],
      d: "Where the Jonquil Brothers begin." },
    { id: "P5117030", t: "As You Are (The Jonquil Brothers, Book 3)", by: "Eden, Sarah M.", price: 9.99, priceHigh: 17.99, r: 5, rc: 121, cat: "books_fiction_romance", fmt: "Paperback",
      img: [I("fd/19/d9/69/69d919fdae261ce908d615ae/" + dbl("5117030_HERO_AS-YOU-ARE-JONQUIL-BROTHERS.jpg"))],
      d: "Book three of the Jonquil Brothers." },
    { id: "P6027265", t: "Christmas at Falstone Castle", by: "Eden, Sarah M.", price: 3.99, priceHigh: 7.99, r: 4, rc: 73, cat: "books_fiction_romance", fmt: "Paperback",
      img: [I("b3/1c/d9/69/69d91cb3eabe6d00111fdac7/" + dbl("6027265_HERO_CHRISTMAS-FALSTONE-CASTLE.jpg"))],
      d: "A short Christmas visit with the Lancasters." },
    { id: "P5127561", t: "For Elise", by: "Eden, Sarah M.", price: 9.99, priceHigh: 17.99, r: 4.6, rc: 88, cat: "books_fiction_romance", fmt: "Paperback",
      img: [I("90/08/0e/6a/6a0e089008d1587f906d201b/" + dbl("5127561_HERO_FOR-ELISE_PAPERBACK.jpg"))],
      d: "A promise made years ago, kept at cost." },

    { id: "P6073551", t: "Anne Regular Scripture Tote", by: "Deseret Book", price: 39.99, r: 5.0, rc: 12, cat: "church-resources_scriptures_scripture-totes", fmt: "Vegan Leather", size: "13\" x 12\" x 5\"",
      colors: [
        { n: "Gray", sw: "var(--db-granite-deep)", img: F("n180.jpg") },
        { n: "Cream", sw: "#e9dfcc", img: F("n178.jpg") },
        { n: "Olive", sw: "#77744c", img: F("n179.jpg") },
        { n: "Pink", sw: "#dcaaa6", img: F("n181.jpg") }],
      img: [F("n184.jpg"), F("n102.jpg"), F("n027.jpg")],
      d: "Smooth vegan leather with gold accents. A spacious interior with two pockets and a leather strap pinch lock closure holds all your Church essentials. Tote dimensions: 13\"L x 12\"W x 5\"H." },
    { id: "P6096125", t: "Quad Combination Simulated Leather, Regular, Indexed (Limited Edition Color)", by: "Deseret Book", price: 79, r: 3.8, rc: 58, cat: "church-resources_scriptures_scripture-essentials", fmt: "Faux-Leather", size: "5.25\" x 7.25\"", online: true,
      colors: [
        { n: "Rosewood", sw: "#b98f92", img: I("9e/9b/03/6a/6a039b9e083e55fa84334fdb/" + dbl("6096125_PRODGALLERY_SIMULATED-LEATHER-QUAD-COMBINATION-REGULAR-ROSEWOOD_4oheo8.jpg")) },
        { n: "Teal", sw: "#79c4bd", img: I("a4/9b/03/6a/6a039ba4fbcf04ee5222ec7e/" + dbl("6096126_PRODGALLERY_SIMULATED-LEATHER-QUAD-COMBINATION-REGULAR-TEAL_8blt92.jpg")) },
        { n: "Taupe Pearl", sw: "#cdb6a4", img: I("a6/9b/03/6a/6a039ba6083e55fa84334fdd/" + dbl("6096127_PRODGALLERY_SIMULATED-LEATHER-QUAD-COMBINATION-REGULAR-TAUPE-PEARL_ybbc0g.jpg")) }],
      img: [I("7f/a3/03/6a/6a03a37ffbcf04ee5222edbf/" + dbl("P6096125_HERO_SIMULATED-LEATHER-QUAD-COMBINATION-REGULAR_exl7om.jpg")), I("a5/9b/03/6a/6a039ba5fbcf04ee5222ec7f/" + dbl("6096125_PRODGALLERY_SIMULATED-LEATHER-QUAD-COMBINATION-REGULAR-ROSEWOOD_INSIDE_hnyn87.jpg")), I("a1/9b/03/6a/6a039ba1fbcf04ee5222ec7c/" + dbl("6096126_PRODGALLERY_SIMULATED-LEATHER-QUAD-COMBINATION-REGULAR-TEAL_INSIDE_tylgkp.jpg")), I("a3/9b/03/6a/6a039ba3fbcf04ee5222ec7d/" + dbl("6096127_PRODGALLERY_SIMULATED-LEATHER-QUAD-COMBINATION-REGULAR-TAUPE-PEARL_INSIDE_imuug2.jpg")), I("db/a4/fb/69/69fba4db4d575ecc21aac7fb/" + dbl("MULTIPLE_PRODGALLERY_SIMULATED-LEATHER-QUAD-COMBINATIONS-REGULAR.jpg"))],
      d: "Limited quantities, while supplies last. These standard-size, simulated leather quadruple combination scriptures are an online exclusive, available in three limited-edition colors: Rosewood, Teal, and Taupe. Each set comes indexed for easy navigation and features gilded edges and a satin ribbon bookmark." },
    { id: "P6074927", fillImg: true, personalize: true, t: "Simulated Leather Quad Combination, Regular (Color Options)", by: "Deseret Book", price: 79, r: 4.9, rc: 402, cat: "church-resources_scriptures_scripture-essentials", fmt: "Faux-Leather", size: "5.25\" x 7.25\"",
      colors: [
        { n: "Dusty Rose", sw: "#c39ba0", gallery: [F("n115.jpg"), F("n107.jpg"), F("n120.jpg")] },
        { n: "Pacific Blue", sw: "#4d6f8c", gallery: [F("n119.jpg"), F("n116.jpg"), F("n109.jpg")] },
        { n: "Forest Green", sw: "#3f5a45", gallery: [F("n111.jpg"), F("n110.jpg")] },
        { n: "Walnut Brown", sw: "#7b5b42", gallery: [F("n117.jpg"), F("n112.jpg"), F("n114.jpg")] }],
      img: [F("n013.jpg"), F("f6/8c/b0/69/69b08cf6e18979a989b316f1/" + dbl("scriptureComparison.jpg")), F("n108.jpg"), F("n106.jpg"), F("n118.jpg")],
      d: "All four standard works in one indexed volume, in four everyday colors. Gilded edges and a satin ribbon bookmark." },
    { id: "P6079208", fillImg: true, personalize: true, t: "Simulated Leather Triple Combination, Regular (Color Options)", by: "Deseret Book", price: 45, r: 4.4, rc: 236, cat: "church-resources_scriptures_scripture-essentials", fmt: "Faux-Leather",
      colors: [
        { n: "Dusty Rose", sw: "#c39ba0", gallery: [F("n087.jpg"), F("n089.jpg")] },
        { n: "Pacific Blue", sw: "#4d6f8c", gallery: [F("n092.jpg"), F("n095.jpg")] },
        { n: "Forest Green", sw: "#3f5a45", gallery: [F("n091.jpg"), F("n088.jpg")] },
        { n: "Walnut Brown", sw: "#7b5b42", gallery: [F("n129.jpg")] }],
      img: [F("n009.jpg"), F("n090.jpg"), F("n093.jpg"), F("n094.jpg"), F("n098.jpg")],
      d: "The Book of Mormon, Doctrine and Covenants, and Pearl of Great Price in one indexed volume." },
    { id: "P6079204", fillImg: true, personalize: true, t: "Simulated Leather Holy Bible, Regular (Color Options)", by: "Deseret Book", price: 55, r: 4.2, rc: 194, cat: "church-resources_scriptures_scripture-essentials", fmt: "Faux-Leather",
      colors: [
        { n: "Dusty Rose", sw: "#c39ba0", gallery: [F("n125.jpg"), F("n126.jpg")] },
        { n: "Pacific Blue", sw: "#4d6f8c", gallery: [F("n128.jpg"), F("n105.jpg")] },
        { n: "Forest Green", sw: "#3f5a45", gallery: [F("n123.jpg")] },
        { n: "Walnut Brown", sw: "#7b5b42", gallery: [F("n130.jpg"), F("n103.jpg")] }],
      img: [F("n004.jpg"), F("n104.jpg"), F("n122.jpg"), F("n121.jpg"), F("n124.jpg"), F("n127.jpg")],
      d: "The King James Version in simulated leather, indexed, with gilded edges." },
    { id: "5111165", t: "Quad Combination, Simulated Leather, Regular, Indexed", by: "Church Distribution", price: 56, r: 5, rc: 511, cat: "church-resources_scriptures_scripture-essentials", fmt: "Faux-Leather",
      img: [F("n156.jpg"), F("n157.jpg")],
      d: "The standard black simulated leather quad, indexed." },
    { id: "P6088525", t: "Simulated Leather Quad Combination, Compact (Color Options)", by: "Deseret Book", price: 59, r: 3.6, rc: 87, cat: "church-resources_scriptures_scripture-essentials", fmt: "Faux-Leather",
      img: [F("ae/83/5d/69/695d83ae9d83b1010ade6bad/" + dbl("P6088525_HERO_SIMULATED-LEATHER-QUAD-COMBINATION-COMPACT-COLORS.jpg"))],
      d: "The compact quad, about 4.25 by 6 inches, for a bag or a coat pocket." },
    { id: "5111190", t: "Quad Combination, Genuine Leather, Regular Indexed", by: "Church Distribution", price: 66, r: 4.7, rc: 121, cat: "church-resources_scriptures_genuine-leather-scriptures", fmt: "Genuine Leather",
      img: [F("n142.jpg"), F("n141.jpg")],
      d: "Genuine leather, indexed, gilded edges \u2014 a keepsake set." },
    { id: "5111199", t: "Holy Bible, Genuine Leather, Regular, Indexed", by: "Church Distribution", price: 55, r: 4.3, rc: 143, cat: "church-resources_scriptures_genuine-leather-scriptures", fmt: "Genuine Leather",
      img: [F("n145.jpg"), F("n144.jpg")],
      d: "The King James Version in genuine leather, indexed." },
    { id: "5034651", t: "Book of Mormon, Regular, Blue", by: "Church Distribution", price: 4.5, r: 4.8, rc: 902, cat: "church-resources_scriptures_scripture-essentials", fmt: "Softcover",
      img: [F("n150.jpg")],
      d: "The softcover Book of Mormon \u2014 the copy to give away." },
    { id: "5130963", t: "Pocket-size Scripture Set", by: "Church Distribution", price: 17.5, r: 4.1, rc: 208, cat: "church-resources_scriptures_scripture-essentials", fmt: "Softcover",
      img: [F("n153.jpg")],
      d: "A pocket set for travel and for the days you carry little." },
    { id: "6020732", t: "The Book of Mormon, Journal Edition, Aqua Floral (No Index)", by: "Deseret Book", price: 24.99, r: 3.9, rc: 164, cat: "church-resources_scriptures_scripture-journal-editions", fmt: "Hardcover",
      img: [F("n152.jpg")],
      d: "Wide margins for study notes, in a hardcover journal edition." },
    { id: "5230632", t: "The Old Testament, Journal Edition, Green Floral (No Index)", by: "Deseret Book", price: 27.99, r: 4.5, rc: 62, cat: "church-resources_scriptures_scripture-journal-editions", fmt: "Hardcover",
      img: [F("eb/99/24/69/692499eb97bba44561e049ca/" + dbl("5230632_HERO_OLD-TESTAMENT-JOURNAL-EDITION_GREEN-FLORAL_.jpg"))],
      d: "The Old Testament with room to write." },
    { id: "5034652", t: "The Book of Mormon, Regular Paperback", by: "Church Distribution", price: 4, r: 4.6, rc: 640, cat: "church-resources_scriptures_scripture-essentials", fmt: "Paperback",
      img: [F("n030.jpg")],
      d: "The regular paperback edition." },

    { id: "P6026445", t: "Regular Scripture Tote Backpack", by: "Wings Bags", price: 29.99, priceHigh: 39.99, r: 5, rc: 96, cat: "church-resources_scriptures_scripture-totes", fmt: "Tote",
      img: [F("f3/19/d7/68/68d719f3fc37617729177f30/" + dbl("MULTIPLE_PRODGALLERY_REGULAR-SCRIPTURE-TOTE-BACKPACK_FRONT.jpg")), F("2f/66/b7/68/68b7662f97916ebba8a2362f/" + dbl("6079787_PRODGALLERY_REG-TOTE-LIGHT-PURPLE-BACKPACK_INSIDE.jpg"))],
      d: "A regular-size scripture tote that wears as a backpack, with a zip pocket for a pen and a recommend." },
    { id: "PR00001434", t: "Enoch Large Scripture Tote", by: "Wings Bags", price: 29.99, r: 4, rc: 41, cat: "church-resources_scriptures_scripture-totes", fmt: "Tote",
      img: [F("ce/b9/d5/68/68d5b9ce80b1eb10eb351f24/" + dbl("MULTIPLE_PRODGALLERY_ENOCH-LARGE-SCRIPTURE-TOTES_FRONT.jpg")), F("1e/66/b7/68/68b7661e97916ebba8a2362b/" + dbl("6079784_PRODGALLERY_TOTE-LG-ENOCH-BLACK_INSIDE.jpg"))],
      d: "Room for a large quad, a manual, and a notebook." },
    { id: "P6087552", t: "Regular Bow Scripture Tote", by: "Wings Bags", price: 27.99, r: 4.4, rc: 34, cat: "church-resources_scriptures_scripture-totes", fmt: "Tote",
      img: [F("5a/c3/84/69/6984c35a480b84f2b0d672af/" + dbl("P6087552_HERO_REGULAR-BOW-SCRIPTURE-TOTES.jpg")), F("6d/66/b7/68/68b7666d3e051ae44c7db673/" + dbl("6087552_PRODGALLERY_TOTE-REG-NAVY-BOW_INSIDE.jpg"))],
      d: "A regular tote with a soft bow at the handle." },
    { id: "P6085110", t: "Double Zipper with Strap Regular Scripture Tote", by: "Wings Bags", price: 37.99, priceHigh: 39.99, r: 3.8, rc: 58, cat: "church-resources_scriptures_scripture-totes", fmt: "Tote",
      img: [F("n072.jpg"), F("n056.jpg")],
      d: "Two zippered compartments and a shoulder strap." },
    { id: "6021463", t: "Blue on Blue Regular Scripture Tote", by: "Wings Bags", price: 16.99, r: 4.9, rc: 27, cat: "church-resources_scriptures_scripture-totes", fmt: "Tote",
      img: [F("n154.jpg")],
      d: "A simple regular-size tote in two blues." }
  ];

  /* Gospel Voices — page 1 of deseretbook.com/category/books/books_gospel-voices/ (Featured), in site order */
  const GVD = [
    ["PR00001860", "Learning the Great Fundamentals", "Oaks, Dallin H.", 25.99, 39.99, 5, 34, "Hardcover", "n016.jpg"],
    ["PR00001661", "Direct Messages", "Various", 11.39, 18.99, 5, 52, "Paperback", "n074.jpg"],
    ["PR00001662", "Words Matter", "Rasband, Ronald A.", 18.99, 24.99, 4, 41, "Hardcover", "n076.jpg"],
    ["6080309", "Expressions of Jesus", "Various", 59, null, 5, 46, "Hardcover", "n183.jpg"],
    ["P5232737", "The Divine Gift of Forgiveness", "Oaks, Dallin H.", 8.99, 34.99, 5, 214, "Paperback", "n096.jpg"],
    ["PR00001477", "Learning to Listen", "Various", 12.99, 24.99, 5, 63, "Paperback", "n031.jpg"],
    ["P3941679", "The Infinite Atonement", "Callister, Tad R.", 12.99, 24.99, 5, 402, "Hardcover", "n042.jpg"]
  ].map((a) => ({ id: a[0], t: a[1], by: a[2], price: a[3], priceHigh: a[4] || undefined, r: a[5], rc: a[6], cat: "books_gospel-voices", fmt: a[7], img: [I(a[8])], d: "From the Gospel Voices collection at Deseret Book." }));
  P.push.apply(P, GVD);
  const GV_ORDER = ["PR00001860", "PR00001661", "PR00001662", "5254477", "6080309", "P5232737", "PR00001477", "P3941679"];

  /* Children's Books: page 1 of deseretbook.com/category/inspire-your-child/inspire-your-child_children-s-books/, in site order. No rating where the site shows none.
     The Candy Shop War boxed set (6017019) is already in the catalog (Teen Fiction) and joins this shelf through its also list. */
  const KIDS = [
    ["PR00001671", "Spy Sisters Versus Snake Ten-Fangs", "Markham, Alan", 18.99, 24.99, 5, 1, "Hardcover", "n011.jpg", "When the world is in danger, the Spy Sisters are trained to save the day."],
    ["PR00001045", "Forever Ripley", "Hoyle, McCall", 9.99, 24.99, 4.7, 3, "Hardcover", "n113.jpg", "A middle-grade novel about an aging German Shepherd and the girl she loves."],
    ["PR815", "The Invincible List of Lani Li", "Bybee, Veeda", 18.99, 24.99, 4.7, 3, "Hardcover", "n020.jpg", "A Chinese fable inspires Lani Li to find her bravery on a band trip to London."],
    ["PR00001104", "War of the Wasteland", "Whitesides, Tyler", 18.99, 24.99, 5, 3, "Hardcover", "n052.jpg", "The Janitors School of Garbage trilogy concludes as Landon takes on the Locksmith."],
    ["6089743", "Doctrine and Covenants Scripture Stories", "Various", 5.5, null, 5, 1, "Paperback", "n018.jpg", "Illustrated stories from the Doctrine and Covenants and Church history for children."],
    ["6097197", "Mighty Kids", "Foster, Shannon", 27.99, null, 0, 0, "Spiral-bound", "n066.jpg", "Scripture stories so exciting, your kids will want to read ahead."],
    ["PR00001705", "Waiting with Wonder", "Sabey, Josh and Sarah", 5.99, 18.99, 0, 0, "Hardcover", "n028.jpg", "An Advent storybook for the four weeks before Christmas."]
  ].map((a) => ({ id: a[0], t: a[1], by: a[2], price: a[3], priceHigh: a[4] || undefined, r: a[5] || undefined, rc: a[6] || undefined, cat: "books_childrens-books", fmt: a[7], img: [I(a[8])], d: a[9] }));
  P.push.apply(P, KIDS);

  /* Bible Translations: page 1 of deseretbook.com/category/church-resources_scriptures/church-resources_scriptures_bible-translations/, in site order.
     No ratings: none are published for these. Names are the item only; cover, print size and color are details in NAMES. */
  const BIBLES = [
    ["6092179", "NKJV Thinline Holy Bible", "Thomas Nelson", 49.99, "Leathersoft", "n006.jpg", "A slim, large-print New King James Version in Thomas Nelson's Comfort Print typeface."],
    ["5243652", "NIV Value Thinline Bible", "Zondervan", 21.99, "Faux-Leather", "n037.jpg", "An affordable New International Version with the Comfort Print typeface and a presentation page."],
    ["6092167", "NLT Premium Value Thinline Bible", "Tyndale", 22.99, "Faux-Leather", "n008.jpg", "A readable, large-print New Living Translation in a slim, affordable edition."],
    ["6077926", "NLT Everyday Devotional Bible for Women", "Tyndale", 39.99, "Faux-Leather", "n019.jpg", "A year-long journey of daily devotions alongside the New Living Translation."],
    ["5259002", "KJV My Creative Holy Bible", "", 39.99, "Faux-Leather", "n021.jpg", "A King James Version journaling Bible with wide margins for notes and art."],
    ["5243647", "NIV Value Thinline Bible", "Zondervan", 19.99, "Faux-Leather", "n043.jpg", "An affordable New International Version with the Comfort Print typeface and a presentation page."],
    ["6097160", "The New Oxford Annotated Bible", "Oxford University Press", 75, "Book", "n068.jpg", "The trusted study Bible for students, professors, clergy, and general readers."],
    ["6092172", "NRSVue Holy Bible", "Zondervan", 34.99, "Leathersoft", "n033.jpg", "A compact, on-the-go New Revised Standard Version, Updated Edition."]
  ].map((a) => ({ id: a[0], t: a[1], by: a[2] || undefined, price: a[3], cat: "church-resources_scriptures_bible-translations", fmt: a[4], img: [I(a[5])], d: a[6] }));
  P.push.apply(P, BIBLES);

  /* Real products from deseretbook.com category pages (Art, Missionary, Temple Worship). No ratings shown: none were published on the listing pages. */
  const XD = [
    ["6096268","Cats Knocking Things Off Ledges Game",19.99,0,"games-puzzles","Game","n029.jpg"],
    ["6091852","Things in Rings Game",19.99,0,"games-puzzles","Game","n171.jpg"],
    ["6091227","General Conference Bingo",15.99,0,"games-puzzles","Game","n080.jpg"],
    ["5230997","Puzzle He Leadeth Me 500 Pieces",7.47,0,"games-puzzles","500 Piece Puzzle","n046.jpg"],
    ["5230982","From Fear to Faith 500 Piece Puzzle",7.47,0,"games-puzzles","500 Piece Puzzle","n166.jpg"],
    ["6087246","The Love of God 1000 Piece Puzzle",19.99,0,"games-puzzles","1000 Piece Puzzle","n172.jpg"],
    ["5254872","United in Love 100 Piece Puzzle",3.75,0,"games-puzzles","100 Piece Puzzle","n175.jpg"],
    ["6087108","Do You Even Know Me? Card Game",25.99,0,"games-puzzles","Card Game","n050.jpg"],
    ["6058448","Advent 1000 Piece Puzzle",34.99,0,"games-puzzles","1000 Piece Puzzle","n022.jpg"],
    ["6020271","For Such is the Kingdom 100 Piece Puzzle",14.99,0,"games-puzzles","100 Piece Puzzle","n032.jpg"],
    ["5259557","Doctrine and Covenants Crosswords: Sections 71\u2013138",2.50,0,"games-puzzles","Paperback","n160.jpg"],
    ["6089780","Christ Blesses the Children 12 Piece Tray Puzzle",4.99,0,"games-puzzles","Tray Puzzle","n001.jpg"],
    ["5230977","I Am a Child of God 100 Piece Puzzle",9.95,0,"games-puzzles","100 Piece Puzzle","n165.jpg"],
    ["6087244","Walk in the Light 1000 Piece Puzzle",19.99,0,"games-puzzles","1000 Piece Puzzle","n079.jpg"],
    ["6073642","Precious in His Sight 35 Piece Tray Puzzle",9.99,0,"games-puzzles","Tray Puzzle","n060.jpg"],
    ["5230967","Good Shepherd 100 Piece Puzzle",9.95,0,"games-puzzles","100 Piece Puzzle","n071.jpg"],
    ["5201866","Book of Mormon Memory Match Game",11.99,0,"games-puzzles","Game","n063.jpg"],
    ["5243682","Temples of the United States 1000 Piece Puzzle",24.99,0,"games-puzzles","1000 Piece Puzzle","n047.jpg"],
    ["6099041","The Ticket Booth Card Game",19.99,0,"games-puzzles","Card Game","n133.jpg"],
    ["6073641","Take My Hand 35 Piece Tray Puzzle",9.99,0,"games-puzzles","Tray Puzzle","n161.jpg"],
    ["6097139","The First Witness (21x16 Framed Canvas Print)",249.99,0,"art_savior-art","Framed Canvas Print","n053.jpg"],
    ["6097141","Welcome Home (21x16 Framed Canvas Print)",269.99,0,"art_savior-art","Framed Canvas Print","n075.jpg"],
    ["6097136","With Me In the Way (19x16 Framed Canvas Print)",149.99,0,"art_savior-art","Framed Canvas Print","n048.jpg"],
    ["6075171","The Tender Love of Christ (19x19 Framed Art)",59.00,0,"art_savior-art","Framed Art","n081.jpg"],
    ["5161060","Grace and Truth (21x18 Framed Art)",139.99,0,"art_savior-art","Framed Art","n135.jpg"],
    ["5180010","Marble Christus 3\"",6.99,0,"art_statues","Marble","n131.jpg"],
    ["6012360","Captain Moroni Statue (Cultured Marble Resin)",199.99,0,"art_statues","Cultured Marble Resin","n147.jpg"],
    ["6081210","Sweet is the Work, Deseret Peak Temple (31.5x21.5 Framed Canvas)",449.99,0,"art_temple-art","Framed Canvas Print","n002.jpg"],
    ["6086439","Respite (22.5x30 Framed Canvas Print)",149.00,0,"art_wall-art","Framed Canvas Print","n025.jpg"],
    ["6096538","He Leadeth Me (23x38 Framed Art)",229.00,0,"art_wall-art","Framed Art","n069.jpg"],
    ["6096539","The Hand of God (23x38 Framed Art)",229.00,0,"art_wall-art","Framed Art","n065.jpg"],
    ["6027923","Awesome Wonder (21x26 Framed Art)",229.00,0,"art_wall-art","Framed Art","n148.jpg"],
    ["5098123","Lead, Kindly Light (26x43 Framed Giclee Canvas)",399.99,0,"art_wall-art","Framed Giclee Canvas","n162.jpg"],
    ["6088855","O Jerusalem, Small and Simple (2.75x3 Framed Art)",9.99,0,"art_wall-art","Framed Art","n036.jpg"],
    ["6016730","Abundance Vase",49.50,0,"art_decor","Ceramic","n143.jpg"],
    ["4304303","Willow Tree Holy Family Resin Nativity Figurines",109.99,0,"art_decor","Resin","n010.jpg"],
    ["4304321","Willow Tree Wise Men Resin Nativity Figurines",99.99,0,"art_decor","Resin","n038.jpg"],
    ["6091385","Expressions of Jesus Mini Print Collection",4.95,0,"church-resources_prints","Print Pack","n014.jpg",["art_savior-art"]],
    ["5166285","The Baptism - 5x7 Print",1.98,0,"church-resources_prints","5x7 Print","n182.jpg",["baptism"]],
    ["PR00002121","Go and Do Missionary Bag",34.99,0,"missionary_bags","Bag","n058.jpg"],
    ["5158265","Tract Missionary Bag",79.99,0,"missionary_bags","Bag","n067.jpg"],
    ["6071156","Navigator Sling Missionary 6L Bag",129.99,0,"missionary_bags","Bag","n023.jpg"],
    ["P6024811","The Companion Bag 2.0",69.99,0,"missionary_bags","Bag","n064.jpg"],
    ["P6053198","Classic Missionary Journal",14.99,0,"missionary_journals","Journal","n100.jpg"],
    ["P6018191","Study Missionary Journal",24.99,0,"missionary_journals","Journal","n086.jpg"],
    ["6020726","The Book of Mormon, Journal Edition, Mountains (Lined)",14.99,0,"church-resources_scriptures_scripture-journal-editions","Paperback","n005.jpg",["missionary_journals"]],
    ["6020732","The Book of Mormon, Journal Edition, Aqua Floral (No Index)",24.99,0,"church-resources_scriptures_scripture-journal-editions","Hardcover","n152.jpg",["missionary_journals"]],
    ["P6053751","Preach My Gospel (Second Edition)",6.35,10.20,"missionary_books","Paperback","n084.jpg",["church-resources_church-distribution"]],
    ["PR00002126","The Next Ten Years",11.99,24.99,"missionary_books","Paperback","n061.jpg",["books_nonfiction_self-improvement"]],
    ["6095629","General Conference Addresses, Journal Edition, April 2026",9.99,0,"church-resources_teaching-helps","Paperback","n176.jpg",["missionary_books"]],
    ["PR00002139","Preach My Gospel Mini Cover",12.99,0,"missionary_accessories","Cover","n039.jpg"],
    ["P5192615","MissionAid Scripture Inserts",15.99,17.99,"missionary_accessories","Inserts","n167.jpg"],
    ["6017077","Elder Missionary Countdown Poster",19.99,0,"missionary_accessories","Poster","n151.jpg"],
    ["6017078","Sister Missionary Countdown Poster",19.99,0,"missionary_accessories","Poster","n134.jpg"],
    ["6011948","Called to Serve Pillowcase",3.25,0,"missionary_accessories","Cotton","n149.jpg"],
    ["6073204","MicroSD Instrumental Music for Missionaries",39.99,0,"missionary_accessories","MicroSD","n158.jpg"],
    ["6001459","Let God Prevail Necklace",24.99,0,"missionary_jewelry","Necklace","n136.jpg"],
    ["PR00001690","Your Guide to the Temple Endowment",3.60,22.50,"books_gospel-voices_temple-books","Booklet","n017.jpg",["temple-worship"]],
    ["P6058665","Slim Fit Temple Pants",59.99,0,"temple-worship_temple-clothing","Pants","n059.jpg",["missionary_accessories"]],
    ["P6073269","Mia Temple Dress",89.99,0,"temple-worship_temple-clothing","Dress","n173.jpg"],
    ["PR00001589","Men's White Leather Loafer Temple Shoe",69.99,0,"temple-worship_temple-clothing","Shoe","n034.jpg"],
    ["P6089266","Abigail Temple Dress",89.99,0,"temple-worship_temple-clothing","Dress","n044.jpg"],
    ["PR00002073","Grace Temple Skirt",54.99,0,"temple-worship_temple-clothing","Skirt","n055.jpg"],
    ["PR00002077","Tori Temple Blouse",39.99,0,"temple-worship_temple-clothing","Blouse","n054.jpg"],
    ["PR00002075","Jane Temple Skirt",54.99,0,"temple-worship_temple-clothing","Skirt","n057.jpg"],
    ["P6088667","Maggie Temple Dress",79.99,0,"temple-worship_temple-clothing","Dress","n051.jpg"],
    ["P6089261","Bridget Temple Dress",79.99,0,"temple-worship_temple-clothing","Dress","n132.jpg"],
    ["PR00001982","Joseph Vegan Leather Temple Bag",79.99,0,"temple-worship_temple-bags","Vegan Leather","n169.jpg"],
    ["P6079793","Joshua Temple Bag",79.99,0,"temple-worship_temple-bags","Bag","n083.jpg"],
    ["P6073541","Natalie Temple Bag",79.99,0,"temple-worship_temple-bags","Bag","n073.jpg"],
    ["P6053838","Terra Temple Bag",69.99,0,"temple-worship_temple-bags","Bag","n099.jpg"],
    ["PR00001451","Canvas Temple Bag",44.99,0,"temple-worship_temple-bags","Canvas","n077.jpg"],
    ["P5135335","Grace Temple Bag",69.99,0,"temple-worship_temple-bags","Bag","n097.jpg"],
    ["PR00001514","Casey Temple Bag",49.99,0,"temple-worship_temple-bags","Bag","n070.jpg"],
    ["P5113580","Anna Temple Bag",59.99,0,"temple-worship_temple-bags","Bag","n174.jpg"],
    ["P5209270","Edwin Temple Bag Backpack",39.99,0,"temple-worship_temple-bags","Backpack","n040.jpg"],
    ["PR00001988","Mary Temple Bag",69.99,0,"temple-worship_temple-bags","Bag","n062.jpg"],
    ["P6070674","Ali Temple Bag Backpack",49.99,0,"temple-worship_temple-bags","Backpack","n085.jpg"],
    ["5158580","White Clothing Bag",14.99,0,"temple-worship_temple-bags","Bag","n078.jpg"]
  ];
  XD.forEach((a) => { const ex = P.find((p) => p.id === a[0]); if (ex) { if (a[7]) ex.also = (ex.also || []).concat(a[7]); return; } P.push({ id: a[0], t: a[1], by: "Deseret Book", price: a[2], priceHigh: a[3] || undefined, r: 0, rc: 0, cat: a[4], fmt: a[5], img: [I(a[6])], also: a[7] }); });
  /* Gospel Voices subcategories, from each title's real shelf */
  const GVSUB = { PR00001860: "general-authority-books", PR00001662: "general-authority-books", P5232737: "general-authority-books", "6080309": "art-books", PR00001661: "inspiration", PR00001477: "inspiration", P3941679: "inspiration" };
  P.forEach((p) => { if (GVSUB[p.id]) p.cat = "books_gospel-voices_" + GVSUB[p.id]; });

  /* Category tree and nav. Display names live here once: nav, breadcrumbs, H1s and PLP tiles all read them (PLP plan, Fix 9).
     alias: true marks a nav shortcut to a category that lives elsewhere in the tree (it is not a second category).
     icon is the Material Symbols Rounded name shown on the category’s PLP subcategory tile (src/plp.js falls back to "category"). */
  const NAV = [
    { id: "christmas", n: "Christmas", icon: "park", sub: [
      { id: "christmas_nativities", n: "Nativities", icon: "star" },
      { id: "christmas_christmas-ornaments", n: "Ornaments", icon: "featured_seasonal_and_gifts" },
      { id: "christmas_christmas-cards", n: "Cards", icon: "mail" },
      { id: "christmas_christmas-books", n: "Books", icon: "menu_book" }] },
    { id: "books", n: "Books", icon: "menu_book", sub: [
      { id: "books_fiction", n: "Fiction", icon: "auto_stories", sub: [
        { id: "books_fiction_romance", n: "Romance", icon: "favorite" },
        { id: "books_fiction_historical-fiction", n: "Historical Fiction", icon: "history_edu" },
        { id: "books_fiction_mystery-and-suspense", n: "Mystery and Suspense", icon: "search" },
        { id: "books_fiction_teen-fiction", n: "Teen Fiction", icon: "groups" }] },
      { id: "books_gospel-voices", n: "Gospel Voices", icon: "record_voice_over", sub: [
        { id: "books_gospel-voices_art-books", n: "Art Books", icon: "palette" },
        { id: "books_gospel-voices_general-authority-books", n: "General Authority Books", icon: "person" },
        { id: "books_gospel-voices_inspiration", n: "Inspiration", icon: "lightbulb" },
        { id: "books_gospel-voices_temple-books", n: "Temple Books", icon: "book_2" }] },
      { id: "books_nonfiction", n: "Nonfiction", icon: "library_books", sub: [
        { id: "books_nonfiction_biography", n: "Biography", icon: "person" },
        { id: "books_nonfiction_family-and-parenting", n: "Family and Parenting", icon: "family_restroom" },
        { id: "books_nonfiction_history", n: "History", icon: "hourglass" },
        { id: "books_nonfiction_self-improvement", n: "Self-Improvement", icon: "self_improvement" }] },
      { id: "books_childrens-books", n: "Children's Books", icon: "child_care" }] },
    { id: "church-resources_scriptures", n: "Scriptures", icon: "book", alias: true },
    { id: "baptism", n: "Baptism", icon: "water_drop" },
    { id: "church-resources", n: "Church Resources", icon: "church", sub: [
      { id: "church-resources_scriptures", n: "Scriptures", icon: "book", sub: [
        { id: "church-resources_scriptures_scripture-essentials", n: "Essentials", icon: "book" },
        { id: "church-resources_scriptures_genuine-leather-scriptures", n: "Genuine Leather", icon: "workspace_premium" },
        { id: "church-resources_scriptures_simulated-leather-scriptures", n: "Simulated Leather", icon: "layers" },
        { id: "church-resources_scriptures_bible-translations", n: "Bible Translations", icon: "translate" },
        { id: "church-resources_scriptures_scripture-journal-editions", n: "Journal Editions", icon: "edit_note" },
        { id: "church-resources_scriptures_scripture-totes", n: "Scripture Totes", icon: "work" }] },
      { id: "church-resources_church-distribution", n: "Church Distribution", icon: "inventory_2" },
      { id: "church-resources_teaching-helps", n: "Teaching Helps", icon: "school" },
      { id: "church-resources_prints", n: "Prints", icon: "photo_library" }] },
    { id: "games-puzzles", n: "Games & Puzzles", icon: "extension", sub: [
      { id: "games-puzzles_games", n: "Games", icon: "playing_cards" },
      { id: "games-puzzles_puzzles", n: "Puzzles", icon: "extension" }] },
    { id: "art", n: "Fine Art", icon: "palette", sub: [
      { id: "art_wall-art", n: "Wall Art", icon: "image" },
      { id: "art_temple-art", n: "Temple Art", icon: "account_balance" },
      { id: "art_statues", n: "Statues", icon: "man_4" },
      { id: "art_savior-art", n: "Savior Art", icon: "brush" },
      { id: "art_decor", n: "D\u00e9cor", icon: "local_florist" }] },
    { id: "missionary", n: "Missionary", icon: "travel_explore", sub: [
      { id: "missionary_accessories", n: "Accessories", icon: "note_stack" },
      { id: "missionary_bags", n: "Bags", icon: "luggage" },
      { id: "missionary_books", n: "Books", icon: "menu_book" },
      { id: "missionary_jewelry", n: "Jewelry", icon: "diamond_shine" },
      { id: "missionary_journals", n: "Journals", icon: "edit_note" }] },
    { id: "temple-worship", n: "Temple Worship", icon: "light_mode", sub: [
      { id: "temple-worship_temple-accessories", n: "Accessories", icon: "note_stack" },
      { id: "temple-worship_temple-bags", n: "Bags", icon: "luggage" },
      { id: "temple-worship_temple-clothing", n: "Clothing", icon: "checkroom" }] },
    { id: "all-categories", n: "Browse All", icon: "category" },
    { id: "clearance", n: "Clearance", icon: "sell" }
  ];
  const CLR_NAME = "Clearance";

  const AI = (p) => "assets/img/pim/" + p;
  const FINE_ART = [
    { id: "P3753740", t: "Marble Christus Statue", by: "Deseret Book", price: 59.97, r: 4.9, rc: 312, cat: "home_fine-art", fmt: "Marble Resin",
      img: [AI("n186.jpg"), AI("n045.jpg")],
      d: "A marble-resin reproduction of Thorvaldsen\u2019s Christus, cast for the home shelf or entry table." },
    { id: "6053323", t: "Come Follow Me (32x23 Framed Paper Print)", by: "Lee, Kate", price: 99, r: 4.2, rc: 64, cat: "home_fine-art", fmt: "Framed Paper Print", size: "32\" x 23\"",
      img: [AI("n137.jpg"), AI("n164.jpg")],
      d: "Framed paper print, ready to hang." },
    { id: "6087324", t: "Lamb of God (33x28 Framed Canvas Print)", by: "Kim, Yongsung", price: 149, r: 5.0, rc: 41, cat: "home_fine-art", fmt: "Framed Canvas Print", size: "33\" x 28\"",
      img: [AI("n007.jpg")],
      d: "Canvas print in a white frame." },
    { id: "6053281", t: "I See You (30x30 Framed Canvas Print)", by: "Nader, Annie Henrie", price: 129, r: 3.8, rc: 37, cat: "home_fine-art", fmt: "Framed Canvas Print", size: "30\" x 30\"",
      img: [AI("n138.jpg"), AI("n139.jpg")],
      d: "A square canvas print, framed." },
    { id: "P6000078", t: "Crystal Christus", by: "Crystal Christus", price: 127.99, r: 4.6, rc: 52, cat: "home_fine-art", fmt: "Crystal",
      img: [AI("n188.jpg"), AI("n187.jpg")],
      d: "The Christus rendered in cut crystal." },
    { id: "6027513", t: "Mother to Mother (19x16 Framed Textured Paper)", by: "Rast, Sandra", price: 79.99, r: 3.4, rc: 29, cat: "home_fine-art", fmt: "Framed Textured Paper", size: "19\" x 16\"",
      img: [AI("n015.jpg"), AI("n185.jpg")],
      d: "Textured paper print, framed." }
  ];
  P.push.apply(P, FINE_ART);

  const CAT_NAMES = { "all-categories": "Browse All Categories", clearance: "Clearance" };
  (function walk(list, trail) {
    list.forEach((c) => { if (!c.alias) CAT_NAMES[c.id] = c.n; if (c.sub) walk(c.sub, trail.concat(c.n)); });
  })(NAV, []);
  CAT_NAMES.clearance = CLR_NAME;
  CAT_NAMES["home_fine-art"] = "Fine Art";
  CAT_NAMES["new-trending"] = "New & Trending";


  const SIZES_A = ["Scriptures come in four sizes.", ["Compact (8-point font): The smallest and most lightweight option at approximately 4.25 inches wide by 6 inches tall. Great for tossing in a bag or carrying while traveling. Keep in mind that the 8-point font is quite small and may not be comfortable for extended reading or for those who prefer larger text.", "Standard / Regular (10-point font): The most popular size at approximately 5.25 inches wide by 7.25 inches tall. It offers a good balance between portability and readability. It is the size most members use for church, seminary, and personal study.", "Large (12-point font): A bigger size at approximately 6.5 inches wide by 9.5 inches tall with a 12-point font. A favorite for anyone who finds standard print a little hard on the eyes, or who simply enjoys a more spacious reading experience.", "Extra Large (16-point font): The largest available option at approximately 8.25 inches wide by 10.75 inches tall. Designed for maximum readability and comfort. These are available in Hardcover and Paperback cover only."], "Compact, standard, and large size scriptures are printed on ultrathin, acid-free paper with reinforced binding for lasting durability. The pages are designed to be lightweight and easy to carry.", "If you\u2019re shopping for a gift and you\u2019re unsure of the recipient\u2019s preference, standard is the safest choice."];
  const FORMAT_A = ["The standard works of The Church of Jesus Christ of Latter-day Saints are available in two main formats:", ["Quadruple Combination: All four standard works in a single volume: the King James Version of the Holy Bible, the Book of Mormon, the Doctrine and Covenants, and the Pearl of Great Price. The quad is compact and convenient, making it easy to carry everything together.", "Triple Combination and Bible (sold separately): The triple combination contains the Book of Mormon, the Doctrine and Covenants, and the Pearl of Great Price, while the Holy Bible is its own volume. Many members prefer this two-book option for studying side by side, with one volume open to the Old or New Testament and the other open to the Book of Mormon or Doctrine and Covenants."], "There\u2019s no right or wrong choice. It comes down to personal preference. If you like having everything in one place, the Quad is a great option. If you like to cross-reference with both books open in front of you, the Triple and Bible pairing might feel more natural."];
  const scriptureFaq = (fmt, size, colors) => [
    { q: "What scripture formats are available?", a: [fmt].concat(FORMAT_A) },
    { q: "What sizes are available?", a: [size].concat(SIZES_A) },
    { q: "What does \u201cindexed\u201d mean?", a: ["This product is indexed.", "Indexed scriptures have thumb-cut tabs along the page edges. These small, labeled notches let you flip directly to each book or major section without searching through pages. It\u2019s one of the most popular features for anyone who wants to navigate quickly during lessons, talks, or personal study. Not all editions include indexing, so check the product details if that feature is important to you."] },
    { q: "Can I personalize these scriptures?", a: ["Yes. You can add an imprint to the cover in one of four lettering styles: large script, small script, large block, or small block. Select \u201cPersonalize This Product\u201d above to choose your style and get started. Please note that imprinting requires an additional business day to process, and because each imprint is unique to your order, personalized scriptures are non-returnable. Double-check your spelling before placing your order."] },
    { q: "How is simulated leather different from genuine leather?", a: ["This product is simulated leather.", "Simulated leather is a durable, animal-free material designed to look and feel like genuine leather. It resists cracking, is easy to wipe clean, and comes at a more accessible price point. Many members prefer it for everyday use, while genuine leather editions are often chosen as keepsakes or special-occasion gifts. Both options are built to hold up well over years of regular use."] },
    { q: "What colors are available?", a: [colors] },
    { q: "Are these scriptures available in Deseret Book stores?", a: ["Yes. If you are looking for other colors, sizes, or binding options, you can browse our full collection of scripture editions, including simulated leather and genuine leather options."] }
  ];
  const IMPRINT_NOTE = "Imprinted items require an additional business day to process and are non-returnable.";
  const EXTRA = {
    P6074927: { d: ["The scriptures you cherish, now come in four stunning new colors! Available in Dusty Rose, Pacific Blue, Forest Green, and Walnut Brown.", "Containing the standard works of The Church of Jesus Christ of Latter-day Saints: Holy Bible, Book of Mormon, Doctrine and Covenants, and Pearl of Great Price these standard-size, simulated leather quadruple combination scriptures come indexed and complete with gold-gilded edges and a ribbon bookmark.", "This edition features a generous 10 pt font designed for a clear, comfortable reading experience during extended study.", "Personalize your scriptures with customized imprint."], note: IMPRINT_NOTE, spec: [["Format", "Quadruple Combination"], ["Size", "Regular, 5.25\" x 7.25\""], ["Font size", "10 pt"], ["Cover", "Simulated leather"], ["Indexed", "Yes"], ["Edges", "Gold-gilded"], ["Bookmark", "Ribbon"]],
      faq: scriptureFaq("This product is the quadruple combination.", "This product is the Regular/Standard size.", "This quad comes in four colors: Dusty Rose, Pacific Blue, Walnut, and Forest Green.") },
    P6079208: { d: ["The scriptures you cherish, now come in four stunning new colors! Available in Dusty Rose, Pacific Blue, Forest Green, and Walnut Brown.", "These standard-size, simulated leather triple combination scriptures come indexed and complete with gold-gilded edges and a ribbon bookmark.", "Personalize your scriptures with customized imprint."], note: IMPRINT_NOTE, spec: [["Format", "Triple Combination"], ["Size", "Regular, 5.25\" x 7.25\""], ["Cover", "Simulated leather"], ["Indexed", "Yes"], ["Edges", "Gold-gilded"], ["Bookmark", "Ribbon"]],
      faq: scriptureFaq("This product is the Triple Combination.", "This product is the standard (regular) size.", "The simulated leather triple combination is available in Dusty Rose, Pacific Blue, Forest Green, Walnut Brown and Black.") },
    P6079204: { d: ["The scriptures you cherish, now come in four stunning new colors! Available in Dusty Rose, Pacific Blue, Forest Green, and Walnut Brown.", "Containing the Old Testament and New Testament, this simulated leather Bible comes indexed with a ribbon bookmark for ease locating your desired passage.", "Standard size scriptures are approximately 5.25 inches wide by 7.25 inches tall and have a font size of 10 point. These simulated leather bibles come indexed and complete with gold-gilded edges. These scriptures feature the finest ultrathin, acid-free paper.", "Personalize your scriptures with customized imprint."], note: IMPRINT_NOTE, spec: [["Format", "Holy Bible"], ["Size", "Regular, 5.25\" x 7.25\""], ["Font size", "10 pt"], ["Cover", "Simulated leather"], ["Indexed", "Yes"], ["Edges", "Gold-gilded"], ["Paper", "Ultrathin, acid-free"], ["Bookmark", "Ribbon"]],
      faq: scriptureFaq("This product is the Holy Bible.", "This product is the standard (regular) size.", "Simulated leather bibles are available in Dusty Rose, Pacific Blue, Forest Green, Walnut Brown and Black.") },
    P6073551: { d: ["The Anne Regular Scripture Tote combines smooth vegan leather with gold accents for a sleek, polished look. Featuring a spacious interior with two pockets and a leather strap pinch lock closure, this tote comfortably holds all your Church essentials."], spec: [["Dimensions", "13\"L x 12\"W x 5\"H"], ["Material", "Vegan leather with gold accents"], ["Interior", "Two pockets"], ["Closure", "Leather strap pinch lock"], ["Fits", "Regular-size scriptures"]] }
  };
  const SIZE_RE = /\b(Pocket[- ]size|Compact|Regular|Standard|Large|Small)\b/i;
  const SIZE_ORDER = ["Pocket-size", "Compact", "Small", "Regular", "Standard", "Large"];
  [P, VARIANTS].forEach((arr) => arr.forEach((p) => { if (!p.full) { p.full = p.t; const m = String(p.t).match(SIZE_RE); if (m && !p.sz) p.sz = m[1][0].toUpperCase() + m[1].slice(1).toLowerCase(); p.t = String(p.t).replace(/\s*\([^)]*\)/g, "").split(",")[0].replace(new RegExp(SIZE_RE.source, "gi"), "").replace(/\s{2,}/g, " ").trim() || p.t; } }));
  const SZG = {};
  P.forEach((p) => { if (p.sz) { const k = p.cat + "|" + p.t.toLowerCase(); (SZG[k] = SZG[k] || []).push(p); } });
  Object.values(SZG).forEach((g) => { const names = new Set(g.map((p) => p.sz)); if (g.length > 1 && names.size > 1) { const ids = g.slice().sort((a, b) => SIZE_ORDER.indexOf(a.sz) - SIZE_ORDER.indexOf(b.sz)).map((p) => p.id); g.forEach((p) => { p.sizes = ids; }); } });
  window.DB_DATA = {
    products: P,
    nav: NAV,
    extra: (id) => EXTRA[id] || null,
    catName: (id) => CAT_NAMES[id] || "Products",
    byId: (id) => P.find((p) => p.id === id) || VARIANTS.find((p) => p.id === id),
    inCat: (id) => (id === "books_gospel-voices" ? GV_ORDER.map((x) => P.find((p) => p.id === x)).filter(Boolean) : id === "new-trending" ? P.slice() : id === "clearance" ? P.filter((p, i) => i % 2 === 0) : P.filter((p) => [p.cat].concat(p.also || []).some((c) => c === id || c.indexOf(id + "_") === 0))),
    fineArt: ["P3753740", "6053323", "6087324", "6053281", "P6000078", "6027513"],
    trending: ["P6073551", "6017019", "5254477", "5212882", "6070661", "5255079", "6024672"],
    featuredCats: [
      { id: "temple-worship", n: "Temple Worship", img: "assets/img/pim/n145.jpg" },
      { id: "church-resources_scriptures_scripture-totes", n: "Scripture Totes", img: "assets/img/pim/n012.jpg" },
      { id: "church-resources_scriptures_scripture-journal-editions", n: "Journal Editions", img: "assets/img/pim/n152.jpg" },
      { id: "books_fiction_romance", n: "Romance", img: "assets/img/pim/n003.jpg" },
      { id: "church-resources_scriptures_genuine-leather-scriptures", n: "Genuine Leather" },
      { id: "art_temple-art", n: "Fine Art" },
      { id: "missionary", n: "Missionary" },
      { id: "gift-cards", n: "eGift Cards" }
    ],
    featuredContent: [
      { title: "5 Ways to Embrace a Change in Christ", date: "August 29, 2025", url: "https://blog.deseretbook.com/blog/5-ways-to-embrace-a-change-in-christ", pid: "P6096125",
        img: "assets/img/blog/BlogCover-FallCampaign-2.webp",
        x: "If you feel like fall is approaching quicker than you planned or wanted, you are not alone. Life often shifts at paces that might not be ideal or expected. However, just like the changing seasons, these transitions can be beautiful in their own unique ways." },
      { title: "Heartfelt Ministering Gifts for Mother\u2019s Day", date: "April 23, 2025", url: "https://blog.deseretbook.com/blog/2025/04/23/heartfelt-ministering-gifts-for-mothers-day", pid: "6027513",
        img: "assets/img/blog/MinisteringGifts.webp",
        x: "Find the perfect Mother\u2019s Day gift for the sisters you minister to! These heartfelt gifts will help them find peace and strength in the Savior and in their divine identity as they navigate life." },
      { title: "Stunning Artwork of the Savior for Your Home", date: "March 12, 2025", url: "https://blog.deseretbook.com/blog/2025/03/12/stunning-artwork-of-the-savior-for-your-home", pid: "6087324",
        img: "assets/img/blog/arise-come-forth-1.webp",
        x: "Invite the Spirit into your life and your home by remembering the life and mission of Jesus Christ. These artistic depictions of the Savior can help you feel connected to Him and remember His role in God\u2019s plan and His love for you." }
    ],
    footer: {
      ABOUT: ["About Deseret Book", "Temple Open House", "Careers", "Terms of Use", "Privacy Policy", "Events", "Blog"],
      ACCOUNT: ["My Account", "Check Order", "Purchase an eGift Card", "Gift Card Balance", "Bookshelf Plus", "Gift a Subscription", "Redeem a Gifted Subscription", "Platinum Rewards", "Request a Catalog"],
      "CUSTOMER SERVICE": ["Contact Us", "Questions & Support", "Shipping & Returns", "Do Not Sell My Information", "Deseret Book Store Locations"]
    }
  };
})();

/* src/ui.jsx */
const DS = window.DeseretBookDesignSystem_609afa || {};
/* DS adapters: map legacy button classes onto DS.Button variants/sizes */
function DSB({ className = "", style, children, ...p }) {
  const c = className, h = style && style.height;
  let variant = "primary", size = "md", full = false;
  if (/btn-out|btn-line|btn-white|pz-btn/.test(c)) { variant = "secondary"; size = h === 40 ? "md" : "sm"; }
  if (/(^|\s)(rm|p-rm)(\s|$)/.test(c)) { variant = "ghost"; size = "sm"; }
  if (/btn-teal|btn-line/.test(c)) { size = "lg"; full = true; }
  if (/btn-gold/.test(c) && h === 48) { size = "lg"; full = true; }
  if (/(^|\s)sub(\s|$)/.test(c)) { size = "md"; }
  const st = Object.assign({}, style); delete st.height; delete st.padding;
  return React.createElement(DS.Button, Object.assign({ className: c, variant, size, fullWidth: full, style: st }, p), children);
}
const {
  Icon
} = DS;
const {
  useState,
  useEffect,
  useRef,
  useCallback
} = React;
const D = window.DB_DATA;
if (window.PDPX) window.PDPX.augment(D);
if (window.PLP) window.PLP.augment(D); /* src/plp.js: category tree, PLP configurations, product-to-category assignments */
/* Product names are the exact names used on deseretbook.com (SITE_NAMES, applied at the end of this block), however long.
   Details that describe the item (type such as game or puzzle, piece count, cover material, edition, size, color, fit, capacity)
   are rows in the PDP Details tab and, when important, a short tag in the PDP meta line beside the rating (p.keyDet, rendered by PDPX.metaBits).
   Before naming a product, look at its image: the name must say what the item is (the box or cover usually shows it).
   Per product: t = name; fmt = Format row (also the PLP Format filter); det = extra Details rows; key = meta-line tags;
   size = Size row and meta tag; nosz = drop a size word wrongly read from the old name. */
(function () {
  const SIM = { fmt: "Simulated Leather" }, GEN = { fmt: "Genuine Leather" };
  const jig = (t, n) => ({ t, fmt: "Jigsaw Puzzle", det: [["Pieces", String(n)]], key: ["Jigsaw puzzle", n + " pieces"] });
  const tray = (t, n) => ({ t, fmt: "Tray Puzzle", det: [["Pieces", String(n)]], key: ["Tray puzzle", n + " pieces"] });
  const game = (t, f) => ({ t, fmt: f || "Game", key: [f || "Game"] });
  const journal = (t, design, extra) => ({ t, det: [["Edition", "Journal edition"], ["Design", design]].concat(extra || []), key: ["Journal edition"].concat((extra || []).filter((r) => r[0] === "Paper").map((r) => r[1])) });
  const NAMES = {
    /* Bible Translations */
    "6092179": { t: "NKJV Thinline Holy Bible", det: [["Cover", "Leathersoft"], ["Print", "Large print"], ["Color", "Brown"]], key: ["Leathersoft", "Large print"] },
    "5243652": { t: "NIV Value Thinline Bible", det: [["Cover", "Faux leather"], ["Color", "Brown"]], key: ["Faux leather"] },
    "6092167": { t: "NLT Premium Value Thinline Bible", det: [["Cover", "Faux leather"], ["Print", "Large print"], ["Color", "Brown Celtic Cross"]], key: ["Faux leather", "Large print"] },
    "6077926": { t: "NLT Everyday Devotional Bible for Women", det: [["Cover", "Faux leather"]], key: ["Faux leather"] },
    "5259002": { t: "KJV My Creative Holy Bible", det: [["Cover", "Faux leather"], ["Color", "Teal"]], key: ["Faux leather"] },
    "5243647": { t: "NIV Value Thinline Bible", det: [["Cover", "Faux leather"], ["Color", "Teal"]], key: ["Faux leather"] },
    "6097160": { t: "The New Oxford Annotated Bible", det: [["Translation", "New Revised Standard Version"]], key: ["NRSV"] },
    "6092172": { t: "NRSVue Holy Bible", det: [["Size", "Compact"], ["Cover", "Leathersoft"], ["Typeface", "Comfort Print"], ["Color", "Brown"]], key: ["Compact", "Leathersoft"] },
    /* Games */
    "6096268": game("Cats Knocking Things Off Ledges"), "6091852": game("Things in Rings"), "6091227": game("General Conference Bingo"),
    "6087108": game("Do You Even Know Me?", "Card Game"), "6099041": game("The Ticket Booth", "Card Game"), "5201866": game("Book of Mormon Memory Match"),
    /* Puzzles */
    "5230997": jig("He Leadeth Me", 500), "5230982": jig("From Fear to Faith", 500), "6087246": jig("The Love of God", 1000),
    "5254872": jig("United in Love", 100), "6058448": { t: "Christmas Advent Calendar", fmt: "Jigsaw Puzzle", size: "27.25x20", det: [["Pieces", "1000"], ["Boxes", "24, one to open each day"]], key: ["Jigsaw puzzle", "1000 pieces", "24 days"] }, "6020271": jig("For Such is the Kingdom", 100),
    "5230977": jig("I Am a Child of God", 100), "6087244": jig("Walk in the Light", 1000), "5230967": jig("Good Shepherd", 100),
    "5243682": Object.assign(jig("I Love to See the Temples of the United States", 1000), { det: [["Pieces", "1000"], ["Includes", "Poster"]] }),
    "6089780": tray("Christ Blesses the Children", 12), "6073642": tray("Precious in His Sight", 35), "6073641": tray("Take My Hand", 35),
    /* Scriptures */
    P6096125: Object.assign({ t: "Quad Combination", det: [["Cover", "Simulated leather"], ["Indexed", "Yes"], ["Edition", "Limited edition color"]], key: ["Simulated leather", "Indexed", "Limited edition color"] }, SIM),
    P6074927: Object.assign({ t: "Quad Combination", det: [["Cover", "Simulated leather"], ["Indexed", "Yes"]], key: ["Simulated leather", "Indexed"] }, SIM),
    P6088525: Object.assign({ t: "Quad Combination", det: [["Cover", "Simulated leather"]], key: ["Simulated leather"] }, SIM),
    P6079208: Object.assign({ t: "Triple Combination", det: [["Cover", "Simulated leather"], ["Indexed", "Yes"]], key: ["Simulated leather", "Indexed"] }, SIM),
    P6079204: Object.assign({ t: "Holy Bible", det: [["Cover", "Simulated leather"], ["Indexed", "Yes"]], key: ["Simulated leather", "Indexed"] }, SIM),
    "5111165": Object.assign({ t: "Quad Combination", det: [["Cover", "Simulated leather"], ["Indexed", "Yes"]], key: ["Simulated leather", "Indexed"] }, SIM),
    "5111190": Object.assign({ t: "Quad Combination", det: [["Cover", "Genuine leather"], ["Indexed", "Yes"]], key: ["Genuine leather", "Indexed"] }, GEN),
    "5111199": Object.assign({ t: "Holy Bible", det: [["Cover", "Genuine leather"], ["Indexed", "Yes"]], key: ["Genuine leather", "Indexed"] }, GEN),
    "5034651": { t: "Book of Mormon", det: [["Color", "Blue"]] },
    "5212882": { t: "The Book of Mormon", det: [["Edition", "Legacy edition"]], key: ["Legacy edition"] },
    "6020732": journal("The Book of Mormon", "Aqua floral", [["Indexed", "No"]]),
    "5230632": journal("The Old Testament", "Green floral", [["Indexed", "No"]]),
    "5255079": journal("The Old Testament", "Patterned", [["Paper", "Unlined"]]),
    "6020726": journal("The Book of Mormon", "Mountains", [["Paper", "Lined"]]),
    /* Books */
    "6017019": { t: "The Candy Shop War", det: [["Edition", "Complete boxed set"]], key: ["Complete boxed set"] },
    "6095538": { t: "Seeking Persephone", det: [["Edition", "Movie tie-in edition"]], key: ["Movie tie-in edition"] },
    P6053751: { t: "Preach My Gospel", det: [["Edition", "Second edition"]], key: ["Second edition"] },
    "6095629": { t: "General Conference Addresses", det: [["Edition", "Journal edition"], ["Conference", "April 2026"]], key: ["Journal edition", "April 2026"] },
    /* Art */
    "5098123": { t: "Lead, Kindly Light" },
    "6088855": { t: "O Jerusalem", nosz: true, det: [["Collection", "Small and Simple"]] },
    "6081210": { t: "Sweet is the Work", det: [["Temple", "Deseret Peak Temple"]] },
    "5180010": { t: "Christus", size: '3"', key: ["Marble"] },
    P3753740: { t: "Christus Statue", key: ["Marble resin"] },
    P6000078: { t: "Christus", key: ["Crystal"] },
    "4304303": { t: "Willow Tree Holy Family Nativity Figurines" },
    "4304321": { t: "Willow Tree Wise Men Nativity Figurines" },
    "5166285": { t: "The Baptism", fmt: "Print", size: "5x7" },
    /* Other */
    "6024672": { t: "Blessing Blanket", det: [["Style", "Cable knit"]], key: ["Cable knit"] },
    "6071156": { t: "Navigator Sling Missionary Bag", det: [["Capacity", "6L"]], key: ["6L"] },
    "6073204": { t: "Music for Missionaries", fmt: "MicroSD Card", det: [["Music", "Instrumental"], ["Capacity", "128 GB"]], key: ["Instrumental", "MicroSD card"] },
    PR00001589: { t: "Loafer Temple Shoe", det: [["Fit", "Men's"], ["Color", "White"], ["Material", "Leather"]], key: ["Men's", "White leather"] },
    P6058665: { t: "Temple Pants", det: [["Fit", "Slim fit"]], key: ["Slim fit"] },
    PR00001982: { t: "Joseph Temple Bag", key: ["Vegan leather"] },
    PR00001451: { t: "Temple Bag", key: ["Canvas"] }
  };
  /* Sizes that only lived in the old name ("(21x16 Framed Canvas Print)") move to the Size row. */
  const SZ = /\((\d+(?:\.\d+)?)\s*x\s*(\d+(?:\.\d+)?)\b/i;
  D.products.forEach((p) => {
    if (!p.size) { const m = SZ.exec(p.full || ""); if (m) p.size = m[1] + '" x ' + m[2] + '"'; }
    if (p.sz && !p.size && !(p.det || []).some((r) => r[0] === "Size")) p.det = (p.det || []).concat([["Size", p.sz]]);
    const n = NAMES[p.id];
    if (!n) return;
    if (n.t) p.t = n.t;
    if (n.fmt) p.fmt = n.fmt;
    if (n.nosz) delete p.sz;
    if (n.size) p.size = /"/.test(n.size) ? n.size : n.size.replace(/(\d+(?:\.\d+)?)\s*x\s*(\d+(?:\.\d+)?)/i, '$1" x $2"');
    if (n.det) { const det = (p.det || []).slice(); n.det.forEach((r) => { if (!det.some((x) => x[0] === r[0])) det.push(r.slice()); }); p.det = det; }
    if (n.key) p.keyDet = n.key.slice();
  });
  /* Product names: the exact name each product has on deseretbook.com (its product page h1), however long. Fetched October 2026.
     These win over NAMES[].t; NAMES still supplies format, details and meta tags. */
  const SITE_NAMES = {
    "4304303": "Willow Tree Holy Family Resin Nativity Figurines",
    "4304321": "Willow Tree Wise Men Resin Nativity Figurines",
    "5034651": "The Book of Mormon, Regular Hardcover",
    "5034652": "The Book of Mormon, Regular Paperback",
    "5098123": "Lead, Kindly Light (26x43 Framed Giclee Canvas)",
    "5111165": "Quad Combination Simulated Leather, Regular, Indexed Black",
    "5111190": "Quad Combination, Genuine Leather, Regular Indexed",
    "5111199": "Holy Bible, Genuine Leather, Regular, Indexed",
    "5130963": "Pocket-size Scripture Set",
    "5158265": "Tract Missionary Bag",
    "5158580": "White Clothing Bag",
    "5161060": "Grace and Truth (21x18 Framed Art)",
    "5166285": "The Baptism - 5x7 Print",
    "5180010": "Marble Christus 3\"",
    "5201866": "Book of Mormon Memory Match Game",
    "5212882": "The Book of Mormon Legacy Edition",
    "5230632": "The Old Testament, Journal Edition, Green Floral (No Index)",
    "5230967": "Good Shepherd 100 Piece Puzzle",
    "5230977": "I Am a Child of God 100 Piece Puzzle",
    "5230982": "From Fear to Faith 500 Piece Puzzle",
    "5230997": "Puzzle He Leadeth Me 500 Pieces",
    "5243647": "NIV, Value Thinline Bible, Faux Leather, Teal",
    "5243652": "NIV, Value Thinline Bible, Faux Leather, Brown",
    "5243682": "Temples of the United States 1000 Piece Puzzle",
    "5254477": "And These Words Scripture Study Journal",
    "5254872": "United in Love 100 Piece Puzzle",
    "5255079": "The Old Testament, Journal Edition, Patterned Unlined (No Index)",
    "5259002": "KJV My Creative Holy Bible, Faux Leather, Teal",
    "5259557": "Doctrine and Covenants Crosswords: Sections 71-138",
    "6001459": "Let God Prevail Necklace",
    "6011948": "Called to Serve Pillowcase",
    "6012360": "Captain Moroni Statue (Cultured Marble Resin)",
    "6016730": "Abundance Vase",
    "6017019": "The Candy Shop War Complete Boxed Set",
    "6017077": "Elder Missionary Countdown Poster",
    "6017078": "Sister Missionary Countdown Poster",
    "6020271": "For Such is the Kingdom 100 Piece Puzzle",
    "6020726": "The Book of Mormon, Journal Edition, Mountains (Lined)",
    "6020732": "The Book of Mormon, Journal Edition, Aqua Floral (No Index)",
    "6021463": "Blue on Blue Regular Scripture Tote",
    "6024672": "Cable Knit Blessing Blanket",
    "6027513": "Mother to Mother (19x16 Framed Textured Paper)",
    "6027923": "Awesome Wonder (21x26 Framed Art)",
    "6053281": "I See You (30X30 Framed Canvas Print)",
    "6053323": "Come Follow Me (32x23 Framed Paper Print)",
    "6054221": "The Art of Us",
    "6058448": "Advent 1000 Piece Puzzle",
    "6070661": "The Love of God (18x22 Framed Canvas Print)",
    "6071156": "Navigator Sling Missionary 6L Bag",
    "6073204": "MicroSD Instrumental Music for Missionaries",
    "6073624": "Wendy's Ever After",
    "6073641": "Take My Hand 35 Piece Tray Puzzle",
    "6073642": "Precious in His Sight 35 Piece Tray Puzzle",
    "6075171": "The Tender Love of Christ (19x19 Framed Art)",
    "6077926": "NLT Everyday Devotional Bible for Women",
    "6080309": "Expressions of Jesus",
    "6081210": "Sweet is the Work, Deseret Peak Temple (31.5x21.5 Framed Canvas)",
    "6086439": "Respite (22.5x30 Framed Canvas Print)",
    "6087108": "Do You Even Know Me? Card Game",
    "6087244": "Walk in the Light 1000 Piece Puzzle",
    "6087246": "The Love of God 1000 Piece Puzzle",
    "6087324": "Lamb of God (33x28 Framed Canvas Print)",
    "6088855": "O Jerusalem, Small and Simple (2.75x3 Framed Art)",
    "6089743": "Doctrine and Covenants Scripture Stories",
    "6089780": "Christ Blesses the Children 12 Piece Tray Puzzle",
    "6091227": "General Conference Bingo",
    "6091385": "Expressions of Jesus Mini Print Collection",
    "6091852": "Things in Rings Game",
    "6092167": "NLT Large Print Premium Value Thinline Bible, Faux Leather, Brown Celtic Cross",
    "6092172": "NRSVue, Holy Bible, Compact, Leathersoft, Comfort Print, Brown",
    "6092179": "NKJV, Thinline Holy Bible, Leathersoft, Large Print",
    "6095538": "Seeking Persephone (Movie Tie-in Edition)",
    "6095629": "General Conference Addresses, Journal Edition, April 2026",
    "6096268": "Cats Knocking Things Off Ledges Game",
    "6096538": "He Leadeth Me (23x38 Framed Art)",
    "6096539": "The Hand of God (23x38 Framed Art)",
    "6097136": "With Me In the Way (19x16 Framed Canvas Print)",
    "6097139": "The First Witness (21x16 Framed Canvas Print)",
    "6097141": "Welcome Home (21x16 Framed Canvas Print)",
    "6097160": "The New Oxford Annotated Bible: New Revised Standard Version",
    "6097197": "Mighty Kids: An Interactive Graphic Novel of the New Testament",
    "6099041": "The Ticket Booth Card Game",
    "PR00001543": "Silent Strike (Luke Steele, Book 3)",
    "P5068623": "Seeking Persephone (The Lancaster Family, Book 1)",
    "P5043081": "Courting Miss Lancaster (The Lancaster Family, Book 2)",
    "P5183500": "Romancing Daphne (The Lancaster Family, Book 3)",
    "P5197705": "Loving Lieutenant Lancaster (The Lancaster Family, Book 4)",
    "P5258117": "Charming Artemis (The Lancaster Family Book 5 & The Jonquil Brothers Book 7)",
    "PR00001380": "Every Beat After",
    "P6054216": "Casters and Crowns (Casters & Crowns Book 1)",
    "PR00001397": "The Duke's Bargain",
    "P5244938": "Forget Me Not (The Gents, Book 1)",
    "P6001424": "Lily of the Valley (The Gents, Book 2)",
    "P6087437": "Love in a Mist (The Gents, Book 5)",
    "P5226193": "The Heart of a Vicar (The Jonquil Brothers, Book 6)",
    "P5076966": "Friends and Foes (The Jonquil Brothers, Book 1)",
    "P5117030": "As You Are (The Jonquil Brothers, Book 3)",
    "P6027265": "Christmas at Falstone Castle",
    "P5127561": "For Elise",
    "P6073551": "Anne Regular Scripture Tote",
    "P6096125": "Quad Combination Simulated Leather, Regular, Indexed (Limited Edition Color)",
    "P6074927": "Quad Combination Simulated Leather, Regular Indexed (Color Options)",
    "P6079208": "Triple Combination Simulated Leather, Regular Indexed (Color Options)",
    "P6079204": "Holy Bible Simulated Leather, Regular Indexed (Color Options)",
    "P6088525": "Quad Combination Simulated Leather, Compact (Color Options)",
    "P6026445": "Regular Scripture Tote Backpack",
    "PR00001434": "Enoch Large Scripture Tote",
    "P6087552": "Regular Bow Scripture Tote",
    "P6085110": "Double Zipper with Strap Regular Scripture Tote",
    "PR00001860": "Learning the Great Fundamentals",
    "PR00001661": "Direct Messages",
    "PR00001662": "Words Matter",
    "P5232737": "The Divine Gift of Forgiveness",
    "PR00001477": "Learning to Listen",
    "P3941679": "The Infinite Atonement",
    "PR00001671": "Spy Sisters Versus Snake Ten-Fangs",
    "PR00001045": "Forever Ripley",
    "PR815": "The Invincible List of Lani Li",
    "PR00001104": "War of the Wasteland (Janitors School of Garbage, Book 3)",
    "PR00001705": "Waiting with Wonder",
    "PR00002121": "Go and Do Missionary Bag",
    "P6024811": "The Companion Bag 2.0",
    "P6053198": "Classic Missionary Journal",
    "P6018191": "Study Missionary Journal",
    "P6053751": "Preach My Gospel (Second Edition)",
    "PR00002126": "The Next Ten Years",
    "PR00002139": "Preach My Gospel Mini Cover",
    "P5192615": "MissionAid Scripture Inserts",
    "PR00001690": "Your Guide to the Temple Endowment",
    "P6058665": "Slim Fit Temple Pants",
    "P6073269": "Mia Temple Dress",
    "PR00001589": "Men's White Leather Loafer Temple Shoe",
    "P6089266": "Abigail Temple Dress",
    "PR00002073": "Grace Temple Skirt",
    "PR00002077": "Tori Temple Blouse",
    "PR00002075": "Jane Temple Skirt",
    "P6088667": "Maggie Temple Dress",
    "P6089261": "Bridget Temple Dress",
    "PR00001982": "Joseph Vegan Leather Temple Bag",
    "P6079793": "Joshua Temple Bag",
    "P6073541": "Natalie Temple Bag",
    "P6053838": "Terra Temple Bag",
    "PR00001451": "Canvas Temple Bag",
    "P5135335": "Grace Temple Bag",
    "PR00001514": "Casey Temple Bag",
    "P5113580": "Anna Temple Bag",
    "P5209270": "Edwin Temple Bag Backpack",
    "PR00001988": "Mary Temple Bag",
    "P6070674": "Ali Temple Bag Backpack",
    "P3753740": "Marble Christus Statue",
    "P6000078": "Crystal Christus"
    };
  D.products.forEach((p) => { if (SITE_NAMES[p.id]) p.t = SITE_NAMES[p.id]; });
  /* Scriptures with a simulated leather binding also list under Scriptures > Simulated Leather (genuine leather has its own category). */
  const SIM_CAT = "church-resources_scriptures_simulated-leather-scriptures";
  D.products.forEach((p) => {
    if (p.fmt === "Simulated Leather" && p.cat.indexOf("church-resources_scriptures") === 0 && p.cat !== SIM_CAT && (p.also || []).indexOf(SIM_CAT) < 0) p.also = (p.also || []).concat(SIM_CAT);
  });
})();
/* One dimension format for every product: inches with a straight inch mark, " × " between measurements, each labeled
   (W × H for two measurements, L × W × H for three, or the source's own L/W/H letters). Single measurements: 6".
   Applied to size/dimension fields only (not Font size); values without a unit (apparel sizes like 28x30) are left alone. */
(function () {
  const U = '(?:"|\u2033|\u201d|inch(?:es)?\\b|in\\b)';
  const PART = new RegExp("(\\d+(?:\\.\\d+)?)\\s*(" + U + ")?\\s*([LWHD])?(?![a-z])", "g");
  const CHUNK = new RegExp("\\d+(?:\\.\\d+)?\\s*" + U + "?\\s*[LWHD]?(?:\\s*[x\u00d7]\\s*\\d+(?:\\.\\d+)?\\s*" + U + "?\\s*[LWHD]?(?![a-z]))+", "g");
  const fmt = v => {
    if (v == null) return v;
    const s = String(v);
    const one = s.match(new RegExp("^\\s*(\\d+(?:\\.\\d+)?)\\s*" + U + "\\s*$"));
    if (one) return one[1] + "\"";
    return s.replace(CHUNK, ch => {
      if (!new RegExp(U).test(ch) && !/\d\s*[LWHD]/.test(ch)) return ch;
      const parts = [...ch.matchAll(PART)].map(m => ({ n: m[1], l: m[3] }));
      const def = parts.length === 2 ? ["W", "H"] : ["L", "W", "H"];
      return parts.map((p, i) => p.n + "\" " + (p.l || def[i] || "")).map(x => x.trim()).join(" \u00d7 ");
    });
  };
  const isDim = k => /size|dimension/i.test(k) && !/font/i.test(k);
  const fixRows = rows => (rows || []).forEach(r => { if (isDim(r[0])) r[1] = fmt(r[1]); });
  const seen = new Set();
  const each = p => {
    if (!p || seen.has(p.id)) return;
    seen.add(p.id);
    if (p.size) p.size = fmt(p.size);
    if (p.sz) p.sz = fmt(p.sz);
    fixRows(p.det);
    const ex = D.extra(p.id);
    if (ex) fixRows(ex.spec);
  };
  D.products.forEach(p => { each(p); (p.sizeOpts || []).concat(p.formats || []).forEach(x => each(typeof x === "string" ? D.byId(x) : x)); });
  window.DB_FMT_DIM = fmt;
})();
const money = n => "$" + n.toFixed(2);
const initials = n => { const w = String(n || "").trim().split(/\s+/).filter(Boolean); return ((w[0] || "")[0] || "").toUpperCase() + (w.length > 1 ? w[w.length - 1][0].toUpperCase() : ""); };
const IMPRINT_FEE = 12.99;
window.IMPRINT_FEE = IMPRINT_FEE;
const lineEach = x => x.p.price + (x.l.imprint ? IMPRINT_FEE : 0);
const PriceBreak = ({ x, total, itemLabel }) => {
  const q = x.l.q;
  const row = (k, l, unit) => React.createElement("div", { className: "pbk-r", key: k }, React.createElement("span", null, l, q > 1 ? React.createElement("em", null, money(unit) + " \u00d7 " + q) : null), React.createElement("span", null, money(unit * q)));
  return React.createElement("div", { className: "pbk" }, row("i", itemLabel || "Item", x.p.price), row("f", "Imprint fee", IMPRINT_FEE), total ? React.createElement("div", { className: "pbk-r pbk-t", key: "t" }, React.createElement("span", null, "Total"), React.createElement("span", null, money(lineEach(x) * q))) : null);
};
const priceLabel = p => p.priceHigh ? money(p.price) + " \u2013 " + money(p.priceHigh) : money(p.price);
/* One canonical transform per asset so every request hits the same cached response. */
const RES = u => {
  if (!u) return u;
  const ids = window.__urlIds;
  const id = ids && ids[u];
  return id && window.__resources && window.__resources[id] || u;
};
window.RES = RES;
const thumb = url => RES(url) || "";
/* The CDN ignores resize params, so every surface shares one canonical URL per asset: one fetch, one decode, cached thereafter. */

/* Icons: Material Symbols Rounded through the design system's Icon component (variable font, weight 300, inherits currentColor).
   ICON_MAP translates the site's names to Material names. "-fill" names and rating stars set FILL 1, which marks the selected state.
   Facebook and Instagram are brand marks, rendered by Icon from the SVGs in assets/icons/. */
const ICON_MAP = {
  menu: "menu",
  user: "person",
  "user-fill": "person",
  "shopping-bag": "shopping_cart",
  x: "close",
  "arrow-left": "arrow_back",
  "arrow-right": "arrow_forward",
  truck: "local_shipping",
  minus: "remove",
  plus: "add",
  heart: "favorite",
  "heart-fill": "favorite",
  check: "check",
  checkmark_alt: "check",
  "chevron-down": "keyboard_arrow_down",
  "chevron-right": "keyboard_arrow_right",
  "chevron-up": "keyboard_arrow_up",
  "chevron-left": "chevron_left",
  chevron_left: "chevron_left",
  chevron_right: "chevron_right",
  store: "storefront",
  star: "star",
  search: "search",
  facebook: "facebook",
  instagram: "instagram",
  xmark_circle_fill: "cancel",
  info_circle: "info",
  exclamationmark_circle: "error",
  gift: "redeem",
  arrow_counterclockwise: "undo"
};
/* Material glyphs sit smaller in their box than the previous set; ICON_SCALE enlarges the glyph inside the same box so sizes match the earlier design. */
const ICON_SCALE = 1.5;
/* Per-glyph optical correction: shopping_cart draws taller than person, so it is reduced to match the account icon. */
const GLYPH_ADJ = {
  shopping_cart: 0.739
};
const GLYPH_WEIGHT = {
  shopping_cart: 400,
  local_shipping: 400
};
function Ico({
  name,
  size = 20,
  style,
  weight
}) {
  const g = ICON_MAP[name] || name;
  const fill = /-fill$/.test(name) && name !== "xmark_circle_fill" || name === "star";
  return /*#__PURE__*/React.createElement(Icon, {
    name: g,
    size: size,
    filled: fill,
    weight: weight || GLYPH_WEIGHT[g] || 300,
    className: "f7i" + (fill ? " ico-on" : ""),
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      overflow: "visible",
      fontSize: Math.round(size * ICON_SCALE * (GLYPH_ADJ[g] || 1)),
      ...style
    }
  });
}
window.DBIco = Ico;
window.DBStars = Stars;
/* Star ratings: the DS StarRating. Numeric sizes from older callers map to its sm / md / lg. */
function Stars({
  r,
  size = "sm",
  count
}) {
  const sz = typeof size === "string" ? size : size >= 22 ? "lg" : size >= 18 ? "md" : "sm";
  return /*#__PURE__*/React.createElement(DS.StarRating, {
    value: r || 0,
    size: sz,
    count: count
  });
}

const byName = s => { const m = /^([^,]+),\s*(.+)$/.exec(s || ""); return m ? m[2] + " " + m[1] : s || ""; };
/* Product cards: the DS ProductCard (one link, square image frame by default, the 2:3 book frame for lite cards that show the author, StarRating sm, Price md, one secondary sm action).
   The action follows the DS rule: Pre-order, View details (options or a price range), Notify me (out of stock), else Add to cart.
   Cards keep the DS fixed 192px at every width: grids use repeat(auto-fill, 192px) columns and rails scroll. */
/* Covers that follow the book image rule in product cards: the product trimmed of its margins and shadow edges, then (5212882) cropped
   to the 2:3 cover shape the book images have, or (5254477) trimmed of its white margins only. These crops used to be computed in the
   browser on every load (download, pixel scan, lossless re-encode, about 3 MB of PNG); they are now static files in assets/covers/. */
const COVER_STATIC = { "5254477": "assets/covers/5254477.jpg", "5212882": "assets/covers/5212882.jpg" };
function ProductCardBase({
  p,
  onOpen,
  onAdd,
  lite,
  onRemove,
  fixed,
  layout
}) {
  const cover23 = COVER_STATIC[p.id] || null;
  const hasOpts = !!(p.formats || p.sizeOpts || p.sizes || (p.colors && p.colors.length > 1) || p.personalize || (p.priceHigh && p.priceHigh !== p.price));
  const pre = !!(window.PDPX && window.PDPX.isPre(p));
  const out = !pre && !!(window.PDPX && window.PDPX.availOf && window.PDPX.availOf(p) === "out");
  const label = pre ? "Pre-order" : hasOpts ? "View details" : out ? "Notify me" : "Add to cart";
  return /*#__PURE__*/React.createElement(DS.ProductCard, {
    className: p.fillImg ? "pc pc-fill" : "pc",
    layout: layout,
    colors: !lite && p.colors && p.colors.length > 1 ? p.colors.map(c => ({
      name: c.n,
      swatch: c.sw,
      image: thumb(colorImg(p, c.n))
    })) : undefined,
    href: "#/p/" + p.id,
    onOpen: () => onOpen(p.id),
    image: cover23 || thumb(p.img[0]),
    title: p.t,
    frame: lite ? "book" : undefined,
    author: lite ? byName(p.by) : undefined,
    rating: lite ? undefined : p.rc ? p.r : 0,
    ratingCount: lite ? undefined : p.rc || 0,
    price: lite ? undefined : p.price,
    priceHigh: !lite && p.priceHigh && p.priceHigh !== p.price ? p.priceHigh : undefined,
    wasPrice: p.was,
    preorder: pre,
    bookshelfPlus: String(p.cat || "").indexOf("books_fiction") === 0,
    outOfStock: !lite && out,
    action: lite ? null : /*#__PURE__*/React.createElement(DS.Button, {
      variant: "secondary",
      size: "sm",
      onClick: () => hasOpts || out ? onOpen(p.id) : onAdd(p)
    }, label),
    extra: onRemove ? /*#__PURE__*/React.createElement(DS.IconButton, {
      variant: "outline",
      size: "sm",
      icon: "delete",
      label: "Remove from wishlist",
      onClick: () => onRemove(p.id)
    }) : null
  });
}
const ProductCard = React.memo(ProductCardBase);

/* Horizontal rail that reports its page index to a dot indicator */
function useRailDots() {
  const ref = useRef(null);
  const [state, setState] = useState({
    i: 0,
    n: 1
  });
  const measure = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    /* PDP gallery slides are spaced by a gap: one page = slide width + gap. Rails keep viewport-width paging. */
    const gp = el.closest && el.closest(".pdp-gal") ? parseFloat(getComputedStyle(el).columnGap) || 0 : 0;
    const step = el.clientWidth + gp;
    const n = Math.max(1, gp ? Math.round((el.scrollWidth + gp) / step) : Math.ceil(el.scrollWidth / el.clientWidth));
    const i = Math.min(n - 1, Math.round(el.scrollLeft / step));
    /* Only commit real changes: scroll fires dozens of times per swipe and every setState re-rendered the rail. */
    setState(s => s.i === i && s.n === n ? s : {
      i,
      n
    });
  }, []);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    measure();
    el.addEventListener("scroll", measure, {
      passive: true
    });
    window.addEventListener("resize", measure);
    /* Re-measure when slides change (e.g. a new color swaps the gallery) so dots and arrows stay in sync on touch. */
    const mo = new MutationObserver(measure);
    mo.observe(el, {
      childList: true
    });
    return () => {
      el.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
      mo.disconnect();
    };
  }, [measure]);
  return [ref, state];
}
function Dots({
  i,
  n
}) {
  if (n < 2) return null;
  return /*#__PURE__*/React.createElement("div", {
    className: "dots"
  }, Array.from({
    length: n
  }).map((_, k) => /*#__PURE__*/React.createElement("i", {
    key: k,
    className: k === i ? "on" : ""
  })));
}
function colorImg(p, c) {
  const o = c && p.colors ? p.colors.find(x => x.n === c) : null;
  return o && (o.gallery ? o.gallery[0] : o.img) || p.img[0];
}
function Wordmark() {
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("img", {
    className: "wm-e",
    src: window.__resources && window.__resources.emblem || "assets/emblem.svg",
    alt: ""
  }), /*#__PURE__*/React.createElement("img", {
    className: "wm-w",
    src: window.__resources && window.__resources.wordmark || "assets/wordmark.svg",
    alt: "Deseret Book"
  }));
}
function Header({
  noAnn,
  count,
  user,
  onMenu,
  onSearch,
  onHome,
  onBag,
  onAccount,
  search,
  onCloseSearch,
  onOpenProduct,
  onSearchAll,
  shipMin,
  onGoCat
}) {
  return /*#__PURE__*/React.createElement(React.Fragment, null, noAnn ? null : /*#__PURE__*/React.createElement("div", {
    className: "ann"
  }, "FREE SHIPPING on orders of $", shipMin || 49, " or more. Exclusions apply."), /*#__PURE__*/React.createElement("header", {
    className: "hdr" + (search ? " srch-on" : "")
  }, /*#__PURE__*/React.createElement("div", {
    className: "hdr-bar"
  }, /*#__PURE__*/React.createElement("div", {
    className: "hdr-in"
  }, /*#__PURE__*/React.createElement("div", {
    className: "hdr-ico hdr-burger"
  }, /*#__PURE__*/React.createElement(DS.IconButton, {
    className: "iconbtn",
    icon: ICON_MAP["menu"] || "menu",
    label: "Open menu",
    onClick: onMenu,
    size: "md",
    iconSize: 22
  })), /*#__PURE__*/React.createElement("button", {
    className: "wordmark",
    onClick: onHome,
    "aria-label": "Deseret Book home"
  }, /*#__PURE__*/React.createElement(Wordmark, null)), /*#__PURE__*/React.createElement("div", {
    className: "hdr-ico hdr-acts",
    style: {
      justifyContent: "flex-end"
    }
  }, /*#__PURE__*/React.createElement("button", {
    className: "iconbtn",
    onClick: onAccount,
    "aria-label": user ? "Account, " + user.name : "Account"
  }, /*#__PURE__*/React.createElement(Ico, {
    name: "user",
    size: 20
  }), /*#__PURE__*/React.createElement("span", {
    className: "ico-lab"
  }, user && user.name ? String(user.name).trim().split(/\s+/)[0] : "Account")), /*#__PURE__*/React.createElement("button", {
    className: "iconbtn",
    onClick: onBag,
    "aria-label": "Cart, " + count + " items"
  }, /*#__PURE__*/React.createElement(DS.CountBadge, {
    variant: "pill",
    count: count,
    "aria-hidden": true
  }), /*#__PURE__*/React.createElement("span", {
    className: "ico-lab"
  }, "Cart")))), /*#__PURE__*/React.createElement("div", {
    className: "hdr-srch"
  }, /*#__PURE__*/React.createElement(HeaderSearch, {
    open: search,
    onOpen: onSearch,
    onClose: onCloseSearch,
    onOpenProduct: onOpenProduct,
    onSearchAll: onSearchAll
  }))), /*#__PURE__*/React.createElement(NavBar, {
    onGo: onGoCat,
    disabled: !!search
  })));
}

/* Desktop menu levels, mirroring deseretbook.com. Items with no counterpart category in the catalog link to their nearest parent. A "#" id is a route. */
const DESK_MENU = (() => {
  const m = (n, id, sub) => ({ id, n, sub });
  return [
    m("Christmas", "christmas", [m("Nativities", "christmas_nativities"), m("Christmas Books", "christmas_christmas-books"), m("Christmas Cards", "christmas_christmas-cards"), m("Christmas Ornaments", "christmas_christmas-ornaments")]),
    m("Books", "books", [
      m("Fiction", "books_fiction", [m("Romance", "books_fiction_romance"), m("Historical Fiction", "books_fiction_historical-fiction"), m("Mystery and Suspense", "books_fiction_mystery-and-suspense"), m("Teen Fiction", "books_fiction_teen-fiction")]),
      m("Gospel Voices", "books_gospel-voices", [m("Art Books", "books_gospel-voices_art-books"), m("Foreign Language", "books_gospel-voices"), m("General Authority Books", "books_gospel-voices_general-authority-books"), m("Inspiration", "books_gospel-voices_inspiration"), m("Remembrance Books", "books_gospel-voices"), m("Temple Books", "books_gospel-voices_temple-books")]),
      m("Nonfiction", "books_nonfiction", [m("Biography", "books_nonfiction_biography"), m("Family and Parenting", "books_nonfiction_family-and-parenting"), m("History", "books_nonfiction_history"), m("Self-Improvement", "books_nonfiction_self-improvement")])]),
    m("Scriptures", "church-resources_scriptures"),
    m("Baptism", "baptism"),
    m("Church Resources", "church-resources", [
      m("Scriptures", "church-resources_scriptures", [m("Foreign Language Scriptures", "church-resources_scriptures"), m("Genuine Leather Scriptures", "church-resources_scriptures_genuine-leather-scriptures"), m("Scripture Accessories", "church-resources_scriptures"), m("Scripture Journal Editions", "church-resources_scriptures_scripture-journal-editions"), m("Simulated Leather Scriptures", "church-resources_scriptures_simulated-leather-scriptures")]),
      m("Church Distribution", "church-resources_church-distribution", ["Church Curriculum", "Distribution Scriptures", "Primary", "Self Reliance"].map(x => m(x, "church-resources_church-distribution"))),
      m("Teaching Helps", "church-resources_teaching-helps", ["The Red Headed Hostess", "General Conference Resources", "Youth Theme", "Elders Quorum", "Primary", "Relief Society", "Sunday School", "Youth"].map(x => m(x, "church-resources_teaching-helps"))),
      m("Prints", "church-resources_prints")]),
    m("Games & Puzzles", "games-puzzles"),
    m("Fine Art", "art", [m("Wall Art", "art_wall-art"), m("Temple Art", "art_temple-art"), m("Statues", "art_statues"), m("Savior Art", "art_savior-art"), m("D\u00e9cor", "art_decor")]),
    m("Missionary", "missionary", [m("Accessories", "missionary_accessories"), m("Bags", "missionary_bags"), m("Books", "missionary_books"), m("Jewelry", "missionary_jewelry"), m("Journals", "missionary_journals")]),
    m("Temple Worship", "temple-worship", [m("Temple Accessories", "temple-worship_temple-accessories", [m("Family Name Holders", "temple-worship_temple-accessories"), m("Temple Recommend Holders", "temple-worship_temple-accessories")]), m("Temple Bags", "temple-worship_temple-bags"), m("Temple Clothing", "temple-worship_temple-clothing")]),
    m("Bookshelf+", "#/bookshelf-plus", [m("Gift a Subscription", "#/info/gift-a-subscription"), m("Redeem a Gifted Subscription", "#/info/redeem-a-gifted-subscription")]),
    m("Clearance", "clearance")
  ];
})();

/* Desktop-only category bar with cascading dropdowns. Hidden below 1024px. */
function NavBar({
  onGo,
  disabled
}) {
  const [open, setOpen] = useState(null);
  const go = id => {
    setOpen(null);
    onGo(id);
  };
  useEffect(() => {
    if (disabled) setOpen(null);
  }, [disabled]);
  return /*#__PURE__*/React.createElement("nav", {
    className: "dnav",
    onMouseLeave: () => setOpen(null),
    "aria-label": "Shop categories"
  }, /*#__PURE__*/React.createElement("div", {
    className: "dnav-in"
  }, DESK_MENU.map((n, i) => {
    const has = n.sub && n.sub.length;
    return /*#__PURE__*/React.createElement("div", {
      className: "dnav-i" + (i >= DESK_MENU.length - 3 ? " dd-end" : ""),
      key: n.id,
      onMouseEnter: () => setOpen(has && !disabled ? n.id : null)
    }, /*#__PURE__*/React.createElement("button", {
      className: "dnav-b" + (open === n.id ? " on" : ""),
      onClick: () => go(n.id),
      "aria-expanded": open === n.id
    }, n.n), has && open === n.id && !disabled ? /*#__PURE__*/React.createElement("div", {
      className: "dd"
    }, /*#__PURE__*/React.createElement(DdList, {
      items: n.sub,
      go: go,
      parent: n
    })) : null);
  })));
}
/* Cascading dropdown list: each level opens the next as a flyout to its right. */
function DdList({
  items,
  go,
  parent
}) {
  const e = React.createElement;
  return e("ul", {
    className: "dd-l",
    role: "menu"
  }, items.map(s => {
    const kids = s.sub && s.sub.length;
    return e("li", {
      className: "dd-i",
      key: s.id,
      role: "none"
    }, e("button", {
      className: "dd-b",
      role: "menuitem",
      "aria-haspopup": kids ? "true" : undefined,
      onClick: () => go(s.id)
    }, e("span", null, s.n), kids ? e(Ico, {
      name: "chevron-right",
      size: 16
    }) : null), kids ? e("div", {
      className: "dd dd-fly"
    }, e(DdList, {
      items: s.sub,
      go: go,
      parent: s
    })) : null);
  }));
}
function NavNode({
  node,
  depth,
  onGo
}) {
  const [open, setOpen] = useState(false);
  const has = node.sub && node.sub.length;
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("button", {
    className: "nav-row" + (depth ? " l" + (depth + 1) : ""),
    onClick: () => has ? setOpen(!open) : onGo(node.id)
  }, /*#__PURE__*/React.createElement("span", null, node.n), has ? /*#__PURE__*/React.createElement("span", {
    style: {
      transform: open ? "rotate(180deg)" : "none",
      transition: "transform 180ms",
      display: "grid"
    }
  }, /*#__PURE__*/React.createElement(Ico, {
    name: "chevron-down",
    size: 16
  })) : /*#__PURE__*/React.createElement(Ico, {
    name: "arrow-right",
    size: 14
  })), has && open ? node.sub.map(s => /*#__PURE__*/React.createElement(NavNode, {
    key: s.id,
    node: s,
    depth: depth + 1,
    onGo: onGo
  })) : null, has && open && depth === 0 ? /*#__PURE__*/React.createElement("button", {
    className: "nav-row l2",
    onClick: () => onGo(node.id)
  }, /*#__PURE__*/React.createElement("span", null, "Shop all ", node.n), /*#__PURE__*/React.createElement(Ico, {
    name: "arrow-right",
    size: 14
  })) : null);
}
function Drawer({
  open,
  onClose,
  onGo,
  onAccount,
  onRoute,
  user
}) {
  return /*#__PURE__*/React.createElement(DS.Drawer, {
    open: open,
    onClose: onClose,
    side: "left",
    className: "menu-d",
    "aria-label": "Menu",
    closeLabel: "Close menu",
    padded: false,
    header: /*#__PURE__*/React.createElement("span", {
      className: "wordmark"
    }, /*#__PURE__*/React.createElement(Wordmark, null))
  }, D.nav.map(n => /*#__PURE__*/React.createElement(NavNode, {
    key: n.id,
    node: n,
    depth: 0,
    onGo: onGo
  })), /*#__PURE__*/React.createElement("div", {
    className: "nav-foot"
  }, /*#__PURE__*/React.createElement("button", {
    style: {
      fontSize: 13,
      color: "var(--teal)",
      textAlign: "left"
    },
    onClick: () => {
      onClose();
      onAccount();
    }
  }, user ? "My Account" : "Sign In"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "nav-foot-l",
    onClick: () => {
      onClose();
      onRoute("#/account/wishlist");
    }
  }, "Wishlist"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "nav-foot-l",
    onClick: () => {
      onClose();
      onRoute("#/stores");
    }
  }, "Find My Store")));
}
/* Site search. One index per product: name, full source name, author (both "Eden, Sarah M." and "Sarah M. Eden"),
   every category on its trail, format and details. A query matches when every word (2+ letters) starts a word somewhere
   in the index, singular or plural ("totes" finds "Tote"). Ranked by where the words matched: name, then author, then
   format and key details (the tags beside the rating), then category, then other details; a name that contains the whole query ranks first. Used by the header panel and #/search/<q>. */
const SEARCH = (function () {
  const norm = v => String(v || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[’']/g, "").replace(/[^a-z0-9]+/g, " ").trim();
  const stem = w => w.length > 3 && /[^s]s$/.test(w) ? w.replace(/ies$/, "y").replace(/s$/, "") : w;
  const words = v => norm(v).split(" ").filter(Boolean).map(stem);
  let idx = null;
  const build = () => D.products.map(p => {
    const by = p.by && p.by !== "Deseret Book" ? p.by : "";
    const byFlip = by.indexOf(",") > -1 ? by.split(",").slice(1).join(" ") + " " + by.split(",")[0] : "";
    const trail = D.plp ? [p.cat].concat(p.also || []).reduce((a, c) => a.concat(D.plp.trail(c), [c]), []) : [p.cat];
    const key = (p.keyDet || []).concat(p.fmt || "");
    const det = (p.det || []).map(r => r[1]).concat(p.full || "");
    return { p, t: norm(p.t), f: [[words(p.t), 10], [words(by + " " + byFlip), 6], [words(key.join(" ")), 5], [words(trail.map(c => D.catName(c)).join(" ")), 3], [words(det.join(" ")), 2]] };
  });
  const find = q => {
    const qw = words(q).filter((w, i, a) => w.length > 1 || a.length === 1);
    if (!qw.length) return [];
    if (!idx) idx = build();
    const phrase = norm(q);
    const out = [];
    idx.forEach(e => {
      let score = 0;
      for (const w of qw) {
        let best = 0;
        for (const [ws, wt] of e.f) if (wt > best && ws.some(x => x.indexOf(w) === 0)) best = wt;
        if (!best) return;
        score += best;
      }
      if (e.t.indexOf(phrase) === 0) score += 30;else if (e.t.indexOf(phrase) > -1) score += 20;
      out.push([score, e.p]);
    });
    return out.sort((a, b) => b[0] - a[0] || (b[1].rc || 0) - (a[1].rc || 0)).map(x => x[1]);
  };
  return { find };
})();
window.DBSearch = SEARCH.find;
/* Header search: the field opens a panel with popular searches, then up to 6 matches as you type and a "See all"
   row. Enter (or See all) opens the full results page; Escape or Cancel closes; arrow keys move through the rows. */
const SRCH_MAX = 6;
function HeaderSearch({
  open,
  onOpen,
  onClose,
  onOpenProduct,
  onSearchAll
}) {
  const [q, setQ] = useState("");
  const wrapRef = useRef(null);
  useEffect(() => {
    const el = document.getElementById("hdr-q");
    if (open && el && document.activeElement !== el) el.focus();
    if (!open) { setQ(""); if (el && document.activeElement === el) el.blur(); }
  }, [open]);
  useEffect(() => {
    if (!open) return;
    const away = e => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        if (document.getElementById("hdr-q")) document.getElementById("hdr-q").blur();
        onClose();
      }
    };
    document.addEventListener("pointerdown", away, true);
    return () => document.removeEventListener("pointerdown", away, true);
  }, [open, onClose]);
  const term = q.trim();
  const all = term.length < 2 ? [] : SEARCH.find(term);
  const hits = all.slice(0, SRCH_MAX);
  const suggestions = ["Scriptures", "Sarah M. Eden", "Scripture totes", "Journal edition", "Quad combination"];
  const submit = e => {
    if (e) e.preventDefault();
    if (term.length < 2) return;
    onSearchAll(term);
    onClose();
  };
  const keys = e => {
    if (e.key === "Escape") {
      e.preventDefault();
      onClose();
      return;
    }
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    const rows = wrapRef.current ? [...wrapRef.current.querySelectorAll(".srch-panel .srow, .srch-panel .srch-all, .srch-panel .chip")] : [];
    if (!rows.length) return;
    e.preventDefault();
    const at = rows.indexOf(document.activeElement);
    if (e.key === "ArrowDown") (rows[at + 1] || rows[0]).focus();else if (at <= 0) document.getElementById("hdr-q").focus();else rows[at - 1].focus();
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "srch",
    ref: wrapRef,
    onKeyDown: open ? keys : undefined,
    style: {
      marginBottom: 4
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "srch-row"
  }, /* One DS Input in both states (search icon left, hairline pill), so opening never changes the field; focusing or typing opens the panel. */
  /*#__PURE__*/React.createElement("form", {
    className: "srch-f open",
    role: "search",
    onSubmit: submit
  }, /*#__PURE__*/React.createElement(DS.Input, {
    id: "hdr-q",
    type: "search",
    enterKeyHint: "search",
    autoComplete: "off",
    icon: "search",
    style: { flex: 1 },
    value: q,
    onFocus: () => { if (!open) onOpen(); },
    onClick: () => { if (!open) onOpen(); },
    onChange: e => { setQ(e.target.value); if (!open) onOpen(); },
    placeholder: "Search books, scriptures, gifts",
    "aria-label": "Search",
    "aria-expanded": open,
    "aria-controls": "hdr-srch-panel"
  })), open ? /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "srch-cancel",
    onClick: onClose
  }, "Cancel") : null), /*#__PURE__*/React.createElement("div", {
    id: "hdr-srch-panel",
    className: "srch-panel" + (open ? " on" : ""),
    "aria-hidden": !open
  }, term.length < 2 ? /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "16px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "lab",
    style: {
      marginBottom: 12
    }
  }, "Popular searches"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      gap: 8
    }
  }, suggestions.map(sg => /*#__PURE__*/React.createElement(DS.Tag, {
    key: sg,
    className: "chip",
    role: "button",
    tabIndex: 0,
    style: { cursor: "pointer" },
    onClick: () => setQ(sg),
    onKeyDown: e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setQ(sg); } }
  }, sg)))) : hits.length ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("p", {
    className: "srch-n",
    role: "status"
  }, all.length + (all.length === 1 ? " result" : " results")), hits.map(p => /*#__PURE__*/React.createElement("button", {
    type: "button",
    key: p.id,
    className: "srow",
    onClick: () => {
      onOpenProduct(p.id);
      onClose();
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "th"
  }, /*#__PURE__*/React.createElement("img", {
    src: thumb(p.img[0]),
    alt: "",
    loading: "lazy",
    decoding: "async"
  })), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("span", {
    className: "t"
  }, p.t), p.by && p.by !== "Deseret Book" ? /*#__PURE__*/React.createElement("span", {
    className: "p"
  }, byName(p.by)) : null, /*#__PURE__*/React.createElement("span", {
    className: "p"
  }, priceLabel(p))))), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "srch-all",
    onClick: submit
  }, /*#__PURE__*/React.createElement("span", {
    className: "ul-t"
  }, all.length > SRCH_MAX ? "See all " + all.length + " results" : "View results page"), /*#__PURE__*/React.createElement(Ico, {
    name: "arrow_forward",
    size: 18
  }))) : /*#__PURE__*/React.createElement(DS.EmptyState, { align: "start", role: "status" }, "No results for “", term, "”. Try a title, an author, or a category.")));
}
function Newsletter() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  const [err, setErr] = useState("");
  const [ask, setAsk] = useState(false);
  const [first, setFirst] = useState("");
  const [last, setLast] = useState("");
  const [phone, setPhone] = useState("");
  const [nameErr, setNameErr] = useState("");
  const [phoneErr, setPhoneErr] = useState("");
  const submit = e => {
    e.preventDefault();
    if (!/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(email)) {
      setErr("Enter a valid email address.");
      return;
    }
    setErr("");
    setAsk(true);
  };
  const finish = e => {
    e.preventDefault();
    if (!first.trim() || !last.trim()) {
      setNameErr("Enter your first and last name.");
      return;
    }
    if (phone.trim() && !/^[+()\d][\d\s().+-]{6,}$/.test(phone.trim())) {
      setPhoneErr("Enter a valid phone number, or leave it blank.");
      return;
    }
    setNameErr("");
    setPhoneErr("");
    setAsk(false);
    setDone(true);
  };
  return /*#__PURE__*/React.createElement("section", {
    className: "band news-band"
  }, /*#__PURE__*/React.createElement("div", {
    className: "band-card news-card"
  }, /*#__PURE__*/React.createElement("span", {
    className: "band-lab news-lab"
  }, /*#__PURE__*/React.createElement("span", {
    className: "news-h"
  }, "Sign up for discounts, news and limited-time offers"), /*#__PURE__*/React.createElement("span", {
    className: "news-sub"
  }, "New releases, member savings, and early access to sales, once a week.")), done ? /*#__PURE__*/React.createElement("span", {
    className: "news-ok"
  }, "You\u2019re on the list. We send one email a week.") : /*#__PURE__*/React.createElement("div", {
    className: "news-field"
  }, /*#__PURE__*/React.createElement("form", {
    className: "news-form",
    onSubmit: submit,
    noValidate: true
  }, /*#__PURE__*/React.createElement(DS.Input, {
    type: "email",
    error: !!(err),
    value: email,
    onChange: e => setEmail(e.target.value),
    placeholder: "Email address",
    "aria-label": "Email address",
    "aria-invalid": err ? true : undefined
  }), /*#__PURE__*/React.createElement(DSB, {
    className: "sub",
    type: "submit"
  }, "SUBSCRIBE")), err ? /*#__PURE__*/React.createElement("span", {
    className: "field-err"
  }, err) : null)), /*#__PURE__*/React.createElement(DS.Dialog, {
    open: ask,
    onClose: () => setAsk(false),
    size: "md",
    title: "Complete Your Subscription",
    description: "Tell us your name so we can address our emails to you.",
    footer: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(DS.Button, {
      type: "button",
      variant: "secondary",
      size: "md",
      onClick: () => setAsk(false)
    }, "Cancel"), /*#__PURE__*/React.createElement(DS.Button, {
      type: "submit",
      form: "news-name-form",
      size: "md"
    }, "Complete subscription"))
  }, /*#__PURE__*/React.createElement("form", {
    id: "news-name-form",
    onSubmit: finish,
    noValidate: true,
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 16
    }
  }, /*#__PURE__*/React.createElement(DS.Input, {
    label: "First name",
    type: "text",
    error: nameErr && !first.trim() ? "Enter your first name." : undefined,
    value: first,
    onChange: e => setFirst(e.target.value),
    autoComplete: "given-name"
  }), /*#__PURE__*/React.createElement(DS.Input, {
    label: "Last name",
    type: "text",
    error: nameErr && !last.trim() ? "Enter your last name." : undefined,
    value: last,
    onChange: e => setLast(e.target.value),
    autoComplete: "family-name"
  }), /*#__PURE__*/React.createElement(DS.Input, {
    label: "Phone number (optional)",
    type: "tel",
    error: phoneErr || undefined,
    value: phone,
    onChange: e => setPhone(e.target.value),
    autoComplete: "tel"
  }))));
}
function FooterNews() {
  const [email, setEmail] = useState("");
  const [err, setErr] = useState("");
  const [done, setDone] = useState(false);
  const submit = e => {
    e.preventDefault();
    if (!/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(email)) {
      setErr("Enter a valid email address.");
      return;
    }
    setErr("");
    setDone(true);
  };
  return /*#__PURE__*/React.createElement("form", {
    className: "ftr-news",
    onSubmit: submit,
    noValidate: true
  }, /*#__PURE__*/React.createElement("label", {
    className: "ftr-news-l",
    htmlFor: "ftr-news-email"
  }, "Sign up for discounts, news, and limited-time offers"), done ? /*#__PURE__*/React.createElement("p", {
    className: "ftr-news-ok",
    role: "status"
  }, /*#__PURE__*/React.createElement(Ico, {
    name: "check_circle",
    size: 16
  }), "Thanks. We\u2019ll send offers to " + email + ".") : /*#__PURE__*/React.createElement("div", {
    className: "ftr-news-r"
  }, /*#__PURE__*/React.createElement(DS.Input, {
    id: "ftr-news-email",
    type: "email",
    value: email,
    onChange: e => setEmail(e.target.value),
    placeholder: "Email address",
    autoComplete: "email",
    error: err || undefined
  }), /*#__PURE__*/React.createElement(DS.Button, {
    type: "submit",
    size: "md",
    className: "ftr-news-b"
  }, "Subscribe")));
}
function Footer({
  onGo,
  onStore
}) {
  return /*#__PURE__*/React.createElement("footer", {
    className: "ftr fx"
  }, /*#__PURE__*/React.createElement("div", {
    className: "ftr-top"
  }, /*#__PURE__*/React.createElement(FooterNews, null), /*#__PURE__*/React.createElement("div", {
    className: "fx-acts"
  }, /*#__PURE__*/React.createElement(DS.Button, {
    variant: "secondary",
    size: "md",
    className: "ftr-store",
    onClick: onStore
  }, "Find my store"), /*#__PURE__*/React.createElement("div", {
    className: "social"
  }, /*#__PURE__*/React.createElement("a", {
    href: "https://www.facebook.com/DeseretBook/",
    target: "_blank",
    rel: "noopener noreferrer",
    "aria-label": "Deseret Book on Facebook (opens in a new tab)"
  }, /*#__PURE__*/React.createElement(Ico, {
    name: "facebook",
    size: 18
  })), /*#__PURE__*/React.createElement("a", {
    href: "https://www.instagram.com/deseretbook/",
    target: "_blank",
    rel: "noopener noreferrer",
    "aria-label": "Deseret Book on Instagram (opens in a new tab)"
  }, /*#__PURE__*/React.createElement(Ico, {
    name: "instagram",
    size: 18
  }))))), /*#__PURE__*/React.createElement("nav", {
    className: "fx-map",
    "aria-label": "Site map"
  }, Object.keys(D.footer).map(k => /*#__PURE__*/React.createElement("div", {
    className: "fx-row",
    key: k
  }, /*#__PURE__*/React.createElement("h2", {
    className: "db-eyebrow fx-k"
  }, k), /*#__PURE__*/React.createElement("ul", {
    className: "fx-l"
  }, D.footer[k].map(it => /*#__PURE__*/React.createElement("li", {
    key: it
  }, /*#__PURE__*/React.createElement("a", {
    href: "#/page",
    onClick: e => {
      e.preventDefault();
      onGo(it);
    }
  }, it))))))), /*#__PURE__*/React.createElement("div", {
    className: "fx-base"
  }, /*#__PURE__*/React.createElement("span", {
    className: "fx-copy"
  }, "\xA9 1996\u20132025 Deseret Book Company. All Rights Reserved."), /*#__PURE__*/React.createElement("ul", {
    className: "fx-legal"
  }, ["Product Submission Guidelines", "Manuscript Submissions", "Legal"].map(it => /*#__PURE__*/React.createElement("li", {
    key: it
  }, /*#__PURE__*/React.createElement("a", {
    href: "#/page",
    onClick: e => {
      e.preventDefault();
      onGo(it);
    }
  }, it))))));
}
const PROMOS = {
  SHELF10: {
    off: 0.1,
    lab: "10% off"
  },
  FREESHIP: {
    ship: true,
    lab: "Free shipping"
  }
};
function BagDrawer({
  open,
  onClose,
  cart,
  setQty,
  remove,
  clear,
  go,
  ship,
  onViewBag,
  onCheckout,
  added
}) {
  const s = ship || {};
  /* Phones: an add opens the bag on the item just added (added = {k, n}); scroll its line into view and mark it briefly. */
  const playedRef = useRef(0);
  useEffect(() => {
    if (!open || !added || added.n === playedRef.current) return;
    playedRef.current = added.n;
    const t = setTimeout(() => {
      const el = [...document.querySelectorAll(".bag-d .line[data-lk]")].find(n => n.getAttribute("data-lk") === added.k);
      if (!el) return;
      el.scrollIntoView({ block: "nearest", behavior: "smooth" });
      el.classList.remove("just-added");
      void el.offsetWidth;
      el.classList.add("just-added");
    }, 320);
    return () => clearTimeout(t);
  }, [open, added && added.n]);
  /* Only the open that follows an add plays the highlight: a later open of the bag leaves the lines plain. */
  useEffect(() => {
    if (!open) document.querySelectorAll(".bag-d .line.just-added").forEach(n => n.classList.remove("just-added"));
  }, [open]);
  const goal = s.threshold || 49;
  const [code, setCode] = useState("");
  const [promo, setPromo] = useState(null);
  const [err, setErr] = useState("");
  const [placed, setPlaced] = useState(false);
  useEffect(() => {
    if (open) setPlaced(false);
  }, [open]);
  const lines = cart.map(l => ({
    l,
    p: D.byId(l.id)
  })).filter(x => x.p);
  const sub = lines.reduce((s, x) => s + lineEach(x) * x.l.q, 0);
  const disc = promo && promo.off ? sub * promo.off : 0;
  const net = sub - disc;
  const left = Math.max(0, goal - net);
  const ok = net === 0 || net >= goal || promo && promo.ship;
  const shipCost = ok ? 0 : s.std || 5.99;
  const pct = Math.min(100, net / goal * 100);
  const apply = e => {
    e.preventDefault();
    const k = code.trim().toUpperCase();
    if (PROMOS[k]) {
      setPromo(Object.assign({
        code: k
      }, PROMOS[k]));
      setErr("");
      setCode("");
    } else {
      setPromo(null);
      setErr("That code isn\u2019t valid.");
    }
  };
  return /*#__PURE__*/React.createElement(DS.Drawer, {
    open: open,
    onClose: onClose,
    className: "bag-d",
    title: "Shopping Cart" + (lines.length ? " (" + lines.reduce((s, x) => s + x.l.q, 0) + ")" : ""),
    closeLabel: "Close cart",
    footer: !placed && lines.length ? /*#__PURE__*/React.createElement("div", {
    className: "bagd-f"
  }, /*#__PURE__*/React.createElement("div", {
    className: "r"
  }, /*#__PURE__*/React.createElement("span", null, "Subtotal"), /*#__PURE__*/React.createElement("span", null, money(sub))), disc ? /*#__PURE__*/React.createElement("div", {
    className: "r"
  }, /*#__PURE__*/React.createElement("span", null, "Discount"), /*#__PURE__*/React.createElement("span", null, "\u2212", money(disc))) : null, /*#__PURE__*/React.createElement("div", {
    className: "r"
  }, /*#__PURE__*/React.createElement("span", null, "Shipping"), /*#__PURE__*/React.createElement("span", null, shipCost ? money(shipCost) : "Free")), /*#__PURE__*/React.createElement("div", {
    className: "r grand"
  }, /*#__PURE__*/React.createElement("span", null, "Total"), /*#__PURE__*/React.createElement("span", null, money(net + shipCost))), /*#__PURE__*/React.createElement(DSB, {
    className: "btn-gold",
    style: {
      height: 48,
      padding: "0 24px",
      marginTop: 4
    },
    onClick: () => {
      if (onCheckout) {
        onCheckout(promo);
        return;
      }
      setPlaced(true);
      setPromo(null);
      setCode("");
      setErr("");
      clear();
    }
  }, "CHECKOUT"), onViewBag ? /*#__PURE__*/React.createElement(DS.Button, {
    variant: "ghost",
    size: "md",
    className: "bagd-view",
    onClick: () => onViewBag(promo),
    style: { alignSelf: "center" }
  }, "View cart") : null) : null
  }, placed ? /*#__PURE__*/React.createElement("div", {
    className: "bagd-b"
  }, /*#__PURE__*/React.createElement(DS.EmptyState, { icon: ICON_MAP["check"] || "check", title: "Order Placed", headingLevel: "h2", action: /*#__PURE__*/React.createElement(DSB, {
    className: "btn-gold",
    onClick: onClose
  }, "KEEP SHOPPING") }, "Thank you. A confirmation is on its way to your email, and your order will ship within two business days.")) : !lines.length ? /*#__PURE__*/React.createElement("div", {
    className: "bagd-b"
  }, /*#__PURE__*/React.createElement(DS.EmptyState, { icon: ICON_MAP["shopping-bag"] || "shopping-bag", title: "Your Cart Is Empty", headingLevel: "h2", action: /*#__PURE__*/React.createElement(DSB, {
    className: "btn-gold",
    onClick: onClose
  }, "START SHOPPING") }, "Books, journals, and art and home decor are waiting on the shelves.")) :  /*#__PURE__*/React.createElement("div", {
    className: "bagd-b"
  }, /*#__PURE__*/React.createElement("div", {
    className: "ship",
    style: {
      "--ship-accent": s.accent || "var(--db-yellow-300)",
      "--ship-h": (s.height || 6) + "px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "ship-t"
  }, /*#__PURE__*/React.createElement("span", {
    className: "ic"
  }, /*#__PURE__*/React.createElement(Ico, {
    name: left > 0 ? "truck" : "check",
    size: 14,
    weight: 600
  })), left > 0 ? /*#__PURE__*/React.createElement("span", null, "You\u2019re ", money(left), " away from ", /*#__PURE__*/React.createElement("strong", null, "free shipping"), ".") : /*#__PURE__*/React.createElement("span", null, "Your order ships ", /*#__PURE__*/React.createElement("strong", null, "free"), ".")), /*#__PURE__*/React.createElement("div", {
    className: "ship-bar"
  }, s.style === "segments" ? /*#__PURE__*/React.createElement("span", {
    className: "ship-seg"
  }, [0, 1, 2, 3, 4].map(k => /*#__PURE__*/React.createElement("i", {
    key: k,
    className: pct >= (k + 1) * 20 - 10 ? "on" : ""
  }))) : /*#__PURE__*/React.createElement("span", {
    className: "ship-track"
  }, /*#__PURE__*/React.createElement("i", {
    style: {
      width: pct + "%"
    }
  })), s.goalMark ? /*#__PURE__*/React.createElement("span", {
    className: "ship-goal"
  }, money(goal).replace(".00", "")) : null)), lines.map((x, i) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: x.l.key || i
  }, /*#__PURE__*/React.createElement(DS.Divider, {
    spacing: "none",
    className: "bagd-div"
  }), /*#__PURE__*/React.createElement("div", {
    className: "line",
    "data-lk": x.l.id + "|" + (x.l.color || "") + "|" + (x.l.imprint ? x.l.imprint.style + ":" + x.l.imprint.text : "")
  }, /*#__PURE__*/React.createElement("button", {
    className: "th",
    onClick: () => {
      onClose();
      go("#/p/" + x.p.id);
    }
  }, /*#__PURE__*/React.createElement(window.PDPX.CardImg, {
    src: thumb(colorImg(x.p, x.l.color))
  })), /*#__PURE__*/React.createElement("div", {
    className: "info"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bagd-top"
  }, /*#__PURE__*/React.createElement("button", {
    className: "t",
    style: {
      textAlign: "left"
    },
    onClick: () => {
      onClose();
      go("#/p/" + x.p.id);
    }
  }, x.p.t), /*#__PURE__*/React.createElement("span", {
    className: "bagd-lp"
  }, money(lineEach(x) * x.l.q))), x.l.color ? /*#__PURE__*/React.createElement("span", {
    className: "c"
  }, x.l.color) : null, window.PDPX && window.PDPX.isPre(x.p) ? /*#__PURE__*/React.createElement("span", {
    className: "c pre-c"
  }, window.PDPX.preLine(x.p)) : null, x.l.imprint ? /*#__PURE__*/React.createElement("span", {
    className: "c"
  }, "Imprint: \u201c" + x.l.imprint.text + "\u201d, " + x.l.imprint.style) : null, /*#__PURE__*/React.createElement("span", {
    className: "c"
  }, money(x.p.price), " each", x.l.imprint ? " + " + money(IMPRINT_FEE) + " imprint fee" : null), /*#__PURE__*/React.createElement("div", {
    className: "r"
  }, /*#__PURE__*/React.createElement(DS.QuantityStepper, {
    className: "qty-ds",
    size: "sm",
    min: 1,
    max: 20,
    value: x.l.q,
    onChange: v => setQty(i, v),
    label: "Quantity, " + x.p.t
  }), /* Remove: a small outline icon button with the trash can, beside the quantity stepper. */ /*#__PURE__*/React.createElement(DS.IconButton, {
    variant: "outline",
    size: "sm",
    icon: "delete",
    className: "bagd-rm",
    onClick: () => remove(i),
    label: "Remove " + x.p.t
  })))))), /*#__PURE__*/React.createElement(DS.Divider, {
    spacing: "none",
    className: "bagd-div bagd-div-promo"
  }), /*#__PURE__*/React.createElement("form", {
    className: "promo-row",
    onSubmit: apply
  }, /*#__PURE__*/React.createElement("label", {
    className: "lab",
    htmlFor: "promo"
  }, "Promo code"), /*#__PURE__*/React.createElement("div", {
    className: "promo-in"
  }, /*#__PURE__*/React.createElement(DS.Input, {
    id: "promo",
    value: code,
    onChange: e => setCode(e.target.value),
    placeholder: "Enter code",
    autoComplete: "off"
  }), /*#__PURE__*/React.createElement(DSB, {
    className: "btn-out",
    type: "submit",
    style: {
      height: 40,
      padding: "0 20px"
    }
  }, "APPLY")), promo ? /*#__PURE__*/React.createElement("span", {
    className: "promo-ok"
  }, promo.code, " applied \u2014 ", promo.lab, /*#__PURE__*/React.createElement(DS.Button, {
    type: "button",
    variant: "ghost",
    size: "sm",
    onClick: () => setPromo(null)
  }, "Remove")) : null, err ? /*#__PURE__*/React.createElement("span", {
    className: "promo-err"
  }, err) : null)));
}
const ACCT_LINKS = ["Account Information", "Orders", "Wishlist", "Addresses", "Payment methods", "Bookshelf+", "Platinum Rewards"];
const ACCT_GROUPS = [["Account", ["Account Information", "Addresses", "Payment methods", "Orders", "Wishlist", "Bookshelf+", "Platinum Rewards"]]];
const ACCT_LABEL = { "Bookshelf+": "Bookshelf+ Subscription", "Platinum Rewards": "Platinum Rewards Membership" };
const ACCT_ICON = { "Account Information": "person", "Orders": "package_2", "Wishlist": "favorite", "Addresses": "location_on", "Payment methods": "credit_card", "Bookshelf+": "headphones", "Platinum Rewards": "redeem" };
/* Account page (#/account/<section>): one page, three columns. Left column mirrors the account drawer; the right two show the selected section. */
const ACCT_SLUG = { "Orders": "orders", "Wishlist": "wishlist", "Addresses": "addresses", "Payment methods": "payment-methods", "Account Information": "account-information", "Platinum Rewards": "platinum-rewards", "Bookshelf+": "bookshelf-plus", "Subscriptions": "bookshelf-plus" };
const ACCT_BY_SLUG = Object.fromEntries(Object.entries(ACCT_SLUG).filter(([k]) => k !== "Subscriptions").map(([k, v]) => [v, k]));
function acctSection(route) {
  if (route === "#/wishlist") return "wishlist";
  if (route === "#/account/subscriptions/platinum-rewards") return "platinum-rewards";
  if (route === "#/account/subscriptions" || route === "#/account/subscriptions/bookshelf-plus") return "bookshelf-plus";
  if (route !== "#/account" && route.indexOf("#/account/") !== 0) return null;
  const seg = route.slice(10).split("/")[0];
  return !seg ? ACCT_SLUG[ACCT_GROUPS[0][1][0]] : ACCT_BY_SLUG[seg] ? seg : null;
}
function AcctNav({ section, onPick, className }) {
  const h = React.createElement;
  return h("nav", { className: "acp-nav" + (className ? " " + className : ""), "aria-label": "Account sections" }, ACCT_GROUPS.map(([g, items]) => h("div", { key: g, className: "acp-grp", role: "group", "aria-label": g }, g === "Subscriptions" ? null : h("span", { className: "db-eyebrow acp-eb" }, g), items.map(l => h("button", { key: l, type: "button", className: "acp-it" + (section === ACCT_SLUG[l] ? " on" : ""), "aria-current": section === ACCT_SLUG[l] ? "page" : undefined, onClick: () => onPick(l) }, h("span", { className: "acp-icw" }, l === "Bookshelf+" ? h("span", { className: "acp-ic acp-bsp", "aria-hidden": "true" }) : [h(DS.Icon, { key: "o", name: ACCT_ICON[l], size: 20, weight: 400, className: "acp-ic acp-ic-o" }), h(DS.Icon, { key: "f", name: ACCT_ICON[l], size: 20, weight: 400, filled: true, className: "acp-ic acp-ic-f" })]), h("span", null, ACCT_LABEL[l] || l))))));
}
function AcctAuthPage({ onSignIn, go }) {
  const h = React.createElement;
  const [mode, setMode] = useState("signin");
  const CO = window.FP && window.FP.CheckOrderBody;
  return h("div", { className: "acp-auth acp-auth-2", "data-screen-label": mode === "create" ? "Create Account" : "Sign In" },
    h("div", { className: "acp-col" },
      h("h1", null, mode === "create" ? "Create Account" : "Sign In"),
      h(AcctAuth, { mode: mode, setMode: setMode, onSignIn: onSignIn, idp: "acpa-", onForgot: () => go("#/info/" + window.FP_SLUG("Contact Us")) })),
    CO ? h("div", { className: "acp-col acp-co" },
      h("h2", null, "Check Order Status"),
      h("p", { className: "acct-lede" }, "No account needed. Enter your order number and the email used at checkout to see where your shipment is."),
      h(CO, { go: go, user: null, variant: "secondary" })) : null);
}
function AccountPage({ user, subs, section, go, route, onSignIn, onSignOut, children }) {
  const h = React.createElement;
  /* Phones (below 640px): #/account is the menu alone; a section opens as a full-screen page with a back arrow. From 640px the menu and the section sit side by side. */
  const [mob, setMob] = useState(() => !!(window.matchMedia && window.matchMedia("(max-width:639px)").matches));
  useEffect(() => {
    if (!window.matchMedia) return;
    const mq = window.matchMedia("(max-width:639px)"), on = () => setMob(mq.matches);
    on();
    mq.addEventListener ? mq.addEventListener("change", on) : mq.addListener(on);
    return () => { mq.removeEventListener ? mq.removeEventListener("change", on) : mq.removeListener(on); };
  }, []);
  if (!user) return h(AcctAuthPage, { onSignIn: onSignIn, go: go });
  const root = route === "#/account";
  const back = () => go(/^#\/account\/orders\/./.test(route || "") ? "#/account/orders" : "#/account");
  return h("div", { className: "acp " + (root ? "is-root" : "is-sec"), "data-screen-label": "My Account" },
    h("aside", { className: "acp-side", "aria-label": "My account" },
      h("div", { className: "acct-id" }, h("span", { className: "acct-av" }, initials(user.name)),
        h("span", { className: "acct-meta" }, h("strong", null, user.name), subs && subs.platinum ? h("span", { className: "acct-tier" }, SUB_POINTS + " Platinum Points") : null)),
      h(AcctNav, { section: root && mob ? null : section, onPick: l => go("#/account/" + ACCT_SLUG[l]) }),
      h(DSB, { className: "btn-out acct-signout", onClick: onSignOut }, "Sign out")),
    h("div", { className: "acp-main" },
      h("div", { className: "acp-back-bar" }, h(DS.Button, { className: "acp-back", variant: "ghost", size: "sm", icon: "arrow_back", onClick: back }, /^#\/account\/orders\/./.test(route || "") ? "Orders" : "My Account")),
      children));
}
/* Sign in / create account form: used by the account drawer and by the account page when signed out. */
function AcctAuth({
  mode,
  setMode,
  onSignIn,
  onForgot,
  onCheckOrder,
  idp = "acct-"
}) {
  const [name, setName] = useState("Sarah Johnson");
  const [email, setEmail] = useState("sarah.johnson@example.com");
  const [pw, setPw] = useState("password123");
  const [birth, setBirth] = useState("");
  const [phone, setPhone] = useState("");
  const [err, setErr] = useState("");
  const create = mode === "create";
  const submit = e => {
    e.preventDefault();
    if (create && name.trim().length < 2) {
      setErr("Enter your name.");
      return;
    }
    if (!/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(email)) {
      setErr("Enter a valid email address.");
      return;
    }
    if (pw.length < 4) {
      setErr(create ? "Choose a password of at least four characters." : "Enter your password.");
      return;
    }
    if (create && birth && birth > new Date().toISOString().slice(0, 10)) {
      setErr("Birthday can\u2019t be in the future.");
      return;
    }
    if (create && phone.trim() && !/^[+()\d][\d\s().+-]{6,}$/.test(phone.trim())) {
      setErr("Enter a valid phone number, or leave it blank.");
      return;
    }
    setErr("");
    setPw("");
    const nm = create ? name.trim() : email.split("@")[0].replace(/[._]/g, " ").replace(/\b\w/g, c => c.toUpperCase());
    if (create && window.AccountMock && window.AccountMock.setBirth) window.AccountMock.setBirth(birth, { name: nm, email: email });
    onSignIn({
      name: nm,
      email: email,
      birth: create ? birth : undefined,
      phone: create && phone.trim() ? phone.trim() : undefined
    });
  };
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("p", {
    className: "acct-lede"
  }, create ? "Create an account to track orders, save addresses, and keep a wishlist." : "Sign in to see your orders, saved addresses, and Bookshelf Plus library."), /*#__PURE__*/React.createElement("form", {
    className: "acct-form",
    onSubmit: submit,
    noValidate: true
  }, create ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("label", {
    className: "lab",
    htmlFor: idp + "name"
  }, "Full name"), /*#__PURE__*/React.createElement(DS.Input, {
    id: idp + "name",
    value: name,
    onChange: e => setName(e.target.value),
    placeholder: "First and last name",
    autoComplete: "name"
  })) : null, /*#__PURE__*/React.createElement("label", {
    className: "lab",
    htmlFor: idp + "email"
  }, "Email address"), /*#__PURE__*/React.createElement(DS.Input, {
    id: idp + "email",
    type: "email",
    value: email,
    onChange: e => setEmail(e.target.value),
    placeholder: "you@example.com",
    autoComplete: "email"
  }), /*#__PURE__*/React.createElement("label", {
    className: "lab",
    htmlFor: idp + "pw"
  }, "Password"), /*#__PURE__*/React.createElement(DS.Input, {
    id: idp + "pw",
    type: "password",
    value: pw,
    onChange: e => setPw(e.target.value),
    placeholder: "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022",
    autoComplete: create ? "new-password" : "current-password"
  }), create ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("label", {
    className: "lab",
    htmlFor: idp + "birth"
  }, "Birthday (optional)"), /*#__PURE__*/React.createElement(DS.Input, {
    id: idp + "birth",
    type: "date",
    value: birth,
    max: new Date().toISOString().slice(0, 10),
    onChange: e => setBirth(e.target.value),
    autoComplete: "bday"
  }), /*#__PURE__*/React.createElement("label", {
    className: "lab",
    htmlFor: idp + "phone"
  }, "Phone number (optional)"), /*#__PURE__*/React.createElement(DS.Input, {
    id: idp + "phone",
    type: "tel",
    value: phone,
    onChange: e => setPhone(e.target.value),
    placeholder: "(801) 555-0123",
    autoComplete: "tel"
  })) : null, err ? /*#__PURE__*/React.createElement("span", {
    className: "promo-err"
  }, err) : null, /*#__PURE__*/React.createElement(DSB, {
    className: "btn-gold",
    type: "submit",
    style: {
      height: 48,
      padding: "0 24px",
      marginTop: 4
    }
  }, create ? "CREATE ACCOUNT" : "SIGN IN")), /*#__PURE__*/React.createElement("div", {
    className: "acct-alt"
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => {
      setErr("");
      setMode(create ? "signin" : "create");
    }
  }, create ? "Already have an account? Sign in" : "Create an account"), create ? null : /*#__PURE__*/React.createElement("button", {
    onClick: onForgot
  }, "Forgot password?"), onCheckOrder ? /*#__PURE__*/React.createElement("button", {
    onClick: onCheckOrder
  }, "Check order") : null));
}
function AccountDrawer({
  open,
  onClose,
  user,
  subs,
  onSignIn,
  onSignOut,
  onGo,
  onWishlist
}) {
  const [mode, setMode] = useState("signin");
  useEffect(() => {
    if (!open) setMode("signin");
  }, [open]);
  const create = mode === "create";
  return /*#__PURE__*/React.createElement(DS.Drawer, {
    open: open,
    onClose: onClose,
    className: "acct-d",
    title: user ? "My Account" : create ? "Create Account" : "Sign In",
    closeLabel: "Close account"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bagd-b"
  }, user ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "acct-id"
  }, /*#__PURE__*/React.createElement("span", {
    className: "acct-av"
  }, initials(user.name)), /*#__PURE__*/React.createElement("span", {
    className: "acct-meta"
  }, /*#__PURE__*/React.createElement("strong", null, user.name), subs && subs.platinum ? /*#__PURE__*/React.createElement("span", {
    className: "acct-tier"
  }, SUB_POINTS + " Platinum Points") : null)), subs && subs.bookshelf ? null : /*#__PURE__*/React.createElement(window.DBPromoBand, {
    className: "acct-pb",
    tone: "bookshelf",
    onClick: e => {
      if (e.target.closest("button")) return;
      onClose();
      onGo("Bookshelf Plus");
    },
    action: /*#__PURE__*/React.createElement(DS.Button, {
      size: "sm",
      "aria-label": "Learn more about Bookshelf+",
      onClick: () => {
        onClose();
        onGo("Bookshelf Plus");
      }
    }, "Learn more")
  }, "Your digital library and audiobooks"), /*#__PURE__*/React.createElement(AcctNav, {
    className: "acct-d-nav",
    onPick: l => {
      onClose();
      onGo("acct:" + l);
    }
  }), /*#__PURE__*/React.createElement(DSB, {
    className: "btn-out acct-signout",
    style: {
      alignSelf: "flex-end",
      marginTop: "auto"
    },
    onClick: onSignOut
  }, "Sign out")) : /*#__PURE__*/React.createElement(AcctAuth, {
    key: open ? "open" : "closed",
    mode: mode,
    setMode: setMode,
    onSignIn: onSignIn,
    onForgot: () => {
      onClose();
      onGo("Contact Us");
    },
    onCheckOrder: () => {
      onClose();
      onGo("Check Order");
    }
  })));
}
/* Thin wrapper over DS.Toast: keeps the last message through the exit fade. Tones pass through to the DS ("ok" is the legacy alias for success).
   Timing is owned by DS.Toast: temporary (default) toasts call onDismiss after `duration` (DS default 4000ms) with no close button;
   `persistent` toasts stay until the user closes them. */
function Toast(props) {
  const last = useRef(props);
  if (props.on) last.current = props;
  const {
    msg,
    action,
    seq,
    persistent,
    duration
  } = props.on ? props : last.current;
  const raw = (props.on ? props : last.current).tone || "neutral";
  const tone = raw === "ok" ? "success" : raw;
  const {
    onAction,
    onDismiss,
    on
  } = props;
  return /*#__PURE__*/React.createElement(DS.Toast, {
    open: !!on,
    tone: tone,
    message: msg,
    seq: seq,
    fixed: true,
    link: action ? { label: action, onClick: onAction } : undefined,
    onDismiss: onDismiss,
    persistent: !!persistent,
    duration: duration
  });
}
Object.assign(window, {
  DS,
  Ico,
  colorImg,
  Stars,
  ProductCard,
  useRailDots,
  Dots,
  Wordmark,
  Header,
  NavBar,
  Drawer,
  HeaderSearch,
  Newsletter,
  Footer,
  Toast,
  BagDrawer,
  AccountDrawer,
  money,
  priceLabel,
  thumb,
  D
});
/* src/screens.jsx */
const GV = "#/c/books_gospel-voices";
function Home({
  go,
  add
}) {
  const heroMq = "(max-width:639px)";
  const [heroMobile, setHeroMobile] = useState(() => window.matchMedia(heroMq).matches);
  useEffect(() => {
    const m = window.matchMedia(heroMq);
    const h = () => setHeroMobile(m.matches);
    m.addEventListener("change", h);
    return () => m.removeEventListener("change", h);
  }, []);
  const [conRef, conDots] = useRailDots();
  const trending = D.trending.map(id => D.byId(id)).filter(Boolean);
  const fineArt = D.fineArt.map(id => D.byId(id)).filter(Boolean);
  return /*#__PURE__*/React.createElement(React.Fragment, null, window.DB_TEST && window.DBTestHero ? /*#__PURE__*/React.createElement(window.DBTestHero, {
    go
  }) : true ? /*#__PURE__*/React.createElement("section", {
    className: "hero art ab-a",
    onClick: () => go(GV)
  }, /*#__PURE__*/React.createElement("div", {
    className: "art-img",
    "aria-hidden": "true"
  }), /*#__PURE__*/React.createElement("div", {
    className: "art-box"
  }, /*#__PURE__*/React.createElement("h1", {
    className: "ab-offer"
  }, "Remember Messages That Move You"), /*#__PURE__*/React.createElement(DSB, {
    className: "btn-gold"
  }, "Preorder Now"))) : /*#__PURE__*/React.createElement("section", {
    className: "hero art ab-b",
    onClick: () => go(GV)
  }, /*#__PURE__*/React.createElement("div", {
    className: "art-img",
    "aria-hidden": "true"
  }), /*#__PURE__*/React.createElement("div", {
    className: "art-box"
  }, /*#__PURE__*/React.createElement("h1", {
    className: "h-title"
  }, "Remember Messages That Move You"), /*#__PURE__*/React.createElement("p", {
    className: "hero-sub"
  }, "$5 Off Your Purchase of $50+ with Code Conference50"), /*#__PURE__*/React.createElement(DSB, {
    className: "btn-gold",
    onClick: () => go(GV)
  }, "Preorder Now"))), /*#__PURE__*/React.createElement("section", {
    className: "band"
  }, /*#__PURE__*/React.createElement(window.DBPromoBand, {
    layout: "band",
    tone: "bookshelf",
    href: "#/bookshelf-plus",
    onClick: e => {
      e.preventDefault();
      go("#/bookshelf-plus");
    },
    "aria-label": "Subscribe now to Bookshelf Plus",
    label: "Subscribe now and gain unlimited access to 4,000+ audiobooks & eBooks",
    subline: "Including books from gospel leaders, a full library of clean and compelling fiction, inspiring audiobooks, exclusive podcasts, and more."
  })), /*#__PURE__*/React.createElement("section", {
    className: "sect"
  }, /*#__PURE__*/React.createElement(DS.SectionHeading, {
    className: "sect-top",
    title: "New & Trending",
    href: "#/c/new-trending"
  }), /*#__PURE__*/React.createElement("div", {
    className: "rail r6"
  }, trending.slice(0, 6).map(p => /*#__PURE__*/React.createElement(ProductCard, {
    key: p.id,
    p: p,
    onOpen: id => go("#/p/" + id),
    onAdd: add
  })))), /*#__PURE__*/React.createElement(Newsletter, null), /*#__PURE__*/React.createElement("section", {
    className: "promo"
  }, /*#__PURE__*/React.createElement("div", {
    className: "promo-card",
    onClick: () => go("#/c/art")
  }, /*#__PURE__*/React.createElement("div", {
    className: "promo-box"
  }, /*#__PURE__*/React.createElement("h2", {
    className: "h-title"
  }, "Bring Home Reminders of Christ"), /*#__PURE__*/React.createElement("p", {
    className: "promo-sub"
  }, "20% Off Art Plus Deeper Discounts on Select Art"), /*#__PURE__*/React.createElement(DSB, {
    className: "btn-gold",
    onClick: () => go("#/c/art")
  }, "SHOP ART")))), /*#__PURE__*/React.createElement("section", {
    className: "sect"
  }, /*#__PURE__*/React.createElement(DS.SectionHeading, {
    className: "sect-top",
    title: "Fine Art",
    href: "#/c/home_fine-art"
  }), /*#__PURE__*/React.createElement("div", {
    className: "rail r6"
  }, fineArt.slice(0, 6).map(p => /*#__PURE__*/React.createElement(ProductCard, {
    key: p.id,
    p: p,
    onOpen: id => go("#/p/" + id),
    onAdd: add
  })))), /*#__PURE__*/React.createElement("section", {
    className: "sect sect-con"
  }, /*#__PURE__*/React.createElement(DS.SectionHeading, {
    className: "sect-top",
    title: "Featured Content",
    href: "#/blog"
  }), /*#__PURE__*/React.createElement("div", {
    className: "crail",
    ref: conRef
  }, D.featuredContent.map((c, i) => {
    const p = D.byId(c.pid);
    return /*#__PURE__*/React.createElement("article", {
      className: "ccard",
      key: i,
      onClick: () => go("#/blog/" + i)
    }, /*#__PURE__*/React.createElement("span", {
      className: "ccard-img"
    }, c.img ? /*#__PURE__*/React.createElement("img", {
      src: thumb(c.img),
      alt: "",
      loading: "lazy",
      decoding: "async"
    }) : p ? /*#__PURE__*/React.createElement("img", {
      src: thumb(p.img[0]),
      alt: "",
      loading: "lazy",
      decoding: "async"
    }) : null), /*#__PURE__*/React.createElement("div", {
      className: "ccard-b"
    }, /*#__PURE__*/React.createElement("span", {
      className: "ccard-m"
    }, c.date), /*#__PURE__*/React.createElement("h3", {
      className: "ccard-t"
    }, c.title), /*#__PURE__*/React.createElement("p", {
      className: "ccard-x"
    }, c.x), /*#__PURE__*/React.createElement(DS.Button, {
      variant: "secondary",
      size: "sm",
      className: "blog-more",
      onClick: e => {
        e.stopPropagation();
        go("#/blog/" + i);
      }
    }, "Read More")));
  })), /*#__PURE__*/React.createElement(Dots, {
    i: conDots.i,
    n: conDots.n
  })));
}
/* Every category renders through the one PLP template in src/plp.js (fixed frame + header slot + configured modules).
   The old single-layout body was removed; see src/plp.js for the configurations (A Standard, B Curated tiles, C Hero, D Hub). */
function Category({
  id,
  go,
  add
}) {
  const cid = D.plp ? D.plp.canon(id) : id;
  if (["all-categories", "new-trending", "clearance"].indexOf(cid) < 0 && D.catName(cid) === "Products" && !D.inCat(cid).length) return /*#__PURE__*/React.createElement(NotFound, { go: go });
  return /*#__PURE__*/React.createElement(window.PLP.Page, {
    key: id,
    id: id,
    go: go,
    add: add
  });
}
const PZ_STYLES = [{
  n: "Large Script Letters",
  max: 20,
  img: "assets/img/dw/LargeScript_Silo.jpg"
}, {
  n: "Small Script Letters",
  max: 16,
  img: "assets/img/dw/SmallScript_Silo.jpg"
}, {
  n: "Large Block Letters",
  max: 20,
  img: "assets/img/dw/LargeBlock_Silo.jpg"
}, {
  n: "Small Block Letters",
  max: 16,
  img: "assets/img/dw/SmallBlock_Silo.jpg"
}];
const pzReady = z => !!(z.on && z.style && z.name.trim() && z.name === z.confirm && z.agree);
function StyleExamples({
  open,
  onClose,
  pick
}) {
  const [host, setHost] = useState(null);
  useEffect(() => {
    const t = document.querySelector(".toast");
    setHost(t ? t.parentElement : document.body);
  }, []);
  useEffect(() => {
    if (!open) return;
    const k = e => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open]);
  if (!host) return null;
  return /*#__PURE__*/React.createElement(DS.Dialog, {
    open: open,
    onClose: onClose,
    size: "lg",
    title: "Imprinting Letter Styles",
    description: "Each imprint is pressed in gold foil on the lower right of the front cover.",
    footer: /*#__PURE__*/React.createElement(DS.Button, {
      variant: "secondary",
      size: "md",
      onClick: onClose
    }, "Close")
  }, /*#__PURE__*/React.createElement("div", {
    className: "pz-ex"
  }, PZ_STYLES.map(st => /*#__PURE__*/React.createElement("button", {
    key: st.n,
    className: "pz-ex-i",
    onClick: () => {
      pick(st.n);
      onClose();
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "pz-ex-img"
  }, /*#__PURE__*/React.createElement("img", {
    src: st.img,
    alt: st.n + " example",
    loading: "lazy"
  })), /*#__PURE__*/React.createElement("span", {
    className: "pz-ex-n"
  }, st.n)))));
}
function Personalize({
  z,
  set
}) {
  const [ex, setEx] = useState(false);
  const st = PZ_STYLES.find(x => x.n === z.style);
  const max = st ? st.max : 16;
  const mismatch = z.confirm.length > 0 && z.confirm !== z.name;
  const textOk = z.name.trim() && z.name === z.confirm;
  const step = !z.style ? 1 : !textOk ? 2 : 3;
  const upd = o => set(Object.assign({}, z, o));
  return /*#__PURE__*/React.createElement("div", {
    className: "pz" + (z.on ? " on" : "")
  }, /*#__PURE__*/React.createElement("div", {
    className: "pz-h"
  }, /*#__PURE__*/React.createElement(DS.Checkbox, {
    checked: z.on,
    onChange: e => upd({
      on: e.target.checked
    }),
    label: /*#__PURE__*/React.createElement("span", {
      className: "pz-ht"
    }, /*#__PURE__*/React.createElement("span", {
      className: "pz-tr"
    }, /*#__PURE__*/React.createElement("b", null, "Personalize This Product"), /*#__PURE__*/React.createElement("b", {
      className: "pz-fee"
    }, "+" + money(IMPRINT_FEE))), /*#__PURE__*/React.createElement("span", null, "Personalizations and imprints may take an additional business day to process. A $12.99 fee will be added to the price of the book."))
  })), z.on ? /*#__PURE__*/React.createElement("div", {
    className: "pz-b"
  }, /*#__PURE__*/React.createElement("div", {
    className: "pz-s" + (step > 1 ? " done" : "")
  }, /*#__PURE__*/React.createElement("div", {
    className: "pz-sh"
  }, /*#__PURE__*/React.createElement("span", {
    className: "pz-n"
  }, step > 1 ? /*#__PURE__*/React.createElement(Ico, {
    name: "checkmark_alt",
    size: 16
  }) : "1"), /*#__PURE__*/React.createElement("span", null, "Choose a letter style"), /*#__PURE__*/React.createElement("button", {
    className: "pz-link",
    onClick: () => setEx(true)
  }, "View Style Examples")), /*#__PURE__*/React.createElement("div", {
    className: "pz-opts",
    role: "radiogroup",
    "aria-label": "Letter style"
  }, PZ_STYLES.map(o => /*#__PURE__*/React.createElement("button", {
    key: o.n,
    role: "radio",
    "aria-checked": z.style === o.n,
    className: "pz-o" + (z.style === o.n ? " on" : ""),
    onClick: () => upd({
      style: o.n,
      name: z.name.slice(0, o.max),
      confirm: z.confirm.slice(0, o.max),
      agree: false
    })
  }, /*#__PURE__*/React.createElement("span", {
    className: "pz-o-img"
  }, /*#__PURE__*/React.createElement("img", {
    src: o.img,
    alt: "",
    loading: "lazy"
  })), /*#__PURE__*/React.createElement("span", {
    className: "pz-o-n"
  }, o.n))))), /*#__PURE__*/React.createElement("div", {
    className: "pz-s" + (step < 2 ? " dim" : "") + (step > 2 ? " done" : "")
  }, /*#__PURE__*/React.createElement("div", {
    className: "pz-sh"
  }, /*#__PURE__*/React.createElement("span", {
    className: "pz-n"
  }, step > 2 ? /*#__PURE__*/React.createElement(Ico, {
    name: "checkmark_alt",
    size: 16
  }) : "2"), /*#__PURE__*/React.createElement("span", null, "Enter the imprint text")), /*#__PURE__*/React.createElement("label", {
    className: "pz-f"
  }, /*#__PURE__*/React.createElement("span", {
    className: "pz-fl"
  }, /*#__PURE__*/React.createElement("span", null, "Name"), /*#__PURE__*/React.createElement("span", null, z.name.length, "/", max)), /*#__PURE__*/React.createElement(DS.Input, {
    value: z.name,
    maxLength: max,
    disabled: !z.style,
    placeholder: "As it should appear",
    onChange: e => upd({
      name: e.target.value,
      agree: false
    })
  })), /*#__PURE__*/React.createElement("label", {
    className: "pz-f"
  }, /*#__PURE__*/React.createElement("span", {
    className: "pz-fl"
  }, /*#__PURE__*/React.createElement("span", null, "Confirm Name"), /*#__PURE__*/React.createElement("span", null, z.confirm.length, "/", max)), /*#__PURE__*/React.createElement(DS.Input, {
    error: !!(mismatch),
    value: z.confirm,
    maxLength: max,
    disabled: !z.style,
    placeholder: "Type it once more",
    onChange: e => upd({
      confirm: e.target.value,
      agree: false
    }),
    onPaste: e => e.preventDefault(),
    "aria-invalid": mismatch
  })), mismatch ? /*#__PURE__*/React.createElement("span", {
    className: "pz-err"
  }, /*#__PURE__*/React.createElement(Ico, {
    name: "exclamationmark_circle",
    size: 16
  }), "The names don\u2019t match yet.") : null), /*#__PURE__*/React.createElement("div", {
    className: "pz-s" + (step < 3 ? " dim" : "") + (pzReady(z) ? " done" : "")
  }, /*#__PURE__*/React.createElement("div", {
    className: "pz-sh"
  }, /*#__PURE__*/React.createElement("span", {
    className: "pz-n"
  }, pzReady(z) ? /*#__PURE__*/React.createElement(Ico, {
    name: "checkmark_alt",
    size: 16
  }) : "3"), /*#__PURE__*/React.createElement("span", null, "Review and confirm")), step === 3 ? /*#__PURE__*/React.createElement("div", {
    className: "pz-rev"
  }, /*#__PURE__*/React.createElement("div", {
    className: "pz-rev-t"
  }, /*#__PURE__*/React.createElement("span", {
    className: "db-eyebrow pz-rev-l"
  }, "Your imprint"), /*#__PURE__*/React.createElement("span", {
    className: "pz-rev-v" + (/Script/.test(z.style) ? " script" : " block")
  }, z.name), /*#__PURE__*/React.createElement("span", {
    className: "pz-rev-s"
  }, z.style)), /*#__PURE__*/React.createElement(DS.Checkbox, {
    checked: z.agree,
    onChange: e => upd({
      agree: e.target.checked
    }),
    label: "I\u2019ve checked the spelling. Imprinted items are non-returnable."
  })) : /*#__PURE__*/React.createElement("p", {
    className: "pz-hint"
  }, "Finish the steps above to review your imprint."))) : null, /*#__PURE__*/React.createElement(StyleExamples, {
    open: ex,
    onClose: () => setEx(false),
    pick: n => upd({
      style: n,
      agree: false
    })
  }));
}
function FaqBlock({
  a
}) {
  return a.map((x, i) => Array.isArray(x) ? /*#__PURE__*/React.createElement("ul", {
    key: i
  }, x.map((li, k) => {
    const j = li.indexOf(": ");
    return /*#__PURE__*/React.createElement("li", {
      key: k
    }, j > 0 ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("b", null, li.slice(0, j), ":"), li.slice(j + 1)) : li);
  })) : /*#__PURE__*/React.createElement("p", {
    key: i
  }, x));
}
/* PDP meta line (beside the rating): at most META_MAX details, in this order. Anything past the cap is not lost:
   PdpTabs adds it to the Details tab when no row there already says it. Each item: el (what the line shows), label and text (the Details row). */
const META_MAX = 3;
function pdpMeta(p, go) {
  const h = React.createElement;
  const out = [];
  if (window.isBookProduct && window.isBookProduct(p) && p.by && p.by !== "Deseret Book") out.push({ el: h("span", { key: "by", className: "meta-by" }, "by " + byName(p.by)), label: "Author", text: p.by });
  if (p.sz && !p.sizes) out.push({ el: h("span", { key: "sz" }, p.sz), label: "Size", text: p.sz });
  if (p.size) out.push({ el: h("span", { key: "size" }, p.size), label: "Size", text: p.size });
  const bits = window.PDPX.metaBits(p, go);
  const ser = (p.det || []).find(r => r[0] === "Series");
  bits.forEach((el, i) => {
    const t = (function txt(n) { return n == null || typeof n === "boolean" ? "" : typeof n === "string" || typeof n === "number" ? String(n) : Array.isArray(n) ? n.map(txt).join("") : n.props ? txt(n.props.children) : ""; })(el);
    out.push({ el: el, label: ser && i === 0 ? "Series" : "Feature", text: t });
  });
  if (p.online) out.push({ el: h("span", { key: "online" }, "Online exclusive"), label: "Availability", text: "Online exclusive" });
  return out;
}
function PdpTabs({
  p,
  go,
  shipMin
}) {
  const ex = D.extra(p.id);
  const desc = ex && ex.d ? ex.d : [p.d];
  const spec = [["Item no.", p.id]].concat(p.by && p.by !== "Deseret Book" ? [["Author", p.by]] : [["Brand", p.by || "Deseret Book"]]).concat(p.fmt ? [["Format", p.fmt]] : []).concat(p.size ? [["Size", p.size]] : []).concat(p.colors ? [["Colors", p.colors.map(c => c.n).join(", ")]] : []).concat(p.personalize ? [["Personalization", "Available"]] : []).concat(p.online ? [["Availability", "Online exclusive"]] : []);
  const extraSpec = ex && ex.spec ? ex.spec : [];
  const par = p.parent ? D.byId(p.parent) : null;
  const det = p.det || (par && par.det) || [];
  const rows0 = spec.map(r => extraSpec.find(x => x[0] === r[0]) || r).concat(extraSpec.filter(r => !spec.some(x => x[0] === r[0]))).concat(det.filter(r => !spec.some(x => x[0] === r[0]) && !extraSpec.some(x => x[0] === r[0]))).filter(r => !(r[0] === "Author" && det.some(x => x[0] === "Artist")));
  /* No duplicated details: drop a row whose value repeats another row in a different form (e.g. Size 18" x 22" vs Image size 18″ x 22″,
     Format "Vegan Leather" vs Material "Vegan leather with gold accents"), and credits that only repeat the product name. The more specific row is kept. */
  const GENERIC = ["Size", "Format", "Author", "Brand", "Colors", "Color"];
  const nv = v => String(v).toLowerCase().replace(/[\u2033\u201d"]|inches|inch|\bin\b/g, "in").replace(/\s*[x\u00d7]\s*/g, "x").replace(/[^a-z0-9.x]/g, "");
  const baseT = String(p.t || "").toLowerCase().replace(/\s*\(.*$/, "").trim();
  const rows = rows0.filter((r, i) => {
    if (r[0] === "Item no.") return true;
    if (["Author", "Artist", "Brand"].indexOf(r[0]) > -1 && String(r[1]).toLowerCase().trim() === baseT) return false;
    const a1 = nv(r[1]);
    return !rows0.some((s, j) => {
      if (j === i || s[0] === "Item no.") return false;
      const b1 = nv(s[1]);
      if (!a1 || !b1) return false;
      const CREDIT = ["Author", "Artist", "Brand"];
      if (CREDIT.indexOf(r[0]) > -1 !== (CREDIT.indexOf(s[0]) > -1)) return false;
      const nums = v => (String(v).match(/\d+(?:\.\d+)?/g) || []).join(",");
      const na = nums(r[1]), nb = nums(s[1]);
      const same = a1 === b1 || (na && na === nb && na.indexOf(",") > -1), inside = GENERIC.indexOf(r[0]) > -1 && GENERIC.indexOf(s[0]) < 0 && a1.length > 3 && b1.indexOf(a1) > -1 && b1 !== a1;
      if (inside) return true;
      if (same) { const gi = GENERIC.indexOf(r[0]) > -1, gj = GENERIC.indexOf(s[0]) > -1; return gi && !gj ? true : gi === gj ? j < i : false; }
      return false;
    });
  });
  /* Meta line overflow: details past the cap of three go to this tab, unless a row already says the same thing. */
  const nvx = v => String(v).toLowerCase().replace(/[^a-z0-9]/g, "");
  pdpMeta(p, go).slice(META_MAX).forEach(m => {
    const t = nvx(m.text);
    const num = (String(m.text).match(/\d+(?:\.\d+)?/g) || []).join(",");
    const said = r => {
      const v = nvx(r[1]), l = nvx(r[0]);
      if (v.indexOf(t) > -1 || l === t || (l + v).indexOf(t) > -1 || (v + l).indexOf(t) > -1) return true;
      /* "1000 pieces" vs Pieces 1000, "24 days" vs Boxes "24, one to open each day": the same number leads the row's value. */
      const rn = String(r[1]).match(/^\D*(\d+(?:\.\d+)?)/);
      return !!(num && num.indexOf(",") < 0 && rn && rn[1] === num);
    };
    if (!t || rows.some(said)) return;
    rows.push([m.label, m.text]);
  });
  const hasDesc = desc.some(Boolean);
  const tabs = (hasDesc ? [["desc", "Description"]] : []).concat([["details", "Details"]]).concat(ex && ex.faq ? [["faq", "FAQ"]] : []).concat([["ship", "Shipping & Returns"]]);
  const [t, setT] = useState(hasDesc ? "desc" : "details");
  useEffect(() => {
    setT(hasDesc ? "desc" : "details");
  }, [p.id]);
  const onKey = e => {
    if (Object.hasOwn(HTMLElement.prototype, 'focusGroup')) return; /* the DS Tabs' native focusgroup moves focus and selection */
    const i = tabs.findIndex(x => x[0] === t);
    const n = e.key === "ArrowRight" ? i + 1 : e.key === "ArrowLeft" ? i - 1 : null;
    if (n == null) return;
    e.preventDefault();
    const k = tabs[(n + tabs.length) % tabs.length][0];
    setT(k);
    const el = e.currentTarget.querySelectorAll('[role="tab"]')[tabs.findIndex(x => x[0] === k)];
    if (el) el.focus();
  };
  const DSTabs = window.DeseretBookDesignSystem_609afa.Tabs;
  return /*#__PURE__*/React.createElement("div", {
    className: "pdp-acc pdt"
  }, /*#__PURE__*/React.createElement(DSTabs, {
    className: "pdt-bar",
    role: "tablist",
    "aria-label": "Product information",
    onKeyDown: onKey,
    tabs: tabs.map(([k, l]) => ({
      value: k,
      label: l
    })),
    value: t,
    onChange: setT
  }), /*#__PURE__*/React.createElement("div", {
    className: "pdt-p",
    role: "tabpanel",
    id: "pdp-" + t,
    "aria-label": (tabs.find(x => x[0] === t) || [])[1]
  }, t === "desc" ? /*#__PURE__*/React.createElement(React.Fragment, null, p.cat.indexOf("books") === 0 || window.PDPX.hasDigital(p) ? /*#__PURE__*/React.createElement(window.DBPromoBand, {
    className: "pdt-pb",
    tone: "bookshelf",
    action: /*#__PURE__*/React.createElement(DS.Button, {
      size: "sm",
      onClick: () => go(p.cat.indexOf("books_fiction") === 0 ? "#/bookshelf-plus/fiction" : "#/bookshelf-plus")
    }, "Learn more")
  }, "Read for free with Bookshelf+. Unlimited access to 4,000+ audiobooks and eBooks in the Deseret Bookshelf app.") : null, desc.map((x, i) => /*#__PURE__*/React.createElement("p", {
    key: i
  }, x)), ex && ex.note ? /*#__PURE__*/React.createElement("p", {
    className: "pdt-note"
  }, ex.note) : null) : null, t === "details" ? /*#__PURE__*/React.createElement("dl", {
    className: "pdt-dl"
  }, rows.map(([k, v]) => /*#__PURE__*/React.createElement("div", {
    key: k
  }, /*#__PURE__*/React.createElement("dt", null, k), /*#__PURE__*/React.createElement("dd", null, v)))) : null, t === "faq" ? /*#__PURE__*/React.createElement(DS.Accordion, {
    className: "pdt-faq",
    items: ex.faq.map(f => ({
      title: f.q,
      content: /*#__PURE__*/React.createElement(FaqBlock, {
        a: f.a
      })
    }))
  }) : null, t === "ship" ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("p", null, "Free shipping on orders $", shipMin || 49, "+ for standard domestic US. Surcharges still apply for large items."), /*#__PURE__*/React.createElement("p", null, "Returns are accepted within 30 days. Imprinted items are non-returnable.")) : null));
}
function Product({
  id,
  go,
  add,
  fav,
  toggleFav,
  shipMin
}) {
  const p0 = D.byId(id);
  const p = p0 && p0.parent ? D.byId(p0.parent) : p0;
  const fmt0 = p && p.formats ? p0.parent ? p0.id : window.PDPX.firstAvail(p.formats) : null;
  const [fmtSel, setFmtSel] = useState(fmt0);
  const v = p && p.formats ? D.byId(fmtSel) || D.byId(p.formats[0]) : null;
  const [color, setColor] = useState(p && p.colors ? (p.colors.find(c => !c.soldOut) || p.colors[0]).n : null);
  const [qty, setQty] = useState(1);
  /* Tablet (640px to 1023px): the buy row uses the medium stepper, button and wishlist icon button. */
  const tabMq = "(min-width:640px) and (max-width:1023px)";
  const [tabPdp, setTabPdp] = useState(() => window.matchMedia(tabMq).matches);
  useEffect(() => {
    const m = window.matchMedia(tabMq), on = () => setTabPdp(m.matches);
    m.addEventListener ? m.addEventListener("change", on) : m.addListener(on);
    return () => m.removeEventListener ? m.removeEventListener("change", on) : m.removeListener(on);
  }, []);
  const buySz = tabPdp ? "md" : "lg", buyH = tabPdp ? 40 : 48;
  const sz0 = p && p.sizeOpts && p.sizeOpts.length <= 4 ? window.PDPX.firstAvail(p.sizeOpts) : null;
  const [szSel, setSzSel] = useState(sz0);
  const PZ0 = {
    on: false,
    style: null,
    name: "",
    confirm: "",
    agree: false
  };
  const [pz, setPz] = useState(PZ0);
  const [galRef, gal] = useRailDots();
  const thRef = useRef(null);
  const tsx = useRef(null);
  const [thEdge, setThEdge] = useState({
    l: false,
    r: false
  });
  const thCheck = () => {
    const el = thRef.current;
    if (!el) return;
    const l = el.scrollLeft > 2,
      r = el.scrollLeft + el.clientWidth < el.scrollWidth - 2;
    setThEdge(s => s.l === l && s.r === r ? s : {
      l,
      r
    });
  };
  useEffect(() => {
    const el = thRef.current;
    if (!el) return;
    thCheck();
    const ro = new ResizeObserver(thCheck);
    ro.observe(el);
    return () => ro.disconnect();
  });
  useEffect(() => {
    const el = thRef.current;
    if (!el) return;
    const b = el.children[gal.i];
    if (!b) return;
    const pad = 24;
    if (b.offsetLeft - pad < el.scrollLeft) el.scrollTo({
      left: b.offsetLeft - pad,
      behavior: "smooth"
    });else if (b.offsetLeft + b.offsetWidth + pad > el.scrollLeft + el.clientWidth) el.scrollTo({
      left: b.offsetLeft + b.offsetWidth + pad - el.clientWidth,
      behavior: "smooth"
    });
  }, [gal.i]);
  const thPage = d => {
    const el = thRef.current;
    if (el) el.scrollBy({
      left: d * (el.clientWidth - 72),
      behavior: "smooth"
    });
  };
  useEffect(() => {
    window.scrollTo(0, 0);
    setQty(1);
    setFmtSel(fmt0);
    setPz(PZ0);
    setColor(p && p.colors ? (p.colors.find(c => !c.soldOut) || p.colors[0]).n : null);
    setSzSel(sz0);
  }, [id]);
  if (!p) return /*#__PURE__*/React.createElement(NotFound, { go: go });
  const sv = p.sizeOpts && szSel ? D.byId(szSel) : null;
  const buyItem = sv || v || null;
  const needSize = !!(p.sizeOpts && !sv);
  const avState = needSize ? "select" : p.colors && (p.colors.find(c => c.n === color) || {}).soldOut ? "out" : window.PDPX.availOf(p, buyItem);
  const avAt = p.colors ? "color" : v ? "format" : p.sizes ? "sizes" : p.sizeOpts ? "size" : p.fmt ? "static" : "none";
  const avEl = /*#__PURE__*/React.createElement(window.PDPX.Avail, {
    state: avState,
    digital: !!(buyItem && buyItem.digital),
    note: buyItem && buyItem.availNote || p.availNote,
    selectLabel: p.sizeLabel
  });
  const chosen = p.colors ? p.colors.find(c => c.n === color) : null;
  const images = (chosen ? chosen.gallery || (chosen.img ? [chosen.img] : []) : []).concat(p.img);
  const related = (() => {
    const seen = {},
      out = [];
    const push = x => {
      if (out.length < 6 && x.id !== p.id && !seen[x.id]) {
        seen[x.id] = 1;
        out.push(x);
      }
    };
    const parts = p.cat.split("_");
    for (let n = parts.length; n > 0 && out.length < 6; n--) {
      const pre = parts.slice(0, n).join("_");
      D.products.forEach(x => {
        if (x.cat === pre || x.cat.indexOf(pre + "_") === 0) push(x);
      });
    }
    D.trending.map(t => D.byId(t)).filter(Boolean).forEach(push);
    D.products.forEach(push);
    return out;
  })();
  const isFav = fav.indexOf(p.id) > -1;
  const goImg = i => {
    const el = galRef.current;
    if (!el) return;
    const n = images.length;
    const k = (i % n + n) % n;
    const s = el.children[k];
    const left = s ? s.getBoundingClientRect().left - el.getBoundingClientRect().left + el.scrollLeft : k * el.clientWidth;
    el.scrollTo({
      left: Math.round(left),
      behavior: "smooth"
    });
  };
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "skipback"
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => go("#/c/" + p.cat),
    style: {
      display: "flex",
      alignItems: "center",
      gap: 6,
      fontSize: 12
    }
  }, /*#__PURE__*/React.createElement(Ico, {
    name: "arrow-left",
    size: 14
  }), " ", D.catName(p.cat))), /*#__PURE__*/React.createElement("div", {
    className: "pdp-wrap"
  }, /*#__PURE__*/React.createElement("div", {
    className: "pdp-gal-col"
  }, /*#__PURE__*/React.createElement("div", {
    className: "pdp-gal"
  }, /*#__PURE__*/React.createElement("div", {
    className: "track",
    ref: galRef,
    onTouchStart: e => {
      tsx.current = e.touches[0].clientX;
    },
    onTouchEnd: e => {
      if (tsx.current == null || images.length < 2) return;
      const dx = e.changedTouches[0].clientX - tsx.current;
      tsx.current = null;
      if (dx < -40 && gal.i >= images.length - 1) goImg(0);else if (dx > 40 && gal.i === 0) goImg(images.length - 1);
    }
  }, images.map((src, i) => /*#__PURE__*/React.createElement("div", {
    key: i
  }, /*#__PURE__*/React.createElement("img", i === 0 ? {
    src: thumb(src),
    alt: p.t + " image " + (i + 1),
    fetchpriority: "high"
  } : {
    src: thumb(src),
    alt: p.t + " image " + (i + 1),
    loading: "lazy",
    decoding: "async"
  })))), /*#__PURE__*/React.createElement(Dots, {
    i: gal.i,
    n: gal.n
  }), images.length > 1 ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(DS.CarouselChevronButton, {
    direction: "prev",
    label: "Previous image",
    onClick: () => goImg(gal.i - 1)
  }), /*#__PURE__*/React.createElement(DS.CarouselChevronButton, {
    direction: "next",
    label: "Next image",
    onClick: () => goImg(gal.i + 1)
  })) : null), images.length > 1 ? /*#__PURE__*/React.createElement("div", {
    className: "gal-tw" + (thEdge.l ? " l" : "") + (thEdge.r ? " r" : "")
  }, /*#__PURE__*/React.createElement("div", {
    className: "gal-thumbs",
    ref: thRef,
    onScroll: thCheck,
    role: "tablist",
    "aria-label": "Product images"
  }, images.map((src, i) => /*#__PURE__*/React.createElement("button", {
    key: i,
    role: "tab",
    "aria-selected": gal.i === i,
    "aria-label": "Image " + (i + 1),
    className: "gal-th" + (gal.i === i ? " on" : ""),
    onClick: () => goImg(i)
  }, window.ThumbFill ? React.createElement(window.ThumbFill, { src: thumb(src) }) : /*#__PURE__*/React.createElement("img", {
    src: thumb(src),
    alt: ""
  })))), React.createElement(DS.CarouselChevronButton, {
    className: "gal-tc",
    direction: "prev",
    label: "Scroll thumbnails left",
    disabled: !thEdge.l,
    onClick: () => thPage(-1)
  }), React.createElement(DS.CarouselChevronButton, {
    className: "gal-tc",
    direction: "next",
    label: "Scroll thumbnails right",
    disabled: !thEdge.r,
    onClick: () => thPage(1)
  })) : null), /*#__PURE__*/React.createElement("div", {
    className: "pdp"
  }, /*#__PURE__*/React.createElement("h1", null, p.t), /* Rating row. Phones: the wishlist heart sits at the bottom right of the rating and meta line (hidden from 640px, where it stays in the buy row). */
  /*#__PURE__*/React.createElement("div", {
    className: "pdp-rate-row"
  }, /*#__PURE__*/React.createElement("div", {
    className: "pdp-row"
  }, /*#__PURE__*/React.createElement("div", {
    className: "rate"
  }, /* Rating number first, then the stars, then the ratings count (no separator inside the rating). */
  p.rc ? /*#__PURE__*/React.createElement("span", {
    className: "rate-n"
  }, p.r) : null, /*#__PURE__*/React.createElement(Stars, {
    r: p.rc ? p.r : 0,
    size: "md"
  }), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "rate-c",
    onClick: window.scrollToReviews
  }, p.rc ? p.rc + " ratings" : "No ratings yet")), /*#__PURE__*/React.createElement("div", {
    className: "meta"
  }, pdpMeta(p, go).slice(0, META_MAX).map(m => m.el))), /*#__PURE__*/React.createElement(DS.IconButton, {
    className: "pdp-fav-m",
    icon: "heart",
    label: "Add to wishlist",
    variant: "outline",
    size: "md",
    filled: isFav,
    "aria-pressed": isFav,
    onClick: () => toggleFav(p.id),
    style: isFav ? { color: "var(--db-red-400)" } : undefined
  })), /*#__PURE__*/React.createElement("div", {
    className: "pdp-price-row"
  }, /*#__PURE__*/React.createElement(window.PDPX.Price, {
    p: p,
    item: buyItem,
    imprint: !!(p.personalize && pz.on)
  })), /*#__PURE__*/React.createElement(window.PDPX.PreorderInfo, {
    p: p,
    item: buyItem
  }), p.sizeOpts ? /*#__PURE__*/React.createElement(window.PDPX.SizeSelect, {
    p: p,
    value: szSel,
    onChange: setSzSel,
    av: avAt === "size" ? avEl : null
  }) : null, p.sizes ? /*#__PURE__*/React.createElement("div", {
    className: "fmt"
  }, /*#__PURE__*/React.createElement("div", {
    className: "fmt-hd"
  }, /*#__PURE__*/React.createElement("span", {
    className: "lab"
  }, "Size \u2014 ", p.sz), avAt === "sizes" ? avEl : null), /*#__PURE__*/React.createElement("div", {
    className: "fmt-opts",
    role: "radiogroup",
    "aria-label": "Size"
  }, p.sizes.map(sid => {
    const f = D.byId(sid);
    const on = f.id === p.id;
    return /*#__PURE__*/React.createElement("button", {
      key: f.id,
      role: "radio",
      "aria-checked": on,
      className: "fmt-o" + (on ? " on" : ""),
      onClick: () => { if (!on) go("#/p/" + f.id); }
    }, /*#__PURE__*/React.createElement("span", {
      className: "fmt-n"
    }, f.sz), /*#__PURE__*/React.createElement("span", {
      className: "fmt-p"
    }, priceLabel(f)));
  }))) : null, v ? /*#__PURE__*/React.createElement("div", {
    className: "fmt"
  }, /*#__PURE__*/React.createElement("div", {
    className: "fmt-hd"
  }, /*#__PURE__*/React.createElement("span", {
    className: "lab"
  }, "Format \u2014 ", v.fmt), avAt === "format" ? avEl : null), /*#__PURE__*/React.createElement("div", {
    className: "fmt-opts",
    role: "radiogroup",
    "aria-label": "Format"
  }, p.formats.map(fid => {
    const f = D.byId(fid);
    const on = f.id === v.id;
    return /*#__PURE__*/React.createElement("button", {
      key: f.id,
      role: "radio",
      "aria-checked": on,
      className: "fmt-o" + (on ? " on" : "") + (f.soldOut ? " out" : ""),
      onClick: () => setFmtSel(f.id)
    }, /*#__PURE__*/React.createElement("span", {
      className: "fmt-n"
    }, f.fmt), /*#__PURE__*/React.createElement("span", {
      className: "fmt-p"
    }, f.soldOut ? "Sold out" : f.price === 0 ? "Free" : money(f.price)));
  })), v.digital ? /*#__PURE__*/React.createElement("p", {
    className: "fmt-note"
  }, "Delivered instantly to the Deseret Bookshelf app. Not compatible with Kindle or other e-readers. Digital items can\u2019t be gifted, returned, or refunded.") : null) : null, p.colors ? /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 8,
      marginTop: 4
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "fmt-hd"
  }, /*#__PURE__*/React.createElement("span", {
    className: "lab"
  }, "Color \u2014 ", color), avAt === "color" ? avEl : null), /*#__PURE__*/React.createElement("div", {
    className: "swatches"
  }, p.colors.map(c => /*#__PURE__*/React.createElement("button", {
    key: c.n,
    className: "sw" + (c.n === color ? " on" : "") + (c.soldOut ? " out" : ""),
        title: c.n + (c.soldOut ? " (Sold out)" : ""),
    style: {
      background: c.sw
    },
    onClick: () => {
      setColor(c.n);
      if (galRef.current) galRef.current.scrollTo({
        left: 0,
        behavior: "smooth"
      });
    },
    "aria-label": c.n + (c.soldOut ? ", sold out" : ""),
    "aria-pressed": c.n === color
  })))) : null, p.personalize && avState !== "out" ? /*#__PURE__*/React.createElement(Personalize, {
    z: pz,
    set: setPz
  }) : null, pz.on && !pzReady(pz) && avState !== "out" ? /*#__PURE__*/React.createElement("p", {
    className: "pz-need"
  }, "Please finish adding an imprint style and a name before adding this item to your cart.") : null, /*#__PURE__*/React.createElement(window.PDPX.StaticFormat, {
    p: p,
    av: avAt === "static" ? avEl : null
  }), avAt === "none" ? avEl : null, avState === "out" ? /*#__PURE__*/React.createElement(window.PDPX.Notify, {
    p: p
  }) : null, /*#__PURE__*/React.createElement("div", {
    className: "cta",
    style: {
      marginTop: 8
    }
  }, v && v.digital || avState === "out" ? null : /*#__PURE__*/React.createElement(DS.QuantityStepper, {
    className: "qty-ds",
    size: buySz,
    min: 1,
    max: 20,
    value: qty,
    onChange: v => setQty(v),
    label: "Quantity"
  }), avState === "out" ? null : /*#__PURE__*/React.createElement(DSB, {
    className: "btn-gold",
    style: { height: buyH, flex: 1, maxWidth: "none" },
    disabled: pz.on && !pzReady(pz) || needSize,
    onClick: () => {
      if (sv) {
        add(sv, qty, sv.sz, null);
        return;
      }
      if (v) {
        add(v, qty, v.fmt, null);
        return;
      }
      add(p, qty, color, pz.on && pzReady(pz) ? {
        style: pz.style,
        text: pz.name
      } : null);
      if (pz.on) setPz(PZ0);
    }
  }, window.PDPX.ctaLabel(avState)), /*#__PURE__*/React.createElement(DS.IconButton, {
    className: "pdp-fav",
    icon: "heart",
    label: "Add to wishlist",
    variant: "outline",
    size: buySz,
    filled: isFav,
    "aria-pressed": isFav,
    onClick: () => toggleFav(p.id),
    style: {
      flex: "0 0 " + buyH + "px",
      ...(isFav ? { color: "var(--db-red-400)" } : null)
    }
  })), /*#__PURE__*/React.createElement(window.PDPX.Promo, {
    p: p
  })), /*#__PURE__*/React.createElement(PdpTabs, {
    p: p,
    go: go,
    shipMin: shipMin
  })), related.length ? /*#__PURE__*/React.createElement("section", {
    className: "sect sect-yml"
  }, /*#__PURE__*/React.createElement(DS.SectionHeading, {
    className: "sect-top",
    title: "You May Also Like"
  }), /*#__PURE__*/React.createElement("div", {
    className: "rail r6"
  }, related.map(r => /*#__PURE__*/React.createElement(ProductCard, {
    key: r.id,
    p: r,
    onOpen: pid => go("#/p/" + pid),
    onAdd: add
  })))) : null, window.PdpReviews ? /*#__PURE__*/React.createElement(window.PdpReviews, {
    key: p.id,
    p: p
  }) : null);
}
function Bag({
  cart,
  setQty,
  remove,
  go
}) {
  const [placed, setPlaced] = useState(false);
  const lines = cart.map(l => ({
    l,
    p: D.byId(l.id)
  })).filter(x => x.p);
  const sub = lines.reduce((s, x) => s + lineEach(x) * x.l.q, 0);
  const left = Math.max(0, 49 - sub);
  const ship = sub >= 49 || sub === 0 ? 0 : 5.99;
  if (placed) return /*#__PURE__*/React.createElement(DS.EmptyState, { icon: ICON_MAP["check"] || "check", title: "Order Placed", headingLevel: "h1", action: /*#__PURE__*/React.createElement(DSB, {
    className: "btn-gold",
    onClick: () => go("#/")
  }, "KEEP SHOPPING") }, "Thank you. A confirmation is on its way to your email, and your order will ship within two business days.");
  if (!lines.length) return /*#__PURE__*/React.createElement(DS.EmptyState, { icon: ICON_MAP["shopping-bag"] || "shopping-bag", title: "Your Cart Is Empty", headingLevel: "h1", action: /*#__PURE__*/React.createElement(DSB, {
    className: "btn-gold",
    onClick: () => go("#/")
  }, "START SHOPPING") }, "Books, journals, and art and home decor are waiting on the shelves.");
  return /*#__PURE__*/React.createElement("div", {
    className: "bag"
  }, /*#__PURE__*/React.createElement("h1", null, "Shopping Cart"), /*#__PURE__*/React.createElement("div", {
    className: "ship"
  }, left > 0 ? /*#__PURE__*/React.createElement("span", null, "Add ", money(left), " for free shipping.") : /*#__PURE__*/React.createElement("span", null, "Your order ships free."), /*#__PURE__*/React.createElement("span", {
    className: "track"
  }, /*#__PURE__*/React.createElement("i", {
    style: {
      width: Math.min(100, sub / 49 * 100) + "%"
    }
  }))), /*#__PURE__*/React.createElement("div", null, lines.map((x, i) => /*#__PURE__*/React.createElement("div", {
    className: "line",
    key: x.l.key || i
  }, /*#__PURE__*/React.createElement("button", {
    className: "th",
    onClick: () => go("#/p/" + x.p.id)
  }, /*#__PURE__*/React.createElement("img", {
    src: thumb(colorImg(x.p, x.l.color)),
    alt: "",
    loading: "lazy",
    decoding: "async"
  })), /*#__PURE__*/React.createElement("div", {
    className: "info"
  }, /*#__PURE__*/React.createElement("button", {
    className: "t",
    style: {
      textAlign: "left"
    },
    onClick: () => go("#/p/" + x.p.id)
  }, x.p.t), x.l.color ? /*#__PURE__*/React.createElement("span", {
    className: "c"
  }, x.l.color) : null, window.PDPX && window.PDPX.isPre(x.p) ? /*#__PURE__*/React.createElement("span", {
    className: "c pre-c"
  }, window.PDPX.preLine(x.p)) : null, x.l.imprint ? /*#__PURE__*/React.createElement("span", {
    className: "c"
  }, "Imprint: \u201c" + x.l.imprint.text + "\u201d, " + x.l.imprint.style) : null, x.l.imprint ? /*#__PURE__*/React.createElement("span", {
    className: "c"
  }, "Imprint fee " + money(IMPRINT_FEE)) : null, /*#__PURE__*/React.createElement("span", {
    className: "c"
  }, money(x.p.price), " each"), /*#__PURE__*/React.createElement("div", {
    className: "r"
  }, /*#__PURE__*/React.createElement(DS.QuantityStepper, {
    className: "qty-ds",
    size: "sm",
    min: 1,
    max: 20,
    value: x.l.q,
    onChange: v => setQty(i, v),
    label: "Quantity, " + x.p.t
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      fontWeight: 400
    }
  }, money(lineEach(x) * x.l.q))), /*#__PURE__*/React.createElement(DSB, {
    className: "rm",
    onClick: () => remove(i)
  }, "Remove"))))), /*#__PURE__*/React.createElement("div", {
    className: "totals"
  }, /*#__PURE__*/React.createElement("div", {
    className: "r"
  }, /*#__PURE__*/React.createElement("span", null, "Subtotal"), /*#__PURE__*/React.createElement("span", null, money(sub))), /*#__PURE__*/React.createElement("div", {
    className: "r"
  }, /*#__PURE__*/React.createElement("span", null, "Shipping"), /*#__PURE__*/React.createElement("span", null, ship ? money(ship) : "Free")), /*#__PURE__*/React.createElement("div", {
    className: "r grand"
  }, /*#__PURE__*/React.createElement("span", null, "Total"), /*#__PURE__*/React.createElement("span", null, money(sub + ship))), /*#__PURE__*/React.createElement(DSB, {
    className: "btn-gold",
    style: {
      height: 48,
      padding: "0 24px",
      marginTop: 8
    },
    onClick: () => setPlaced(true)
  }, "CHECKOUT"), /*#__PURE__*/React.createElement(DSB, {
    className: "btn-out",
    style: {
      alignSelf: "center"
    },
    onClick: () => go("#/")
  }, "Continue shopping")));
}
function Wishlist({
  fav,
  go,
  add,
  toggleFav,
  user,
  onSignIn
}) {
  const [wq, setWq] = useState("");
  const [wf, setWf] = useState("all");
  const [wpg, setWpg] = useState(1);
  /* Two full rows per page: columns follow css/account-page.css (2 / 3 / 4 at <640 / 640–1023 / ≥1024). */
  const wlCols = () => window.innerWidth >= 1024 ? 4 : window.innerWidth >= 640 ? 3 : 2;
  const [wcols, setWcols] = useState(wlCols);
  useEffect(() => { const r = () => setWcols(wlCols()); window.addEventListener("resize", r); return () => window.removeEventListener("resize", r); }, []);
  useEffect(() => { setWpg(1); }, [wq, wf]);
  if (!user) return /*#__PURE__*/React.createElement(DS.EmptyState, { icon: ICON_MAP["heart"] || "heart", title: "Sign In to See Your Wishlist", headingLevel: "h1", action: /*#__PURE__*/React.createElement(DS.Button, {
    variant: "secondary",
    onClick: onSignIn
  }, "Sign in") }, "Your wishlist is saved to your account. Sign in to view it, add saved items to your cart, or remove them.");
  const items = fav.map(id => D.byId(id)).filter(Boolean);
  if (!items.length) return /*#__PURE__*/React.createElement(DS.EmptyState, { icon: ICON_MAP["heart"] || "heart", title: "Your Wishlist Is Empty", headingLevel: "h1", action: /*#__PURE__*/React.createElement(DSB, {
    className: "btn-out",
    onClick: () => go("#/")
  }, "Browse the shelves") }, "Tap the heart on any product to save it for later.");
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "plp-h"
  }, /*#__PURE__*/React.createElement("h1", null, "Wishlist")), (() => {
    const term = wq.trim().toLowerCase();
    const segs = p => String(p.cat || "").split("_").filter(Boolean);
    const maxD = Math.max(1, ...items.map(p => segs(p).length));
    let depth = 0;
    for (let d = 1; d <= maxD && !depth; d++) if (new Set(items.map(p => segs(p).slice(0, d).join("_"))).size > 1) depth = d;
    const keyOf = p => depth ? segs(p).slice(0, depth).join("_") : String(p.fmt || "");
    const top = keyOf;
    const nice = k => { const n = depth ? D.catName(k) : k; return n && n !== "Products" ? n : String(k).split("_").pop().replace(/-and-/g, " & ").replace(/-/g, " ").replace(/\b\w/g, c => c.toUpperCase()); };
    const hit = items.filter(p => !term || [p.t, p.by].filter(Boolean).join(" ").toLowerCase().indexOf(term) > -1).slice().reverse();
    const tops = [];
    items.forEach(p => { const k = top(p); if (k && tops.indexOf(k) < 0) tops.push(k); });
    const filters = [{ id: "all", label: "All", n: hit.length }].concat(tops.map(k => ({ id: k, label: nice(k), n: hit.filter(p => top(p) === k).length })).filter(f => f.n || f.id === wf));
    const all = wf === "all" ? hit : hit.filter(p => top(p) === wf);
    const WL_PER = wcols * 2;
    const wpages = Math.max(1, Math.ceil(all.length / WL_PER));
    const wpage = Math.min(wpg, wpages);
    const list = all.slice((wpage - 1) * WL_PER, wpage * WL_PER);
    return React.createElement(React.Fragment, null, window.DBListBar ? React.createElement(window.DBListBar, { q: wq, setQ: setWq, label: "Search wishlist", filters: filters, filter: wf, setFilter: setWf }) : null, list.length ? React.createElement("div", { className: "grid wl-grid" }, list.map(p => React.createElement(ProductCard, { key: p.id, p: p, onOpen: id => go("#/p/" + id), onAdd: p => add(p), onRemove: toggleFav }))) : window.DBNoMatch ? React.createElement(window.DBNoMatch, { q: wq, noun: "items", onClear: () => { setWq(""); setWf("all"); } }) : null, window.DBPager ? React.createElement(window.DBPager, { page: wpage, pages: wpages, onGo: setWpg, label: "Wishlist pages", anchor: ".acp-main" }) : null);
  })());
}
/* 404: every broken link (unknown route, product, category, post or info page) lands here. DS EmptyState with a search
   field and two ways out, then a row of popular categories (DS SubcategoryCards via PLP.Tiles). */
const NF_CATS = ["books_fiction", "games-puzzles_puzzles", "church-resources_scriptures_scripture-essentials", "christmas_nativities", "games-puzzles_games", "temple-worship_temple-accessories"];
function NotFound({ go }) {
  const h = React.createElement;
  const [q, setQ] = useState("");
  const submit = e => {
    e.preventDefault();
    const term = q.trim();
    if (term.length) go("#/search/" + encodeURIComponent(term));
  };
  useEffect(() => { const t = document.title; document.title = "Page Not Found | Deseret Book"; return () => { document.title = t; }; }, []);
  return h("div", { className: "nf", "data-screen-label": "Page Not Found" },
    h(DS.EmptyState, { className: "nf-es", icon: "explore_off", title: "We Couldn\u2019t Find That Page", headingLevel: "h1",
      action: h("div", { className: "nf-acts" },
        h("form", { className: "nf-search", role: "search", onSubmit: submit },
          h(DS.Input, { id: "nf-q", type: "search", icon: "search", value: q, onChange: e => setQ(e.target.value), placeholder: "Search books, scriptures, gifts", "aria-label": "Search Deseret Book" }),
          h(DS.Button, { type: "submit", size: "md" }, "Search")),
        h("div", { className: "nf-links" },
          h(DS.Button, { variant: "secondary", size: "md", onClick: () => go("#/") }, "Go to home"),
          h(DS.Button, { variant: "secondary", size: "md", onClick: () => go("#/c/all-categories") }, "Browse all categories"))) },
      "The link may be broken, or the page may have moved. Try a search, or pick up from one of our popular categories."),
    window.PLP ? h("section", { className: "nf-cats", "aria-labelledby": "nf-cats-t" },
      h("h2", { id: "nf-cats-t", className: "nf-cats-t" }, "Popular Categories"),
      h(window.PLP.Tiles, { m: { type: "tiles", source: "curated", label: "Popular categories", items: NF_CATS.map(id => ({ id })) }, id: "all-categories", go: go })) : null);
}
function SimplePage({
  title,
  body,
  go,
  links
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "page"
  }, /*#__PURE__*/React.createElement("h1", null, title), body.map((t, i) => /*#__PURE__*/React.createElement("p", {
    key: i
  }, t)), links ? /*#__PURE__*/React.createElement("div", {
    className: "card-list"
  }, links.map(l => /*#__PURE__*/React.createElement("button", {
    key: l,
    onClick: () => go("#/")
  }, l, /*#__PURE__*/React.createElement(Ico, {
    name: "arrow-right",
    size: 14
  })))) : null);
}
function Stores({
  go
}) {
  const list = [["Deseret Book \u2014 City Creek", "50 S Main St, Salt Lake City, UT", "Open until 9:00 PM"], ["Deseret Book \u2014 Fort Union", "1110 E Fort Union Blvd, Midvale, UT", "Open until 8:00 PM"], ["Deseret Book \u2014 University Mall", "1200 Towne Centre Blvd, Orem, UT", "Open until 8:00 PM"], ["Deseret Book \u2014 Layton Hills", "1201 N Hill Field Rd, Layton, UT", "Closes at 7:00 PM"]];
  if (window.StoreFinder && window.FP) return React.createElement(window.StoreFinder, { go: go, onGo: window.__openPage });
  return /*#__PURE__*/React.createElement("div", {
    className: "page"
  }, /*#__PURE__*/React.createElement("h1", null, "Find My Store"), /*#__PURE__*/React.createElement("p", null, "The store locator finds the closest store near you. Hours shown are for today."), /*#__PURE__*/React.createElement("div", {
    className: "card-list"
  }, list.map(s => /*#__PURE__*/React.createElement("button", {
    key: s[0],
    onClick: () => go("#/")
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 4
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 400
    }
  }, s[0]), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      color: "var(--muted)"
    }
  }, s[1]), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      color: "var(--teal)"
    }
  }, s[2])), /*#__PURE__*/React.createElement(Ico, {
    name: "store",
    size: 16
  })))));
}
function BlogIndex({
  go
}) {
  const posts = D.featuredContent;
  return /*#__PURE__*/React.createElement("div", {
    className: "blog"
  }, /*#__PURE__*/React.createElement("div", {
    className: "blog-mast"
  }, /*#__PURE__*/React.createElement("span", {
    className: "blog-kick"
  }, "Deseret Book"), /*#__PURE__*/React.createElement("h1", {
    className: "blog-h"
  }, "The Blog"), /*#__PURE__*/React.createElement("p", {
    className: "blog-sub"
  }, "Stories, gift guides, and ideas for a life centered on Christ.")), /*#__PURE__*/React.createElement("div", {
    className: "blog-list"
  }, posts.map((c, i) => {
    const p = D.byId(c.pid);
    const src = c.img || p && p.img[0];
    return /*#__PURE__*/React.createElement("article", {
      className: "blog-item",
      key: i,
      onClick: () => go("#/blog/" + i)
    }, /*#__PURE__*/React.createElement("span", {
      className: "blog-thumb"
    }, src ? /*#__PURE__*/React.createElement("img", {
      src: thumb(src),
      alt: "",
      loading: "lazy",
      decoding: "async"
    }) : null), /*#__PURE__*/React.createElement("div", {
      className: "blog-item-b"
    }, /*#__PURE__*/React.createElement("span", {
      className: "ccard-m"
    }, c.date), /*#__PURE__*/React.createElement("h2", {
      className: "blog-item-t"
    }, c.title), /*#__PURE__*/React.createElement("p", {
      className: "ccard-x"
    }, c.x), /*#__PURE__*/React.createElement(DS.Button, {
      variant: "secondary",
      size: "sm",
      className: "blog-more",
      onClick: e => {
        e.stopPropagation();
        go("#/blog/" + i);
      }
    }, "Read More")));
  })));
}
function BlogPost({
  i,
  go,
  add
}) {
  const c = D.featuredContent[Number(i)];
  if (!c) return /*#__PURE__*/React.createElement(NotFound, { go: go });
  const p = D.byId(c.pid);
  const src = c.img || p && p.img[0];
  const rest = D.featuredContent.map((o, k) => ({
    o,
    k
  })).filter(x => x.k !== Number(i));
  return /*#__PURE__*/React.createElement("article", {
    className: "blog"
  }, /*#__PURE__*/React.createElement(DS.Button, {
    className: "blog-back",
    variant: "ghost",
    size: "sm",
    icon: "arrow_back",
    style: { marginLeft: -12 },
    onClick: () => go("#/blog")
  }, "The Blog"), /*#__PURE__*/React.createElement("header", {
    className: "post-head"
  }, /*#__PURE__*/React.createElement("span", {
    className: "ccard-m"
  }, c.date), /*#__PURE__*/React.createElement("h1", {
    className: "post-h"
  }, c.title)), src ? /*#__PURE__*/React.createElement("span", {
    className: "post-hero"
  }, /*#__PURE__*/React.createElement("img", {
    src: thumb(src),
    alt: "",
    decoding: "async"
  })) : null, /*#__PURE__*/React.createElement("div", {
    className: "post-body"
  }, /*#__PURE__*/React.createElement("p", {
    className: "post-lede"
  }, c.x), /*#__PURE__*/React.createElement("p", null, "This article is a mock stand-in for the Deseret Book blog, included so the prototype stays self-contained.")), p ? /*#__PURE__*/React.createElement("section", {
    className: "post-prod"
  }, /*#__PURE__*/React.createElement(DS.SectionHeading, {
    className: "sect-top",
    title: "Featured in this post"
  }), /*#__PURE__*/React.createElement("div", {
    className: "rail"
  }, /*#__PURE__*/React.createElement(ProductCard, {
    fixed: true,
    p: p,
    onOpen: id => go("#/p/" + id),
    onAdd: add
  }))) : null, /*#__PURE__*/React.createElement("section", {
    className: "post-more"
  }, /*#__PURE__*/React.createElement(DS.SectionHeading, {
    className: "sect-top",
    title: "More from the blog"
  }), /*#__PURE__*/React.createElement("div", {
    className: "blog-list"
  }, rest.map(({
    o,
    k
  }) => /*#__PURE__*/React.createElement("article", {
    className: "blog-item",
    key: k,
    onClick: () => go("#/blog/" + k)
  }, /*#__PURE__*/React.createElement("span", {
    className: "blog-thumb"
  }, o.img ? /*#__PURE__*/React.createElement("img", {
    src: thumb(o.img),
    alt: "",
    loading: "lazy",
    decoding: "async"
  }) : null), /*#__PURE__*/React.createElement("div", {
    className: "blog-item-b"
  }, /*#__PURE__*/React.createElement("span", {
    className: "ccard-m"
  }, o.date), /*#__PURE__*/React.createElement("h3", {
    className: "blog-item-t"
  }, o.title), /*#__PURE__*/React.createElement(DS.Button, {
    variant: "secondary",
    size: "sm",
    className: "blog-more",
    onClick: e => {
      e.stopPropagation();
      go("#/blog/" + k);
    }
  }, "Read More")))))));
}
Object.assign(window, {
  Home,
  Category,
  Product,
  Bag,
  Wishlist,
  SimplePage,
  Stores,
  BlogIndex,
  BlogPost
});
/* src/checkout.jsx */
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const SHIP_METHODS = [{
  id: "standard",
  n: "Standard",
  price: 6.99,
  eta: "Arrives in 5\u20137 business days."
}, {
  id: "priority",
  n: "Priority",
  price: 14.99,
  eta: "Arrives in 2\u20133 business days."
}, {
  id: "express",
  n: "Express",
  price: 29.99,
  eta: "Arrives in 1\u20132 business days."
}];
const shipPrice = (m, net, goal, promo) => m === "standard" && (net >= goal || promo && promo.ship) ? 0 : (SHIP_METHODS.find(x => x.id === m) || SHIP_METHODS[0]).price;
const bagMath = (cart, promo) => {
  const lines = cart.map(l => ({
    l,
    p: D.byId(l.id)
  })).filter(x => x.p);
  const sub = lines.reduce((s, x) => s + lineEach(x) * x.l.q, 0);
  const disc = promo && promo.off ? sub * promo.off : 0;
  return {
    lines,
    sub,
    disc,
    net: sub - disc,
    count: lines.reduce((s, x) => s + x.l.q, 0)
  };
};
const InfoI = () => /*#__PURE__*/React.createElement("svg", {
  width: "16",
  height: "16",
  viewBox: "0 0 16 16",
  "aria-hidden": "true"
}, /*#__PURE__*/React.createElement("circle", {
  cx: "8",
  cy: "8",
  r: "8",
  fill: "currentColor"
}), /*#__PURE__*/React.createElement("rect", {
  x: "7",
  y: "7",
  width: "2",
  height: "5",
  rx: "1",
  fill: "#fff"
}), /*#__PURE__*/React.createElement("circle", {
  cx: "8",
  cy: "4.6",
  r: "1.1",
  fill: "#fff"
}));
function BagPage({
  cart,
  setQty,
  remove,
  fav,
  toggleFav,
  go,
  ship,
  promo,
  setPromo
}) {
  const s = ship || {};
  const goal = s.threshold || 49;
  const [code, setCode] = useState("");
  const [err, setErr] = useState("");
  const {
    lines,
    sub,
    disc,
    net,
    count
  } = bagMath(cart, promo);
  const left = Math.max(0, goal - net);
  const std = shipPrice("standard", net, goal, promo);
  const pct = Math.min(100, net / goal * 100);
  const apply = e => {
    e.preventDefault();
    const k = code.trim().toUpperCase();
    if (PROMOS[k]) {
      setPromo(Object.assign({
        code: k
      }, PROMOS[k]));
      setErr("");
      setCode("");
    } else setErr("That code isn\u2019t valid.");
  };
  if (!lines.length) return /*#__PURE__*/React.createElement(DS.EmptyState, { icon: ICON_MAP["shopping-bag"] || "shopping-bag", title: "Your Cart Is Empty", headingLevel: "h1", action: /*#__PURE__*/React.createElement(DSB, {
    className: "btn-gold",
    onClick: () => go("#/")
  }, "START SHOPPING") }, "Books, journals, and art and home decor are waiting on the shelves.");
  return /*#__PURE__*/React.createElement("div", {
    className: "bagp"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bagp-h"
  }, /*#__PURE__*/React.createElement("h1", null, "Shopping Cart"), /*#__PURE__*/React.createElement("span", null, count, " ", count === 1 ? "item" : "items")), /*#__PURE__*/React.createElement("div", {
    className: "bagp-g"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bagp-l"
  }, /*#__PURE__*/React.createElement("div", {
    className: "ship",
    style: {
      "--ship-accent": s.accent || "var(--db-yellow-300)",
      "--ship-h": (s.height || 6) + "px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "ship-t"
  }, /*#__PURE__*/React.createElement("span", {
    className: "ic"
  }, /*#__PURE__*/React.createElement(Ico, {
    name: left > 0 ? "truck" : "check",
    size: 14,
    weight: 600
  })), left > 0 ? /*#__PURE__*/React.createElement("span", null, "You\u2019re ", money(left), " away from ", /*#__PURE__*/React.createElement("strong", null, "free shipping"), ".") : /*#__PURE__*/React.createElement("span", null, "Your order ships ", /*#__PURE__*/React.createElement("strong", null, "free"), ".")), /*#__PURE__*/React.createElement("div", {
    className: "ship-bar"
  }, /*#__PURE__*/React.createElement("span", {
    className: "ship-track"
  }, /*#__PURE__*/React.createElement("i", {
    style: {
      width: pct + "%"
    }
  })), s.goalMark ? /*#__PURE__*/React.createElement("span", {
    className: "ship-goal"
  }, money(goal).replace(".00", "")) : null)), lines.map((x, i) => /*#__PURE__*/React.createElement("div", {
    className: "line",
    key: x.l.key || i
  }, /*#__PURE__*/React.createElement("button", {
    className: "th",
    onClick: () => go("#/p/" + x.p.id)
  }, /*#__PURE__*/React.createElement(window.PDPX.CardImg, {
    src: thumb(colorImg(x.p, x.l.color))
  })), /*#__PURE__*/React.createElement("div", {
    className: "info"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bagd-top"
  }, /*#__PURE__*/React.createElement("button", {
    className: "t",
    style: {
      textAlign: "left"
    },
    onClick: () => go("#/p/" + x.p.id)
  }, x.p.t), /*#__PURE__*/React.createElement("span", {
    className: "bagd-lp"
  }, money(lineEach(x) * x.l.q))), x.l.color ? /*#__PURE__*/React.createElement("span", {
    className: "c"
  }, x.l.color) : null, window.PDPX && window.PDPX.isPre(x.p) ? /*#__PURE__*/React.createElement("span", {
    className: "c pre-c"
  }, window.PDPX.preLine(x.p)) : null, x.l.imprint ? /*#__PURE__*/React.createElement("span", {
    className: "c"
  }, "Imprint: \u201c" + x.l.imprint.text + "\u201d, " + x.l.imprint.style) : null, x.l.imprint ? /*#__PURE__*/React.createElement(PriceBreak, {
    x: x,
    itemLabel: "Item price"
  }) : /*#__PURE__*/React.createElement("span", {
    className: "c"
  }, money(x.p.price), " each"), /*#__PURE__*/React.createElement("div", {
    className: "r"
  }, /*#__PURE__*/React.createElement(DS.QuantityStepper, {
    className: "qty-ds",
    size: "sm",
    min: 1,
    max: 20,
    value: x.l.q,
    onChange: v => setQty(i, v),
    label: "Quantity, " + x.p.t
  }), /* Remove: a small outline icon button with the trash can, beside the quantity stepper. */ /*#__PURE__*/React.createElement(DS.IconButton, {
    variant: "outline",
    size: "sm",
    icon: "delete",
    className: "bagd-rm",
    onClick: () => remove(i),
    label: "Remove " + x.p.t
  })))))), /*#__PURE__*/React.createElement("div", {
    className: "bagp-s"
  }, /*#__PURE__*/React.createElement("h2", null, "Order Summary"), /*#__PURE__*/React.createElement("form", {
    className: "promo-row",
    onSubmit: apply
  }, /*#__PURE__*/React.createElement("label", {
    className: "lab",
    htmlFor: "bagp-promo"
  }, "Promo code"), /*#__PURE__*/React.createElement("div", {
    className: "promo-in"
  }, /*#__PURE__*/React.createElement(DS.Input, {
    id: "bagp-promo",
    value: code,
    onChange: e => setCode(e.target.value),
    placeholder: "Enter code",
    autoComplete: "off"
  }), /*#__PURE__*/React.createElement(DSB, {
    className: "btn-out",
    type: "submit",
    style: {
      height: 40,
      padding: "0 20px"
    }
  }, "APPLY")), promo ? /*#__PURE__*/React.createElement("span", {
    className: "promo-ok"
  }, promo.code, " applied \u2014 ", promo.lab, /*#__PURE__*/React.createElement(DS.Button, {
    type: "button",
    variant: "ghost",
    size: "sm",
    onClick: () => setPromo(null)
  }, "Remove")) : null, err ? /*#__PURE__*/React.createElement("span", {
    className: "promo-err"
  }, err) : null), /*#__PURE__*/React.createElement("div", {
    className: "totals"
  }, /*#__PURE__*/React.createElement("div", {
    className: "r"
  }, /*#__PURE__*/React.createElement("span", null, "Subtotal"), /*#__PURE__*/React.createElement("span", null, money(sub))), disc ? /*#__PURE__*/React.createElement("div", {
    className: "r"
  }, /*#__PURE__*/React.createElement("span", null, "Discount"), /*#__PURE__*/React.createElement("span", null, "\u2212", money(disc))) : null, /*#__PURE__*/React.createElement("div", {
    className: "r"
  }, /*#__PURE__*/React.createElement("span", null, "Standard shipping"), /*#__PURE__*/React.createElement("span", null, std ? money(std) : "Free")), /*#__PURE__*/React.createElement("div", {
    className: "r grand"
  }, /*#__PURE__*/React.createElement("span", null, "Estimated total"), /*#__PURE__*/React.createElement("span", null, money(net + std))), /*#__PURE__*/React.createElement(DSB, {
    className: "btn-gold",
    style: {
      height: 48,
      padding: "0 24px",
      marginTop: 8
    },
    onClick: () => go("#/checkout")
  }, "CHECKOUT"), /*#__PURE__*/React.createElement(DS.Button, {
    variant: "ghost",
    size: "sm",
    style: {
      alignSelf: "center"
    },
    onClick: () => go("#/")
  }, "Continue shopping")))));
}
function CoField({
  id,
  label,
  err,
  half,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "co-f" + (half ? " half" : "")
  }, /*#__PURE__*/React.createElement(DS.Input, _extends({
    id: id,
    label: label,
    error: err || undefined
  }, rest)));
}
function CoSummary({
  m,
  method,
  go
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "co-sum"
  }, /*#__PURE__*/React.createElement("div", {
    className: "co-sum-t"
  }, /*#__PURE__*/React.createElement("h2", null, "Order Summary"), /*#__PURE__*/React.createElement("button", {
    className: "co-link",
    onClick: () => go("#/bag")
  }, "Edit cart")), /*#__PURE__*/React.createElement("div", {
    className: "co-sum-b"
  }, m.lines.map((x, i) => /*#__PURE__*/React.createElement("div", {
    className: "co-li",
    key: x.l.key || i
  }, /*#__PURE__*/React.createElement(DS.CountBadge, {
    className: "co-th",
    count: x.l.q
  }, /*#__PURE__*/React.createElement("img", {
    src: thumb(colorImg(x.p, x.l.color)),
    alt: ""
  })), /*#__PURE__*/React.createElement("span", {
    className: "co-lt"
  }, x.p.t, x.l.color ? /*#__PURE__*/React.createElement("em", null, x.l.color) : null, window.PDPX && window.PDPX.isPre(x.p) ? /*#__PURE__*/React.createElement("em", {
    className: "pre-c"
  }, window.PDPX.preLine(x.p)) : null, x.l.imprint ? /*#__PURE__*/React.createElement("em", null, "Imprint: \u201c" + x.l.imprint.text + "\u201d, " + x.l.imprint.style) : null), /*#__PURE__*/React.createElement("span", null, x.l.imprint ? null : money(lineEach(x) * x.l.q)), x.l.imprint ? /*#__PURE__*/React.createElement(PriceBreak, {
    x: x,
    total: true
  }) : null))), /*#__PURE__*/React.createElement("div", {
    className: "co-sum-f"
  }, /*#__PURE__*/React.createElement("div", {
    className: "r"
  }, /*#__PURE__*/React.createElement("span", null, "Subtotal"), /*#__PURE__*/React.createElement("span", null, money(m.sub))), m.disc ? /*#__PURE__*/React.createElement("div", {
    className: "r"
  }, /*#__PURE__*/React.createElement("span", null, "Discount"), /*#__PURE__*/React.createElement("span", null, "\u2212", money(m.disc))) : null, /*#__PURE__*/React.createElement("div", {
    className: "r"
  }, /*#__PURE__*/React.createElement("span", null, "Shipping"), /*#__PURE__*/React.createElement("span", null, method ? money(method) : "Free")), /*#__PURE__*/React.createElement("div", {
    className: "r grand"
  }, /*#__PURE__*/React.createElement("span", null, "Total"), /*#__PURE__*/React.createElement("span", null, money(m.net + method)))));
}
function Checkout({
  cart,
  user,
  setUser,
  promo,
  ship,
  go,
  clear,
  flash
}) {
  const goal = ship && ship.threshold || 49;
  const m = bagMath(cart, promo);
  const [step, setStep] = useState(user ? 2 : 1);
  const [tab, setTab] = useState("create");
  const [guest, setGuest] = useState(false);
  const [f, setF] = useState({
    name: user ? user.name : "Sarah Johnson",
    email: user ? user.email : "sarah.johnson@example.com",
    pw: user ? "" : "password123",
    birth: "",
    phone: "",
    addr: "57 W South Temple",
    apt: "",
    city: "Salt Lake City",
    st: "UT",
    zip: "84101",
    phone: "(801) 555-0142",
    card: "4242 4242 4242 4242",
    exp: "08/29",
    cvc: "123",
    cname: user ? user.name : "Sarah Johnson"
  });
  const [errs, setErrs] = useState({});
  const [method, setMethod] = useState("standard");
  const [tip, setTip] = useState(null);
  const [gift, setGift] = useState(false);
  const [done, setDone] = useState(null);
  const set = k => e => setF(Object.assign({}, f, {
    [k]: e.target.value
  }));
  const shipCost = shipPrice(method, m.net, goal, promo);
  const email = v => /^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(v);
  const check = rules => {
    const e = {};
    rules.forEach(([k, ok, msg]) => {
      if (!ok) e[k] = msg;
    });
    setErrs(e);
    return !Object.keys(e).length;
  };
  const next = n => {
    setErrs({});
    setStep(n);
    window.scrollTo(0, 0);
  };
  const submitAcct = ev => {
    ev.preventDefault();
    const rules = [["email", email(f.email), "Enter a valid email address."]];
    if (!guest && tab === "create") rules.unshift(["name", f.name.trim().length > 1, "Enter your full name."]);
    if (!guest && tab === "create") rules.push(["birth", !f.birth || f.birth <= new Date().toISOString().slice(0, 10), "Birthday can\u2019t be in the future."]);
    if (!guest && tab === "create") rules.push(["phone", !f.phone.trim() || /^[+()\d][\d\s().+-]{6,}$/.test(f.phone.trim()), "Enter a valid phone number, or leave it blank."]);
    if (!guest) rules.push(["pw", f.pw.length >= 4, tab === "create" ? "Choose a password of at least four characters." : "Enter your password."]);
    if (!check(rules)) return;
    if (!guest) {
      const nm = tab === "create" ? f.name.trim() : f.email.split("@")[0].replace(/[._]/g, " ").replace(/\b\w/g, c => c.toUpperCase());
      if (tab === "create" && window.AccountMock && window.AccountMock.setBirth) window.AccountMock.setBirth(f.birth, { name: nm, email: f.email });
      setUser({
        name: nm,
        email: f.email,
        birth: tab === "create" ? f.birth : undefined,
        phone: tab === "create" && f.phone.trim() ? f.phone.trim() : undefined
      });
      setF(Object.assign({}, f, {
        name: nm,
        pw: ""
      }));
      flash(tab === "create" ? "Account created" : "Signed in as " + nm);
    }
    next(2);
  };
  const submitShip = ev => {
    ev.preventDefault();
    if (!check([["name", f.name.trim().length > 1, "Enter the recipient\u2019s name."], ["addr", f.addr.trim().length > 3, "Enter a street address."], ["city", f.city.trim().length > 1, "Enter a city."], ["st", f.st.trim().length >= 2, "Enter a state."], ["zip", /^\d{5}(-\d{4})?$/.test(f.zip.trim()), "Enter a five-digit ZIP code."]])) return;
    next(3);
  };
  const place = ev => {
    ev.preventDefault();
    if (!check([["card", f.card.replace(/\s/g, "").length >= 15, "Enter a card number."], ["exp", /^\d{2}\s?\/\s?\d{2}$/.test(f.exp.trim()), "Use MM/YY."], ["cvc", /^\d{3,4}$/.test(f.cvc.trim()), "Enter the security code."]])) return;
    const ordNo = "DB" + String(Date.now()).slice(-7);
    setDone({
      no: ordNo,
      email: f.email,
      total: m.net + shipCost,
      method: SHIP_METHODS.find(x => x.id === method),
      to: f.name + ", " + f.addr + (f.apt ? " " + f.apt : "") + ", " + f.city + ", " + f.st + " " + f.zip,
      last4: f.card.replace(/\s/g, "").slice(-4),
      pre: !!(window.PDPX && m.lines.some(x => window.PDPX.isPre(x.p)))
    });
    const mth = SHIP_METHODS.find(x => x.id === method);
    window.DBOrders && window.DBOrders.add({ no: ordNo, items: m.lines.map(x => ({ id: x.p.id, q: x.l.q, color: x.l.color, imprint: x.l.imprint || null, release: (window.PDPX && window.PDPX.releaseOf(x.p)) || null })), gift: gift, sub: m.net, ship: shipCost, total: m.net + shipCost, method: mth.n, eta: mth.eta, to: f.name + ", " + f.addr + (f.apt ? " " + f.apt : "") + ", " + f.city + ", " + f.st + " " + f.zip, last4: f.card.replace(/\s/g, "").slice(-4) });
    clear();
    window.scrollTo(0, 0);
  };
  if (done) return /*#__PURE__*/React.createElement("div", {
    className: "co"
  }, /*#__PURE__*/React.createElement("div", {
    className: "co-done"
  }, /*#__PURE__*/React.createElement("span", {
    className: "co-ok"
  }, /*#__PURE__*/React.createElement(Ico, {
    name: "check",
    size: 24
  })), /*#__PURE__*/React.createElement("span", {
    className: "db-eyebrow co-eb"
  }, "Order ", done.no), /*#__PURE__*/React.createElement("h1", null, "Thank you for your order"), /*#__PURE__*/React.createElement("p", null, "A confirmation is on its way to ", done.email, ". ", done.method.n, " shipping: ", done.method.eta.replace("Arrives", "arrives"), done.pre ? " Pre-order items ship on their release date, and you won’t be charged for them until they ship." : null), /*#__PURE__*/React.createElement("div", {
    className: "co-rev",
    style: { alignSelf: "stretch" }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", { className: "co-lab" }, "Ship to"), /*#__PURE__*/React.createElement("span", null, done.to)), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", { className: "co-lab" }, "Payment"), /*#__PURE__*/React.createElement("span", null, "Card ending ", done.last4))), /*#__PURE__*/React.createElement("div", {
    className: "totals",
    style: {
      alignSelf: "stretch"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "r grand"
  }, /*#__PURE__*/React.createElement("span", null, done.pre ? "Order total" : "Total charged"), /*#__PURE__*/React.createElement("span", null, money(done.total)))), /*#__PURE__*/React.createElement(DSB, {
    className: "btn-teal",
    onClick: () => go("#/account/orders")
  }, "View orders"), /*#__PURE__*/React.createElement("button", {
    className: "co-link",
    onClick: () => go("#/")
  }, "Keep shopping")));
  if (!m.lines.length) return /*#__PURE__*/React.createElement(DS.EmptyState, { icon: ICON_MAP["shopping-bag"] || "shopping-bag", title: "Your Cart Is Empty", headingLevel: "h1", action: /*#__PURE__*/React.createElement(DSB, {
    className: "btn-gold",
    onClick: () => go("#/")
  }, "START SHOPPING") }, "Add something to your cart to check out.");
  const title = step === 1 ? user && !guest ? "You\u2019re signed in" : guest ? "Check out as a guest" : tab === "create" ? "Create your account" : "Welcome back" : step === 2 ? "Shipping" : "Payment & review";
  return /*#__PURE__*/React.createElement("div", {
    className: "co co-wide"
  }, /*#__PURE__*/React.createElement("div", {
    className: "co-main"
  }, /*#__PURE__*/React.createElement("div", {
    className: "co-top"
  }, /*#__PURE__*/React.createElement(DS.Button, {
    className: "co-back",
    variant: "ghost",
    size: "sm",
    icon: "chevron_left",
    style: { marginLeft: -12 },
    onClick: () => step === 1 ? go("#/bag") : next(step - 1)
  }, step === 1 ? "Back to cart" : "Back"), /*#__PURE__*/React.createElement("span", {
    className: "db-eyebrow co-eb"
  }, "Step ", step, " of 3")), /*#__PURE__*/React.createElement("div", {
    className: "co-prog",
    "aria-hidden": "true"
  }, [1, 2, 3].map(k => /*#__PURE__*/React.createElement("i", {
    key: k,
    className: k <= step ? "on" : ""
  }))), /*#__PURE__*/React.createElement("h1", null, title), step === 1 ? /*#__PURE__*/React.createElement("form", {
    className: "co-form",
    onSubmit: submitAcct,
    noValidate: true
  }, user ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "co-who"
  }, /*#__PURE__*/React.createElement("span", {
    className: "acct-av"
  }, initials(user.name)), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("strong", null, user.name), /*#__PURE__*/React.createElement("span", null, user.email))), /*#__PURE__*/React.createElement(DSB, {
    className: "btn-teal",
    type: "button",
    onClick: () => next(2)
  }, "Continue")) : guest ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(CoField, {
    id: "co-gemail",
    label: "Email",
    type: "email",
    value: f.email,
    onChange: set("email"),
    autoComplete: "email",
    err: errs.email
  }), /*#__PURE__*/React.createElement("p", {
    className: "co-note"
  }, "We\u2019ll send your receipt and tracking here."), /*#__PURE__*/React.createElement(DSB, {
    className: "btn-teal",
    type: "submit"
  }, "Continue"), /*#__PURE__*/React.createElement("button", {
    className: "co-link",
    type: "button",
    onClick: () => {
      setGuest(false);
      setErrs({});
    }
  }, "Sign in or create an account instead")) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(DS.SegmentedControl, {
    className: "co-seg",
    fullWidth: true,
    options: [{ value: "create", label: "Create account" }, { value: "signin", label: "Sign in" }],
    value: tab,
    onChange: v => {
      setTab(v && v.target ? v.target.value : v);
      setErrs({});
    }
  }), tab === "create" ? /*#__PURE__*/React.createElement(CoField, {
    id: "co-name",
    label: "Full name",
    value: f.name,
    onChange: set("name"),
    autoComplete: "name",
    err: errs.name
  }) : null, /*#__PURE__*/React.createElement(CoField, {
    id: "co-email",
    label: "Email",
    type: "email",
    value: f.email,
    onChange: set("email"),
    autoComplete: "email",
    err: errs.email
  }), /*#__PURE__*/React.createElement(CoField, {
    id: "co-pw",
    label: "Password",
    type: "password",
    value: f.pw,
    onChange: set("pw"),
    autoComplete: tab === "create" ? "new-password" : "current-password",
    err: errs.pw
  }), tab === "create" ? /*#__PURE__*/React.createElement(CoField, {
    id: "co-birth",
    label: "Birthday (optional)",
    type: "date",
    max: new Date().toISOString().slice(0, 10),
    value: f.birth,
    onChange: set("birth"),
    autoComplete: "bday",
    err: errs.birth
  }) : null, tab === "create" ? /*#__PURE__*/React.createElement(CoField, {
    id: "co-phone",
    label: "Phone number (optional)",
    type: "tel",
    value: f.phone,
    onChange: set("phone"),
    autoComplete: "tel",
    err: errs.phone
  }) : null, /*#__PURE__*/React.createElement(DSB, {
    className: "btn-teal",
    type: "submit"
  }, tab === "create" ? "Create account" : "Sign in"), /*#__PURE__*/React.createElement("div", {
    className: "co-or"
  }, /*#__PURE__*/React.createElement("span", null, "or")), /*#__PURE__*/React.createElement(DSB, {
    className: "btn-line",
    type: "button",
    onClick: () => {
      setGuest(true);
      setErrs({});
    }
  }, "Continue as guest"))) : null, step === 2 ? /*#__PURE__*/React.createElement("form", {
    className: "co-form",
    onSubmit: submitShip,
    noValidate: true
  }, /*#__PURE__*/React.createElement(CoField, {
    id: "co-sname",
    label: "Full name",
    value: f.name,
    onChange: set("name"),
    autoComplete: "name",
    err: errs.name
  }), /*#__PURE__*/React.createElement(CoField, {
    id: "co-addr",
    label: "Street address",
    value: f.addr,
    onChange: set("addr"),
    autoComplete: "address-line1",
    err: errs.addr
  }), /*#__PURE__*/React.createElement(CoField, {
    id: "co-apt",
    label: "Apartment, suite, etc. (optional)",
    value: f.apt,
    onChange: set("apt"),
    autoComplete: "address-line2"
  }), /*#__PURE__*/React.createElement(CoField, {
    id: "co-city",
    label: "City",
    value: f.city,
    onChange: set("city"),
    autoComplete: "address-level2",
    err: errs.city
  }), /*#__PURE__*/React.createElement("div", {
    className: "co-row"
  }, /*#__PURE__*/React.createElement(CoField, {
    id: "co-st",
    label: "State",
    value: f.st,
    onChange: set("st"),
    autoComplete: "address-level1",
    maxLength: 14,
    err: errs.st
  }), /*#__PURE__*/React.createElement(CoField, {
    id: "co-zip",
    label: "ZIP code",
    value: f.zip,
    onChange: set("zip"),
    autoComplete: "postal-code",
    inputMode: "numeric",
    err: errs.zip
  })), /*#__PURE__*/React.createElement(CoField, {
    id: "co-phone",
    label: "Phone (optional)",
    type: "tel",
    value: f.phone,
    onChange: set("phone"),
    autoComplete: "tel"
  }), /*#__PURE__*/React.createElement("fieldset", {
    className: "co-box"
  }, /*#__PURE__*/React.createElement("legend", null, "Shipping Method:"), SHIP_METHODS.map(x => {
    const p = shipPrice(x.id, m.net, goal, promo);
    return /*#__PURE__*/React.createElement("div", {
      className: "co-meth",
      key: x.id
    }, /*#__PURE__*/React.createElement(DS.Radio, {
      name: "co-meth",
      options: [{ value: x.id, label: x.n }],
      value: method,
      onChange: () => setMethod(x.id)
    }), /*#__PURE__*/React.createElement(DS.Tooltip, {
      label: x.eta,
      open: tip === x.id ? true : undefined
    }, /*#__PURE__*/React.createElement("button", {
      type: "button",
      className: "co-i",
      "aria-label": x.n + " delivery time",
      "aria-expanded": tip === x.id,
      onClick: () => setTip(tip === x.id ? null : x.id)
    }, /*#__PURE__*/React.createElement(InfoI, null))), /*#__PURE__*/React.createElement("span", {
      className: "co-p"
    }, p ? money(p) : "Free"));
  }), /*#__PURE__*/React.createElement(DS.Checkbox, {
    checked: gift,
    onChange: e => setGift(e.target.checked),
    label: "This is a Gift",
    style: { marginTop: 18 }
  })), /*#__PURE__*/React.createElement(DSB, {
    className: "btn-teal",
    type: "submit"
  }, "Continue to payment")) : null, step === 3 ? /*#__PURE__*/React.createElement("form", {
    className: "co-form",
    onSubmit: place,
    noValidate: true
  }, /*#__PURE__*/React.createElement("div", {
    className: "co-rev"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    className: "co-lab"
  }, "Contact"), /*#__PURE__*/React.createElement("span", null, f.email), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "co-link",
    onClick: () => next(1)
  }, "Change")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    className: "co-lab"
  }, "Ship to"), /*#__PURE__*/React.createElement("span", null, f.name, ", ", f.addr, f.apt ? " " + f.apt : "", ", ", f.city, ", ", f.st, " ", f.zip), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "co-link",
    onClick: () => next(2)
  }, "Change")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    className: "co-lab"
  }, "Method"), /*#__PURE__*/React.createElement("span", null, SHIP_METHODS.find(x => x.id === method).n, gift ? " \u00b7 Gift" : ""), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "co-link",
    onClick: () => next(2)
  }, "Change"))), /*#__PURE__*/React.createElement(CoField, {
    id: "co-card",
    label: "Card number",
    value: f.card,
    onChange: set("card"),
    inputMode: "numeric",
    autoComplete: "cc-number",
    placeholder: "1234 5678 9012 3456",
    err: errs.card
  }), /*#__PURE__*/React.createElement("div", {
    className: "co-row"
  }, /*#__PURE__*/React.createElement(CoField, {
    id: "co-exp",
    label: "Expiration",
    value: f.exp,
    onChange: set("exp"),
    autoComplete: "cc-exp",
    placeholder: "MM/YY",
    err: errs.exp
  }), /*#__PURE__*/React.createElement(CoField, {
    id: "co-cvc",
    label: "Security code",
    value: f.cvc,
    onChange: set("cvc"),
    inputMode: "numeric",
    autoComplete: "cc-csc",
    placeholder: "CVC",
    err: errs.cvc
  })), /*#__PURE__*/React.createElement(CoField, {
    id: "co-cname",
    label: "Name on card",
    value: f.cname,
    onChange: set("cname"),
    autoComplete: "cc-name"
  }), /*#__PURE__*/React.createElement(DSB, {
    className: "btn-teal",
    type: "submit"
  }, "Place order")) : null), /*#__PURE__*/React.createElement("aside", {
    className: "co-side"
  }, /*#__PURE__*/React.createElement(CoSummary, {
    m: m,
    method: shipCost,
    go: go
  })));
}
Object.assign(window, {
  BagPage,
  Checkout,
  SHIP_METHODS,
  shipPrice
});
/* src/subscriptions.jsx */
/* Subscriptions overview (#/account/subscriptions). Bookshelf+ "Manage" opens the existing flow at #/account/subscriptions/bookshelf-plus. */
const SUB_RENEW = "October 28, 2026";
const SUB_PRICES = {
  reg: {
    m: 12.99,
    y: 129
  },
  plat: {
    m: 9.99,
    y: 99
  }
};
const SUB_POINTS = "1,240";
const BSP_BENEFITS = ["Unlimited listening and reading across 4,000+ audiobooks and eBooks", "Exclusive podcasts", "New audiobooks on release day"];
const PLAT_BENEFITS = ["Earn rewards on every purchase", "Early access to seasonal releases", "Platinum member price on Bookshelf+"];
const subMoney = n => "$" + n.toFixed(2).replace(/\.00$/, "");
function SubBenefits({
  items
}) {
  return /*#__PURE__*/React.createElement("ul", {
    className: "sub-ben"
  }, items.map(b => /*#__PURE__*/React.createElement("li", {
    key: b
  }, /*#__PURE__*/React.createElement(Ico, {
    name: "check",
    size: 16
  }), /*#__PURE__*/React.createElement("span", null, b))));
}
function SubRow({
  k,
  v
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "sub-row"
  }, /*#__PURE__*/React.createElement("dt", null, k), /*#__PURE__*/React.createElement("dd", null, v));
}
function BspLogo() {
  return /*#__PURE__*/React.createElement("img", {
    className: "sub-logo",
    src: window.__resources && window.__resources.bsplus || "assets/bookshelfplus.svg",
    alt: "Bookshelf+"
  });
}
function Subscriptions({
  only,
  user,
  subs,
  go,
  onSignIn,
  onGo,
  onJoinPlatinum,
  onLeavePlatinum
}) {
  const [leave, setLeave] = useState(false);
  const {
    Button,
    Badge,
    Card,
    Dialog
  } = DS;
  if (!user) return /*#__PURE__*/React.createElement(DS.EmptyState, { icon: ICON_MAP["user"] || "user", title: "Sign In to See Your Subscriptions", headingLevel: "h1", action: /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    onClick: onSignIn
  }, "Sign in") }, "Your Bookshelf+ plan and Platinum Rewards membership are managed from your account.");
  const tier = subs.platinum ? SUB_PRICES.plat : SUB_PRICES.reg;
  const yearly = subs.bspPlan === "yearly";
  const price = yearly ? subMoney(tier.y) + "/year" : subMoney(tier.m) + "/month";
  const any = subs.bookshelf || subs.platinum;
  const all = subs.bookshelf && subs.platinum;
  let bst = null;
  try { bst = JSON.parse(localStorage.getItem("db-bsp-status") || "null"); } catch (e) {}
  const bShort = d => String(d || "").replace(/^(\w{3})\w*/, "$1").replace(/, \d{4}$/, "");
  const bBadge = bst && bst.status === "scheduled" ? ["yellow", "Ends " + bShort(bst.endDate)] : bst && bst.status === "paused" ? ["clay", "Pauses " + bShort(bst.from)] : ["accent", "Active"];
  const bDate = bst && bst.status === "scheduled" ? ["Access until", bst.endDate] : bst && bst.status === "paused" ? ["Billing resumes", bst.resume] : ["Next renewal", SUB_RENEW];
  const bNote = bst && bst.status === "scheduled" ? "Cancelled. You have full access until " + bst.endDate + " and won\u2019t be charged again." : bst && bst.status === "paused" ? "Paused from " + bst.from + ". Billing resumes " + bst.resume + "." : null;
  const SubHead = ({ mark, badge }) => React.createElement("div", { className: "sub-top" }, mark, badge || null);
  const bspMark = React.createElement(BspLogo, null);
  const platMark = React.createElement("span", { className: "sub-ttl" }, React.createElement("span", { className: "sub-ico", "aria-hidden": "true" }, React.createElement(Ico, { name: "redeem", size: 20 })), React.createElement("h3", null, "Platinum Rewards"));
  const bsp = React.createElement(Card, { key: "bsp", padding: "md", className: "sub-c sub-on" },
    React.createElement(SubHead, { mark: bspMark, badge: React.createElement(Badge, { tone: bBadge[0] }, bBadge[1]) }),
    React.createElement("dl", { className: "sub-dl" }, React.createElement(SubRow, { k: "Plan", v: (yearly ? "Yearly" : "Monthly") + " \u00b7 " + price }), React.createElement(SubRow, { k: bDate[0], v: bDate[1] }), React.createElement(SubRow, { k: "Billed to", v: "Visa ending in 4242" })),
    React.createElement("p", { className: "sub-note" }, bNote || (subs.platinum ? "Platinum member price, applied automatically." : "Unlimited listening and reading across 4,000+ audiobooks and eBooks.")),
    React.createElement("div", { className: "sub-acts" }, React.createElement(Button, { variant: "secondary", size: "sm", onClick: () => go("#/account/subscriptions/bookshelf-plus") }, "Manage")));
  const plat = React.createElement(Card, { key: "plat", ground: "pearl", bordered: false, padding: "md", className: "sub-c sub-on" },
    React.createElement(SubHead, { mark: platMark, badge: React.createElement(Badge, { tone: "charcoal" }, "Member") }),
    React.createElement("dl", { className: "sub-dl" }, React.createElement(SubRow, { k: "Tier", v: "Platinum \u00b7 Free" }), React.createElement(SubRow, { k: "Points", v: SUB_POINTS }), React.createElement(SubRow, { k: "Renews", v: "March 3, 2027" })),
    React.createElement("p", { className: "sub-note" }, subs.bookshelf ? "Your Platinum price is applied to Bookshelf+ automatically." : "Earn rewards on every purchase."),
    React.createElement("div", { className: "sub-acts" }, React.createElement(Button, { variant: "secondary", size: "sm", onClick: () => go("#/account/subscriptions/platinum-rewards") }, "Manage")));
  const bspPromo = React.createElement(Card, { key: "bsp-p", ground: "pearl", bordered: false, padding: "md", className: "sub-c sub-off" },
    React.createElement(SubHead, { mark: bspMark }),
    React.createElement("p", { className: "sub-lede" }, "Your digital library and audiobooks."),
    React.createElement(SubBenefits, { items: BSP_BENEFITS }),
    React.createElement("p", { className: "sub-note" }, "Try it free for 14 days. Cancel before the trial ends and you won\u2019t be charged."),
    React.createElement("div", { className: "sub-acts sub-acts-split" }, React.createElement(Button, { size: "md", variant: "secondary", className: "sub-more", onClick: () => go("#/bookshelf-plus") }, "Learn More"), React.createElement(Button, { size: "md", className: "sub-trial", onClick: () => (window.BspSignup && window.BspSignup.open ? window.BspSignup.open() : go("#/bookshelf-plus")) }, "Start free trial")));
  const platPromo = React.createElement(Card, { key: "plat-p", ground: "white", bordered: true, padding: "md", className: "sub-c sub-off sub-plat-off" },
    React.createElement(SubHead, { mark: platMark }),
    React.createElement("p", { className: "sub-lede" }, "Rewards and member pricing with every order."),
    React.createElement(SubBenefits, { items: PLAT_BENEFITS }),
    React.createElement("p", { className: "sub-note" }, "Free to join. Membership starts the moment you sign up."),
    React.createElement("div", { className: "sub-acts sub-acts-split" }, React.createElement(Button, { size: "md", variant: "secondary", className: "sub-more", onClick: () => onGo("Platinum Rewards") }, "Learn More"), React.createElement(Button, { size: "md", className: "sub-join", onClick: onJoinPlatinum }, "Join Platinum")));
  if (only) return React.createElement("div", { className: "subs subs-only" },
    React.createElement("div", { className: "subs-h" }, React.createElement("h1", null, only === "bsp" ? "Bookshelf+" : "Platinum Rewards")),
    React.createElement("div", { className: "subs-grid subs-one" }, only === "bsp" ? bspPromo : platPromo),
    only === "bsp" && window.BspSignup ? React.createElement(window.BspSignup.Launcher, { platinum: !!subs.platinum }) : null);
  return /*#__PURE__*/React.createElement("div", {
    className: "subs"
  }, /*#__PURE__*/React.createElement("div", {
    className: "subs-h"
  }, /*#__PURE__*/React.createElement("span", {
    className: "db-eyebrow subs-eb"
  }, "My Account"), /*#__PURE__*/React.createElement("h1", null, "Subscriptions"), !any ? /*#__PURE__*/React.createElement("p", null, "You don\u2019t have any subscriptions yet. Both are available with your account.") : null), any ? /*#__PURE__*/React.createElement("section", {
    className: "subs-sec"
  }, /*#__PURE__*/React.createElement("h2", {
    className: "db-eyebrow subs-lab"
  }, "Your subscriptions"), /*#__PURE__*/React.createElement("div", {
    className: "subs-grid"
  }, [subs.bookshelf ? bsp : null, subs.platinum ? plat : null])) : null, !all ? /*#__PURE__*/React.createElement("section", {
    className: "subs-sec"
  }, /*#__PURE__*/React.createElement("h2", {
    className: "db-eyebrow subs-lab"
  }, any ? "Also available" : "Available to you"), /*#__PURE__*/React.createElement("div", {
    className: "subs-grid"
  }, [!subs.bookshelf ? bspPromo : null, !subs.platinum ? platPromo : null])) : null, /*#__PURE__*/React.createElement(Dialog, {
    open: leave,
    size: "sm",
    tone: "warning",
    title: "Leave Platinum Rewards?",
    description: "You\u2019ll lose your " + SUB_POINTS + " points" + (subs.bookshelf ? " and the Platinum price on Bookshelf+" : "") + ". You can join again any time.",
    onClose: () => setLeave(false),
    footer: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Button, {
      variant: "secondary",
      size: "md",
      onClick: () => setLeave(false)
    }, "Stay a member"), /*#__PURE__*/React.createElement(Button, {
      size: "md",
      onClick: () => {
        setLeave(false);
        onLeavePlatinum();
      }
    }, "Leave program"))
  }));
}
/* src/app.jsx */
const CART_KEY = "db-mobile-cart",
  FAV_KEY = "db-mobile-fav",
  USER_KEY = "db-mobile-user";
const load = (k, d) => {
  try {
    const v = JSON.parse(localStorage.getItem(k));
    return v || d;
  } catch (e) {
    return d;
  }
};
const STATIC_PAGES = {
  "Check Order": ["Enter an order number and the email used at checkout to see where a shipment is."],
  "Purchase an eGift Card": ["eGift cards arrive by email, usually within a few minutes, in amounts from $10 to $500."],
  "Gift Card Balance": ["Enter a card number and PIN to see the remaining balance."],
  "Platinum Rewards": ["Platinum Rewards members earn on every purchase and get early access to seasonal releases."],
  "Request a Catalog": ["Catalogs mail four times a year \u2014 spring, summer, fall, and Christmas."],
  "Contact Us": ["Customer service is available Monday through Friday, 8:00 AM to 6:00 PM Mountain Time, at 1-800-453-4532."],
  "Questions & Support": ["Answers to the most common questions about orders, shipping, digital books, and returns."],
  "Shipping & Returns": ["Free shipping on orders $49+ for standard domestic US. Surcharges still apply for large items.", "Returns are accepted within 30 days of delivery. Imprinted and personalized items are non-returnable."],
  "Do Not Sell My Information": ["Submit a request to opt out of the sale or sharing of personal information."],
  "Deseret Book Store Locations": ["Deseret Book has stores across Utah, Idaho, Arizona, Nevada, and Texas."],
  "About Deseret Book": ["Deseret Book has published and sold books for Latter-day Saint readers since 1866 \u2014 resources to build faith, strengthen families, and promote personal virtues."],
  "Careers": ["Openings across retail, publishing, distribution, and technology."],
  "Terms of Use": ["The terms that govern use of this site and the purchase of physical and digital goods."],
  "Privacy Policy": ["How personal information is collected, used, and protected."],
  "Events": ["Author signings, firesides, and Deseret Book Presents events through the year."],
  "Blog": ["Reading lists, author interviews, and study helps, published weekly."], "Browse All Categories": ["Every shelf in one place."],
  "Facebook": ["Follow Deseret Book on Facebook for new releases and event news."],
  "Instagram": ["Follow Deseret Book on Instagram for new releases and event news."]
};
const SHIP = {
  shipStyle: "bar",
  shipAccent: "var(--db-yellow-300)",
  shipHeight: 6,
  shipThreshold: 49,
  shipGoalMark: true
};
const FLOW = !!window.CHECKOUT_FLOW;

/* Bookshelf+ pages (src/build/bookshelf-pages.js) rendered inside the site shell. */
const BSP_ROUTES = {
  "#/bookshelf-plus": "general",
  "#/bookshelf-plus/v2": "general-v2",
  "#/bookshelf-plus/platinum": "general-platinum",
  "#/bookshelf-plus/fiction": "fiction",
  "#/bookshelf-plus/fiction-platinum": "fiction-platinum",
  "#/account/subscriptions/bookshelf-plus": "subscriptions",
  "#/bookshelf-plus/cancel": "subscriptions"
};
/* Subscription state comes from the Tweaks panel in Concept F.html (db-subs event). */
const SUBS_DEFAULT = {
  platinum: true,
  bookshelf: true,
  bspPlan: "monthly",
  bspScenario: "standard"
};
function BookshelfPage({
  k,
  props
}) {
  const P = (window.BSP_PAGES || {})[k];
  const local = e => {
    const el = e.target.closest && e.target.closest("a[href^='#']");
    if (!el || e.defaultPrevented) return;
    const href = el.getAttribute("href");
    if (href.indexOf("#/") === 0) return;
    e.preventDefault();
    const t = href.length > 1 && document.getElementById(href.slice(1));
    if (t) window.scrollTo(0, t.getBoundingClientRect().top + window.scrollY - 80);
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "bsp-page",
    "data-bsp": k,
    onClick: local
  }, P ? /*#__PURE__*/React.createElement(P, props || {}) : null);
}
function App() {
  const t = SHIP;
  const [bagPromo, setBagPromo] = useState(null);
  const ROUTE_KEY = "db-route:" + location.pathname;
  const [route, setRoute] = useState(() => {
    if (location.hash) return location.hash;
    const r = sessionStorage.getItem(ROUTE_KEY);
    if (r && r !== "#/") {
      try {
        history.replaceState(null, "", r);
      } catch (e) {}
      return r;
    }
    return "#/";
  });
  useEffect(() => {
    sessionStorage.setItem(ROUTE_KEY, route);
  }, [route]);
  const [cart, setCart] = useState(() => load(CART_KEY, []));
  const [fav, setFav] = useState(() => {
    /* One-time demo top-up so the wishlist has enough items to show two full rows plus a second page. */
    let f = load(FAV_KEY, []);
    try {
      if (!localStorage.getItem("db-fav-demo-v1")) {
        const extra = D.products.filter(p => f.indexOf(p.id) < 0 && p.img && p.img.length).slice(0, Math.max(0, 12 - f.length)).map(p => p.id);
        f = f.concat(extra);
        localStorage.setItem("db-fav-demo-v1", "1");
        localStorage.setItem(FAV_KEY, JSON.stringify(f));
      }
    } catch (e) {}
    return f;
  });
  const [menu, setMenu] = useState(false);
  const [bag, setBag] = useState(false);
  const [acct, setAcct] = useState(false);
  const [user, setUser] = useState(() => load(USER_KEY, null));
  const [search, setSearch] = useState(false);
  const [toast, setToast] = useState(null);
  const [page, setPage] = useState(null);
  const pendingFav = useRef(null);
  const [subs, setSubs] = useState(() => Object.assign({}, SUBS_DEFAULT, window.DB_SUBS || {}));
  useEffect(() => {
    const h = e => setSubs(Object.assign({}, SUBS_DEFAULT, e.detail));
    window.addEventListener("db-subs", h);
    return () => window.removeEventListener("db-subs", h);
  }, []);
  useEffect(() => {
    const h = () => {
      setRoute(location.hash || "#/");
      setMenu(false);
      setSearch(false);
      setBag(false);
      setAcct(false);
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", h);
    return () => window.removeEventListener("hashchange", h);
  }, []);
  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }, [cart]);
  useEffect(() => {
    localStorage.setItem(FAV_KEY, JSON.stringify(fav));
  }, [fav]);
  useEffect(() => {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
    window.DB_USER = user;
  }, [user]);
  useEffect(() => {
    const h = e => {
      const d = e.detail || {};
      setSubs(s => Object.assign({}, s, { bookshelf: true, bspPlan: d.plan || s.bspPlan }));
      setUser(u => u || d.user || null);
    };
    window.addEventListener("db-bsp-subscribed", h);
    return () => window.removeEventListener("db-bsp-subscribed", h);
  }, []);
  window.__dbAdd = (...args) => add(...args);
  const go = hash => {
    if (location.hash === hash) {
      setMenu(false);
      setSearch(false);
      window.scrollTo(0, 0);
    } else location.hash = hash;
  };
  const flash = (msg, action, tone, onAct, opts) => {
    setToast(Object.assign({
      msg,
      action,
      tone,
      onAct,
      id: Date.now()
    }, opts || {}));
  };
  const [added, setAdded] = useState(null);
  const add = (p, q, color, imprint) => {
    const qty = q || 1;
    const lk = (id, col, im) => id + "|" + (col || "") + "|" + (im ? im.style + ":" + im.text : "");
    setCart(c => {
      const k = lk(p.id, color, imprint);
      const i = c.findIndex(l => lk(l.id, l.color, l.imprint) === k);
      if (i > -1) {
        const n = c.slice();
        n[i] = Object.assign({}, n[i], {
          q: n[i].q + qty
        });
        return n;
      }
      return c.concat([{
        id: p.id,
        q: qty,
        color: color || null,
        imprint: imprint || null,
        key: k + "-" + Date.now()
      }]);
    });
    /* Every width: open the bag on the item just added (highlighted) instead of a toast. */
    setToast(null);
    setMenu(false);
    setSearch(false);
    setAcct(false);
    setAdded(a => ({ k: lk(p.id, color, imprint), n: (a ? a.n : 0) + 1 }));
    setBag(true);
  };
  const setQty = (i, q) => setCart(c => q < 1 ? c.filter((_, k) => k !== i) : c.map((l, k) => k === i ? Object.assign({}, l, {
    q: Math.min(20, q)
  }) : l));
  const remove = i => setCart(c => c.filter((_, k) => k !== i));
  const toggleFav = id => {
    if (!user) {
      pendingFav.current = id;
      setMenu(false);
      setSearch(false);
      setBag(false);
      setAcct(true);
      flash("Sign in to save items to your wishlist");
      return;
    }
    setFav(f => {
      const on = f.indexOf(id) > -1;
      if (on) flash("Removed from wishlist", "Undo", "undo", () => setFav(g => g.indexOf(id) > -1 ? g : g.concat([id])));else flash("Saved to your wishlist", null, "ok");
      return on ? f.filter(x => x !== id) : f.concat([id]);
    });
  };
  const openPage = label => {
    if (String(label).indexOf("acct:") === 0) {
      setAcct(false);
      go("#/account/" + ACCT_SLUG[label.slice(5)]);
      return;
    }
    if (label === "My Account") {
      setMenu(false);
      setSearch(false);
      setBag(false);
      setAcct(false);
      go("#/account/" + ACCT_SLUG[ACCT_GROUPS[0][1][0]]);
      return;
    }
    if (label === "Bookshelf Plus") {
      setAcct(false);
      go("#/bookshelf-plus");
      return;
    }
    if (label === "Orders") {
      setAcct(false);
      go("#/account/orders");
      return;
    }
    if (label === "Subscriptions") {
      setAcct(false);
      go("#/account/subscriptions");
      return;
    }
    if (label === "Blog" || label === "Deseret Book Blog") {
      setMenu(false);
      setSearch(false);
      setBag(false);
      setAcct(false);
      go("#/blog");
      return;
    }
    if (label === "Deseret Book Store Locations") {
      go("#/stores");
      return;
    }
    if (window.FP_PAGES && window.FP_PAGES[label]) {
      setMenu(false);
      setSearch(false);
      setBag(false);
      setAcct(false);
      go("#/info/" + window.FP_SLUG(label));
      return;
    }
    setPage(label);
    go("#/page");
  };
  window.__openPage = openPage;
  const count = cart.reduce((s, l) => s + l.q, 0);
  let body;
  const acctSec = acctSection(route);
  const acctBody = () => {
    const signIn = () => setAcct(true);
    const joinP = () => { setSubs(s => Object.assign({}, s, { platinum: true })); flash("Welcome to Platinum Rewards", null, "ok"); };
    const leaveP = () => { setSubs(s => Object.assign({}, s, { platinum: false })); flash("You\u2019ve left Platinum Rewards"); };
    if (acctSec === "orders") return React.createElement(window.Orders, { key: route, id: route.indexOf("#/account/orders/") === 0 ? decodeURIComponent(route.slice(17)) : "", user: user, go: go, onSignIn: signIn });
    if (acctSec === "wishlist") return React.createElement(Wishlist, { fav: fav, go: go, add: add, toggleFav: toggleFav, user: user, onSignIn: signIn });
    if (acctSec === "bookshelf-plus") return subs.bookshelf ? React.createElement(BookshelfPage, { key: "bsp-manage", k: "subscriptions", props: { platinum: subs.platinum, plan: subs.bspPlan, scenario: subs.bspScenario || "standard", startScreen: "details", onExit: () => go("#/account/bookshelf-plus"), onStartCancel: () => go("#/bookshelf-plus/cancel") } }) : React.createElement(Subscriptions, { only: "bsp", user: user, subs: subs, go: go, onSignIn: signIn, onGo: openPage, onJoinPlatinum: joinP, onLeavePlatinum: leaveP });
    if (acctSec === "platinum-rewards") return subs.platinum ? React.createElement(window.PlatinumManage, { user: user, subs: subs, go: go, onSignIn: signIn, onJoin: joinP, onLeave: leaveP }) : React.createElement(Subscriptions, { only: "plat", user: user, subs: subs, go: go, onSignIn: signIn, onGo: openPage, onJoinPlatinum: joinP, onLeavePlatinum: leaveP });
    const AM = window.AccountMock || {};
    const amKey = { "account-information": "info", "addresses": "addresses", "payment-methods": "payment" }[acctSec];
    if (amKey && AM[amKey]) return React.createElement(AM[amKey], { key: acctSec, user: user });
    const lbl = ACCT_BY_SLUG[acctSec];
    return React.createElement(SimplePage, { title: lbl, body: STATIC_PAGES[lbl] || ["More detail lives on deseretbook.com."], go: go });
  };
  const isHome = !(route.indexOf("#/series/") === 0 || route.indexOf("#/c/") === 0 || route.indexOf("#/search/") === 0 || route.indexOf("#/p/") === 0 || route.indexOf("#/blog") === 0 || route.indexOf("#/page/") === 0 || route.indexOf("#/info/") === 0 || route.indexOf("#/bookshelf-plus") === 0 || route.indexOf("#/account") === 0 || ["#/wishlist", "#/stores", "#/page", "#/bag", "#/checkout"].indexOf(route) >= 0);
  const shipCfg = {
    style: t.shipStyle,
    accent: t.shipAccent,
    height: t.shipHeight,
    threshold: t.shipThreshold,
    goalMark: t.shipGoalMark,
    std: FLOW ? 6.99 : 5.99
  };
  if (route.indexOf("#/c/") === 0) body = /*#__PURE__*/React.createElement(Category, {
    id: route.slice(4),
    go: go,
    add: add
  });else if (route.indexOf("#/search/") === 0) {
    let sq = route.slice(9);
    try { sq = decodeURIComponent(sq); } catch (e) {}
    body = /*#__PURE__*/React.createElement(window.PLP.Page, {
      key: "search:" + sq,
      id: "search",
      search: sq,
      go: go,
      add: add
    });
  } else if (route.indexOf("#/p/") === 0) body = /*#__PURE__*/React.createElement(Product, {
    id: route.slice(4),
    go: go,
    add: add,
    fav: user ? fav : [],
    toggleFav: toggleFav,
    shipMin: t.shipThreshold
  });else if (route.indexOf("#/series/") === 0) body = /*#__PURE__*/React.createElement(window.PDPX.SeriesPage, {
    key: route,
    slug: route.slice(9),
    go: go,
    add: add
  });else if (route.indexOf("#/blog/") === 0) body = /*#__PURE__*/React.createElement(BlogPost, {
    i: route.slice(7),
    go: go,
    add: add
  });else if (route === "#/blog") body = /*#__PURE__*/React.createElement(BlogIndex, {
    go: go
  });else if (acctSec) body = React.createElement(AccountPage, { user: user, subs: subs, section: acctSec, go: go, route: route, onSignIn: u => { setUser(u); flash("Signed in as " + u.name, null, "ok"); }, onSignOut: () => { setUser(null); flash("Signed out"); go("#/"); } }, acctBody());else if (route === "#/wishlist") body = /*#__PURE__*/React.createElement(Wishlist, {
    fav: fav,
    go: go,
    add: add,
    toggleFav: toggleFav,
    user: user,
    onSignIn: () => setAcct(true)
  });else if (FLOW && route === "#/bag") body = /*#__PURE__*/React.createElement(BagPage, {
    cart: cart,
    setQty: setQty,
    remove: remove,
    fav: fav,
    toggleFav: toggleFav,
    go: go,
    ship: shipCfg,
    promo: bagPromo,
    setPromo: setBagPromo
  });else if (FLOW && route === "#/checkout") body = /*#__PURE__*/React.createElement(Checkout, {
    cart: cart,
    user: user,
    setUser: setUser,
    promo: bagPromo,
    ship: shipCfg,
    go: go,
    clear: () => {
      setCart([]);
      setBagPromo(null);
    },
    flash: flash
  });else if (route === "#/stores") body = /*#__PURE__*/React.createElement(Stores, {
    go: go
  });else if (route.indexOf("#/account/orders") === 0) body = /*#__PURE__*/React.createElement(window.Orders, {
    key: route,
    id: decodeURIComponent(route.slice(17)),
    user: user,
    go: go,
    onSignIn: () => setAcct(true)
  });else if (route === "#/account/subscriptions/platinum-rewards") body = /*#__PURE__*/React.createElement(window.PlatinumManage, {
    user: user,
    subs: subs,
    go: go,
    onSignIn: () => setAcct(true),
    onJoin: () => {
      setSubs(s => Object.assign({}, s, {
        platinum: true
      }));
      flash("Welcome to Platinum Rewards", null, "ok");
    },
    onLeave: () => {
      setSubs(s => Object.assign({}, s, {
        platinum: false
      }));
      flash("You\u2019ve left Platinum Rewards");
    }
  });else if (route === "#/account/subscriptions") body = /*#__PURE__*/React.createElement(Subscriptions, {
    user: user,
    subs: subs,
    go: go,
    onSignIn: () => setAcct(true),
    onGo: openPage,
    onJoinPlatinum: () => {
      setSubs(s => Object.assign({}, s, {
        platinum: true
      }));
      flash("Welcome to Platinum Rewards", null, "ok");
    },
    onLeavePlatinum: () => {
      setSubs(s => Object.assign({}, s, {
        platinum: false
      }));
      flash("You\u2019ve left Platinum Rewards");
    }
  });else if (BSP_ROUTES[route]) body = /*#__PURE__*/React.createElement(BookshelfPage, {
    key: route,
    /* Platinum pricing only shows when we know the visitor is a Platinum member; everyone else gets the regular page. */
    k: /-platinum$/.test(BSP_ROUTES[route]) && !(user && subs.platinum) ? BSP_ROUTES[route].replace(/-platinum$/, "") : BSP_ROUTES[route],
    props: route === "#/bookshelf-plus/cancel" ? {
      platinum: subs.platinum,
      plan: subs.bspPlan,
      scenario: subs.bspScenario || "standard",
      startScreen: "reason",
      flowOnly: true,
      onExit: () => go("#/account/bookshelf-plus"),
      onFlash: m => flash(m, null, "ok")
    } : route === "#/account/subscriptions/bookshelf-plus" ? {
      platinum: subs.platinum,
      plan: subs.bspPlan,
      scenario: subs.bspScenario || "standard",
      startScreen: "details",
      onExit: () => go("#/account/subscriptions")
    } : { member: !!(user && subs.platinum) }
  });else if (route.indexOf("#/page/") === 0) {
    const pl = decodeURIComponent(route.slice(7));
    body = /*#__PURE__*/React.createElement(SimplePage, {
      title: pl,
      body: (STATIC_PAGES[pl] || ["More detail lives on deseretbook.com."]).map(s => s.split("$49").join("$" + t.shipThreshold)),
      go: go
    });
  } else if (route.indexOf("#/info/") === 0 && window.FooterPage) {
    /* #/info/<page>[/<sub>]: the sub path opens a deeper view (a help topic, a tab, a contact section). */
    const sl = route.slice(7).split("/")[0];
    const sub = decodeURIComponent(route.slice(7 + sl.length + 1));
    const lbl = Object.keys(window.FP_PAGES || {}).find(k => window.FP_SLUG(k) === sl);
    body = lbl ? /*#__PURE__*/React.createElement(window.FooterPage, {
      key: lbl,
      label: lbl,
      sub: sub,
      go: go,
      onGo: openPage,
      flash: flash,
      user: user,
      add: add
    }) : /*#__PURE__*/React.createElement(NotFound, {
      go: go
    });
  } else if (route === "#/page") body = /*#__PURE__*/React.createElement(SimplePage, {
    title: page || "Deseret Book",
    body: (STATIC_PAGES[page] || ["More detail lives on deseretbook.com."]).map(s => s.split("$49").join("$" + t.shipThreshold)),
    go: go
  });else if (route.indexOf("#/") === 0 && route !== "#/" && ["#/bag", "#/checkout"].indexOf(route) < 0) body = /*#__PURE__*/React.createElement(NotFound, {
    go: go
  });else body = /*#__PURE__*/React.createElement(Home, {
    go: go,
    add: add
  });
  return /*#__PURE__*/React.createElement("div", {
    className: "phone"
  }, /*#__PURE__*/React.createElement(Header, {
    noAnn: route.indexOf("#/bookshelf-plus") === 0 || route.indexOf("#/account") === 0 || route === "#/wishlist" || !!BSP_ROUTES[route] || (route === "#/page" && ["Addresses", "Payment methods", "Account Information", "Platinum Rewards"].indexOf(page) > -1),
    count: count,
    user: user,
    onMenu: () => {
      setSearch(false);
      setBag(false);
      setAcct(false);
      setMenu(true);
    },
    onSearch: () => {
      setMenu(false);
      setBag(false);
      setAcct(false);
      setSearch(true);
    },
    onHome: () => go("#/"),
    onBag: () => {
      setMenu(false);
      setSearch(false);
      setAcct(false);
      setBag(true);
    },
    onAccount: () => {
      setMenu(false);
      setSearch(false);
      setBag(false);
      setAcct(true);
    },
    search: search,
    onCloseSearch: () => setSearch(false),
    onOpenProduct: id => go("#/p/" + id),
    onSearchAll: q => go("#/search/" + encodeURIComponent(q)),
    onGoCat: id => go(id.charAt(0) === "#" ? id : "#/c/" + id),
    shipMin: t.shipThreshold
  }), /*#__PURE__*/React.createElement("main", null, body), /*#__PURE__*/React.createElement(Footer, {
    onGo: openPage,
    onStore: () => go("#/stores")
  }), /*#__PURE__*/React.createElement("div", {
    className: "ovh"
  }, /*#__PURE__*/React.createElement("div", {
    className: "scrim" + (search ? " on" : ""),
    onClick: () => {
      setMenu(false);
      setSearch(false);
      setBag(false);
      setAcct(false);
    }
  }), /*#__PURE__*/React.createElement(Drawer, {
    open: menu,
    onClose: () => setMenu(false),
    onGo: id => go("#/c/" + id),
    onAccount: () => go("#/account/" + ACCT_SLUG[ACCT_GROUPS[0][1][0]]),
    onRoute: go,
    user: user
  }), /*#__PURE__*/React.createElement(BagDrawer, {
    open: bag,
    onClose: () => setBag(false),
    added: added,
    cart: cart,
    setQty: setQty,
    remove: remove,
    clear: () => setCart([]),
    go: go,
    ship: shipCfg,
    onViewBag: FLOW ? p => {
      setBagPromo(p);
      setBag(false);
      go("#/bag");
    } : null,
    onCheckout: FLOW ? p => {
      setBagPromo(p);
      setBag(false);
      go("#/checkout");
    } : null
  }), /*#__PURE__*/React.createElement(Toast, {
    on: !!toast,
    seq: toast ? toast.id : 0,
    tone: toast ? toast.tone : null,
    msg: toast ? toast.msg : "",
    action: toast ? toast.action : null,
    persistent: toast ? toast.persistent : false,
    duration: toast ? toast.duration : undefined,
    onAction: () => {
      const act = toast && toast.onAct;
      setToast(null);
      if (act) act();else setBag(true);
    },
    onDismiss: () => setToast(null)
  }), /*#__PURE__*/React.createElement(AccountDrawer, {
    open: acct,
    onClose: () => setAcct(false),
    user: user,
    subs: subs,
    onSignIn: u => {
      setUser(u);
      const pf = pendingFav.current;
      pendingFav.current = null;
      if (pf) {
        setFav(f => f.indexOf(pf) > -1 ? f : f.concat([pf]));
        setAcct(false);
        flash("Signed in as " + u.name + ". Saved to your wishlist", null, "ok");
      } else flash("Signed in as " + u.name, null, "ok");
    },
    onSignOut: () => {
      setUser(null);
      flash("Signed out");
    },
    onGo: openPage,
    onWishlist: () => go("#/account/wishlist")
  })));
}
ReactDOM.createRoot(document.getElementById("root")).render(/*#__PURE__*/React.createElement(App, null));
