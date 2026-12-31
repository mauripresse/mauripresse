/* Données du site — catalogue repris de mauripresse.com.
   ⚠️ TARIFS : la grille « Cartes de visite » reprend celle du calculateur actuel.
   Les grilles Flyers et Roll-up ainsi que les majorations d'options sont
   INDICATIVES et doivent être remplacées par les vrais tarifs de l'atelier. */

const IMG = "assets/img/"; /* logo et favicon, hébergés avec le site */

/* Photos libres de droits (Unsplash, licence gratuite), choisies pour correspondre à chaque produit */
const PH = (id, w = 1200) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`;
/* Photos Pexels (licence libre, usage commercial autorisé, sans attribution obligatoire) */
const PXL = (id, w = 900, h = 600) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}&h=${h}&fit=crop`;
const PHOTOS = {
  tampons: "1619418602850-35ad20aa1700",       // tampon en bois posé sur un document (Unsplash, licence libre)
  hero: "1777652918682-dec5c79d1301",         // remise de carte de visite en main propre
  atelier: "1503694978374-8a2fa686963a",       // presse offset en marche
  grandformat: "1693031630369-bd429a57f115",   // imprimante grand format
  cmyk: "1715154470884-1c2be0b0129f",          // compte-fils sur charte CMJN
  papiers: "1750537735437-847075c29538",       // stock de papiers colorés
  cartes: "1777652918753-d66882b15391", // deux cartes de visite sur bois
  flyers: "1784217066842-508f135591ff", // flyer imprimé sur table
  depliants: "1769893715447-8f12c382e49c",     // dépliants pliés
  brochures: "1658863025658-4a259cc68fc9",     // brochures et livres imprimés
  affiches: "1572188863110-46d457c9234d", // affiches encadrées
  papeterie: "1520764588094-8fc067746a8e",     // papeterie d'entreprise
  etiquettes: "1758799012068-9235d4181456", // mur d'autocollants
  vinyle: "1769437541941-22aaaef1247c", // lettrage adhésif sur vitrine
  rollup: "1761225646548-bc92fea0dc72",        // stand avec visuel imprimé
  signaletique: "1754326450638-840ba690a379", // enseigne suspendue
  enseignes: "1502739423516-a7da6332f56f",     // lettres en relief sur façade
  rigide: "1543487945-139a97f387d5",           // affiche encadrée
  plv: "1761195689615-9469b65dac01",           // salon professionnel
  packaging: "1648587456176-4969b0124b12", // emballages kraft personnalisés
  textile: "1456456496250-d5e7c0a9b44d",       // sérigraphie textile
  reprographie: "1650094980833-7373de26feb6",  // copieur
  sacs: "1548863227-3af567fc3b27",             // tote bag imprimé
};
const CAT_PHOTO = {
  "reprographie": "reprographie", "cartes-de-visite": "cartes", "flyers-tracts": "flyers", "depliants-plaquettes": "depliants",
  "catalogue-brochures": "brochures", "affiche-poster": "affiches", "papeterie-bureautique": "papeterie", "etiquettes-autocollants": "etiquettes",
  "vinyle-adhesif": "vinyle", "roll-up-kakemono": "rollup", "signaletique-enseignes": "signaletique", "enseignes": "enseignes", "support-rigide": "rigide",
  "plv-expo": "plv", "objets-packaging": "packaging", "tampons": "tampons",
};
const catPhoto = (id, w) => (id === "tampons" ? "assets/tampons/5206.jpg?v=3" : PH(PHOTOS[CAT_PHOTO[id]] || PHOTOS.atelier, w));

const SHOP = {
  tel: "01 47 70 79 24", telHref: "tel:0147707924",
  urgent: "07 83 46 02 17", urgentHref: "tel:0783460217",
  wa: "https://api.whatsapp.com/send?phone=33783460217&text=Bonjour%20Mauri%20Presse",
  mail: "mauripresse24@gmail.com",
  /* Réception des formulaires (FormSubmit). Après activation, on peut remplacer l'adresse par la clé fournie. */
  formKey: "",
  /* Paiement en ligne : à remplir quand les comptes existent (sinon l'atelier envoie un lien de paiement).
     sumup = true quand la clé SumUp est enregistrée dans le script Google (gasUrl) : le client paie par carte
       sur la page sécurisée SumUp et l'argent arrive sur le compte SumUp. La clé secrète reste dans le script Google.
     paypal = identifiant PayPal.me ; stripe = lien de paiement Stripe (non utilisés). */
  pay: { sumup: true, paypal: "", stripe: "" },
  /* Clé Web3Forms (gratuite, à créer sur web3forms.com avec mauripresse24@gmail.com). Si elle est remplie, elle remplace FormSubmit. */
  web3key: "201a0977-4e64-461e-9be9-fd89c3eef3d6",
  /* Passer à true quand l'abonnement Web3Forms Pro est actif : les fichiers partent alors directement dans l'e-mail. */
  web3pro: false,
  /* Script Google (gratuit) : envoie les e-mails AVEC les fichiers joints depuis mauripresse24@gmail.com.
     Coller ici l'URL /exec du déploiement (voir google-script-mauripresse.gs). Prioritaire sur Web3Forms. */
  gasUrl: "https://script.google.com/macros/s/AKfycbxIX9t2u0kGqU1rrxBTsKHvnpr1Dx6Spqilmbwn7EO7NFR1A_XBL_DaJXpJWyXwEWIXxA/exec",
  gasToken: "mp-site-2026",
  address: "24 Rue de Chabrol, 75010 Paris",
  social: [
    { id: "instagram", name: "Instagram", handle: "@mauripresse", url: "https://www.instagram.com/mauripresse/" },
    { id: "tiktok", name: "TikTok", handle: "@mauripresse24", url: "https://www.tiktok.com/@mauripresse24" },
    { id: "facebook", name: "Facebook", handle: "Mauri Presse", url: "https://www.facebook.com/p/Mauri-Presse-100060693466237/" },
  ],
};

/* Produits configurables en ligne.
   Données recopiées telles quelles du site officiel mauripresse.com (relevé du 13/11/2026) :
   formats, options, quantités, délais et prix HT. Rien n'est estimé ici. */
const PRODUCTS = {
  /* Fiche produit officielle : /produit/cartes-de-visite-cartes-de-visite-classiques
     Prix fixés par quantité et par délai ; les options n'ont pas de supplément. */
  cartes: {
    name: "Cartes de visite classiques",
    cat: "Cartes de visite", catId: "cartes-de-visite",
    img: PH(PHOTOS.cartes),
    desc: "Support incontournable de votre communication professionnelle. Formats sur-mesure et finitions personnalisées haut de gamme.",
    qty: [100, 250, 500],
    defQty: 100, defDeliv: "j5",
    deliv: [
      { id: "day", label: "Livraison jour même", sub: "Paris & IDF · + frais", short: "Jour même", days: 0, paid: true, prices: [30, 50, 80] },
      { id: "j5", label: "Livraison 5 jours", sub: "Standard", short: "5 jours", days: 5, prices: [25, 40, 60] },
    ],
    groups: [
      { id: "format", label: "Format & dimensions", options: [
        { label: "8,50 × 5,50 cm", hint: "Standard" },
        { label: "9,00 × 5,00 cm", hint: "Standard" },
        { label: "8,50 × 5,00 cm", hint: "Standard" },
      ]},
      { id: "orientation", label: "Orientation", options: [
        { label: "Verticale" }, { label: "Horizontale" },
      ]},
      { id: "papier", label: "Papier", options: [
        { label: "Classic demimatt – Couché mat" },
        { label: "Classic gloss – Couché brillant" },
      ]},
      { id: "grammage", label: "Type de papier & grammage", options: [
        { label: "Classic Demimatt – Couché mat (170 g)" },
        { label: "Classic Gloss – Couché brillant (170 g)" },
        { label: "Papier couché épais (350 g)" },
        { label: "Papier recyclé extra-blanc (160 g)" },
      ]},
      { id: "finition", label: "Pelliculage & finition", options: [
        { label: "Sans pelliculage (standard)" },
        { label: "Pelliculage mat soft-touch", hint: "Toucher velours" },
        { label: "Pelliculage brillant", hint: "Couleurs éclatantes" },
        { label: "Vernis sélectif 3D / dorure or" },
      ]},
    ],
  },

  /* Calculateur officiel : /calculator
     Prix HT = base(quantité) × délai × options, + 3,50 € si contrôle par un graphiste. */
  classic: {
    name: "Cartes de Visite Classic",
    cat: "Cartes de visite", catId: "cartes-de-visite",
    img: PH(PHOTOS.hero),
    desc: "Support incontournable de votre communication professionnelle. Papier couché 350 g, formats standards et finitions personnalisées.",
    qty: [100, 250, 500, 1000, 2500, 5000, 10000],
    base: [19, 24, 28, 38, 65, 110, 195],
    defQty: 500, defDeliv: "standard",
    deliv: [
      { id: "eco", label: "Livraison éco", sub: "5 – 6 jours · meilleur prix", short: "Éco 5-6 jours", days: 6, mult: 1 },
      { id: "standard", label: "Livraison standard", sub: "3 – 4 jours", short: "3 – 4 jours", days: 4, mult: 1.1 },
      { id: "express", label: "Livraison express", sub: "24 / 48 h", short: "Express 24/48h", days: 2, mult: 1.25 },
      { id: "pickup", label: "Retrait atelier", sub: "Même jour · Paris 10e", short: "Jour même", days: 0, mult: 1.35 },
    ],
    groups: [
      { id: "format", label: "Format & dimensions", options: [
        { label: "8,5 × 5,5 cm", hint: "Standard CB" },
        { label: "9,0 × 5,0 cm", hint: "Allongé", mult: 1.05 },
        { label: "8,5 × 5,0 cm", hint: "Format italien" },
        { label: "5,5 × 5,5 cm", hint: "Format carré", mult: 1.1 },
      ]},
      { id: "orientation", label: "Orientation", options: [
        { label: "Horizontale" }, { label: "Verticale" },
      ]},
      { id: "impression", label: "Indications d'impression", options: [
        { label: "Impression sur le recto" },
        { label: "Recto/verso identiques", mult: 1.2 },
        { label: "Recto/verso différents", mult: 1.25 },
      ]},
      { id: "papier", label: "Type de papier & grammage", options: [
        { label: "Couché demi-mat 350 g", hint: "Aspect satiné haut de gamme, tenue en main rigide et soignée." },
        { label: "Couché brillant 350 g", hint: "Finition glacée renforçant la vivacité et le contraste des couleurs." },
        { label: "Kraft brun naturel 300 g", hint: "Papier recyclé non blanchi, style vintage & éco-responsable.", mult: 1.15 },
      ]},
      { id: "finition", label: "Finition & pelliculage", options: [
        { label: "Sans pelliculage" },
        { label: "Mat soft-touch", hint: "Toucher velours", mult: 1.2 },
        { label: "Pelliculage brillant", mult: 1.15 },
      ]},
      { id: "coins", label: "Découpe des coins", options: [
        { label: "Coins carrés standards" },
        { label: "Coins arrondis", hint: "Rayon 4 mm", mult: 1.12 },
      ]},
      { id: "controle", label: "Vérification de fichier", options: [
        { label: "Vérification standard automatisée", hint: "Contrôle basique des dimensions et du format (gratuit)." },
        { label: "Contrôle professionnel par un graphiste + BAT numérique", hint: "Vérification manuelle des polices, fonds perdus, colorimétrie CMJN.", add: 3.5 },
      ]},
    ],
  },
};

/* Catalogue complet (catégories et produits du site actuel).
   Un produit avec `p` ouvre le configurateur ; les autres partent en devis. */
const CATS = [
  { id: "reprographie", name: "Reprographie", blurb: "Copies, impressions et reliures minute.", items: ["Photocopie", "Impression", "Reliures", "Scan et numérisation", "Plastification"] },
  { id: "cartes-de-visite", name: "Cartes de visite", blurb: "Classiques, pelliculées, Deluxe ou PVC.", items: [{ n: "Cartes de visite classiques", p: "cartes" }, { n: "Cartes de Visite Classic", p: "classic" }, { n: "Cartes de visite pelliculées", p: "pelliculees" }, "Cartes de fidélité", { n: "Cartes de visite finitions Deluxe", p: "deluxe" }, { n: "Cartes de visite en PVC", p: "pvc", no24: true }, { n: "Cartes PVC à l'unité", p: "pvcunite" }, "Cartes de correspondance", "Cartes postales"] },
  { id: "flyers-tracts", name: "Flyers & tracts", blurb: "Du A6 au A3, pour vos événements et opérations commerciales.", items: [{ n: "Flyers & tracts", from: 28.44, f: "flyers" }, { n: "Flyer A6", f: "flyers", t: 0 }, { n: "Flyer 10×15 cm", f: "flyers", t: 1 }, { n: "Flyer DL 10×21 cm", f: "flyers", t: 2 }, { n: "Flyer A5", f: "flyers", t: 3 }, { n: "Flyer A4", f: "flyers", t: 4 }, { n: "Flyer A3", f: "flyers", t: 5 }] },
  { id: "depliants-plaquettes", name: "Dépliants & plaquettes", blurb: "1, 2 ou 3 plis pour vos présentations.", items: [{ n: "Dépliant A6 fermé", f: "depliants", t: 0 }, { n: "Dépliant 1 pli", f: "depliants", t: 1 }, { n: "Dépliant 2 plis roulés", f: "depliants", t: 3 }, { n: "Dépliant 2 plis accordéon", f: "depliants", t: 4 }] },
  { id: "catalogue-brochures", name: "Catalogues & brochures", blurb: "Agrafé, spirale, dos carré collé.", items: ["Brochure agrafée", "Spirale métallique", "Dos carré collé", "Couverture rigide"] },
  { id: "affiche-poster", name: "Affiches & posters", blurb: "À l'unité ou en série, jusqu'à l'Abribus.", items: [{ n: "Affiches à l'unité · 1 à 10", f: "affiches" }, { n: "Affiches petite série · 1 à 99", f: "affichespetite" }, { n: "Affiches grande série · dès 100", f: "affichesgrande" }, "Affiche Abribus", "Affiche dos bleu", "Affiche fluo", "Affiche autocollante", "Affiche backlight"] },
  { id: "papeterie-bureautique", name: "Papeterie & bureautique", blurb: "En-têtes, administratif, plaques gravées.", items: ["Bureautique", "Administratif", "Plaque gravure"] },
  { id: "etiquettes-autocollants", name: "Étiquettes & autocollants", blurb: "Rouleaux, holographiques, imperméables.", items: ["Étiquettes en rouleau standards", "Étiquettes en plastique", "Étiquettes en papier", "Étiquettes avec finitions spéciales", "Étiquettes holographiques", "Étiquettes Premium", "Étiquettes imperméables", "Étiquettes repositionnables"] },
  { id: "vinyle-adhesif", name: "Vinyle adhésif", blurb: "Vitrines, murs, sols et véhicules.", items: ["Adhésifs pour vitrines", "Adhésifs muraux", "Adhésifs pour voitures et motos", "Covering voiture", "Adhésif pour sols", "Lettrage adhésif", "Adhésif vinyle transparent", "Adhésifs dépoli", "Adhésifs microperforé", "Vitrophanie"] },
  { id: "roll-up-kakemono", name: "Roll-up & kakémono", blurb: "Imprimé en 24h, livré dans la journée.", items: [{ n: "Roll-up 85 × 200 cm · Classique", from: 95, f: "rollup", t: 0, x: 1 }, { n: "Roll-up 100 × 200 cm · Large", f: "rollup", t: 1, x: 1 }, { n: "Roll-up 120 × 200 cm · XL", f: "rollup", t: 2, x: 1 }, { n: "Roll-up 150 × 200 cm · XXL", f: "rollup", t: 3, x: 1 }, { n: "Roll-up 200 × 200 cm · Géant", f: "rollup", t: 4, x: 1 }] },
  { id: "enseignes", name: "Enseignes", blurb: "Planes, drapeau, en relief, sur rail ou lumineuses.", items: [{ n: "Enseigne plane", h: "enseigne.html?t=plane" }, { n: "Enseigne drapeau", h: "enseigne.html?t=drapeau" }, { n: "Enseigne tôle tablette", h: "enseigne.html?t=tablette" }, { n: "Enseigne en relief", h: "enseigne.html?t=relief" }, { n: "Enseigne sur rail", h: "enseigne.html?t=rail" }, { n: "Enseigne sur socle", h: "enseigne.html?t=socle" }, { n: "Enseigne lumineuse", h: "enseigne.html?t=lumineuse" }] },
  { id: "signaletique-enseignes", name: "Bâches & signalétique", blurb: "Bâches, banderoles et plaques pro.", items: ["Bâches & banderoles PVC", "Plaques professionnelles laiton / alu"] },
  { id: "support-rigide", name: "Supports rigides", blurb: "Panneaux rigides sur mesure.", items: ["Panneaux & supports rigides"] },
  { id: "tampons", name: "Tampons", blurb: "Tampons encreurs personnalisés, fabriqués à l'atelier.", items: [{ n: "Tampon Trodat Printy", from: 22.9, f: "tampons", t: 3 }, { n: "Tampon Trodat Professional", from: 75.9, f: "tampons", t: 14 }, { n: "Tampon rond", from: 36.9, f: "tampons", t: 13 }, { n: "Tampon carré", from: 22.9, f: "tampons", t: 9 }] },
  { id: "plv-expo", name: "PLV & expo", blurb: "Stands, présentoirs et PLV.", items: ["PLV, stands & expo"] },
  { id: "objets-packaging", name: "Sacs, objets pub & packaging", blurb: "Textile, goodies et boîtes personnalisées.", items: [{ n: "Sac kraft personnalisé restaurant · 26 × 17 × 29 cm", from: 76.49, h: "sac.html" }, { n: "Papier alimentaire personnalisé", h: "perso.html?p=papier" }, { n: "Serviettes personnalisées", h: "perso.html?p=serviette" }, "Sacs personnalisés", "Objets publicitaires", "Packaging & boîtes", "Textile personnalisé"] },
];

/* ---------- Utilitaires partagés ---------- */
const eur = (n) => n.toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " €";
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const itemName = (it) => (typeof it === "string" ? it : it.n);
/* Un article est « configurable » s'il a un calculateur (p) ; sinon il part en devis.
   `from` = prix « dès » affiché sur le site officiel pour un article sans calculateur. */
const isConf = (it) => typeof it === "object" && !!it.p;
const itemHref = (it) => (typeof it === "object" && it.h ? it.h : isConf(it) ? "produit.html?p=" + it.p : typeof it === "object" && it.f ? "format.html?p=" + it.f + (it.t != null ? "&t=" + it.t : "") + (it.v ? "&n=" + encodeURIComponent(it.n) : "") : "contact.html?produit=" + encodeURIComponent(itemName(it)));
const delivOf = (key, id) => { const p = PRODUCTS[key]; return p.deliv.find((x) => x.id === id) || p.deliv.find((x) => x.id === p.defDeliv) || p.deliv[0]; };

/* Prix HT d'une configuration, selon les règles du site officiel :
   - grille fixe (prices) : prix(quantité, délai), options sans supplément ;
   - calculateur (base)   : base(quantité) × délai × options + suppléments. */
function computePrice(key, qtyIndex, choices, deliveryId) {
  const p = PRODUCTS[key], d = delivOf(key, deliveryId);
  let price = p.px ? p.px(qtyIndex, choices, d) : d.prices ? d.prices[qtyIndex] : p.base[qtyIndex] * d.mult, add = 0;
  p.groups.forEach((g, i) => {
    const o = g.options[choices?.[i] ?? 0] || g.options[0];
    if (o.mult && !p.px) price *= o.mult;
    if (o.add) add += o.add;
  });
  return Math.round((price + add) * 100) / 100;
}
const fromPrice = (key) => Math.min(...PRODUCTS[key].deliv.map((d) => computePrice(key, 0, null, d.id)));
const itemFrom = (it) => (isConf(it) ? fromPrice(it.p) : (typeof it === "object" && it.from) || null);

/* Pictogrammes des familles (tracés SVG, viewBox 24) */
const CAT_ICONS = {
  "reprographie": '<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h2"/>',
  "cartes-de-visite": '<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M7 11h5M7 14h3"/><circle cx="16.5" cy="11.5" r="1.5"/>',
  "flyers-tracts": '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',
  "depliants-plaquettes": '<path d="M3 6l6-2v15l-6 2zM9 4l6 2v15l-6-2M15 6l6-2v15l-6 2"/>',
  "catalogue-brochures": '<path d="M12 6c-2-1.5-5-2-8-1.5v13c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5v-13c-3-.5-6 0-8 1.5zM12 6v13"/>',
  "affiche-poster": '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M5 16l4-4 3 3 2-2 5 5"/><circle cx="14.5" cy="8" r="1.5"/>',
  "papeterie-bureautique": '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
  "etiquettes-autocollants": '<path d="M3 12V4a1 1 0 0 1 1-1h8l9 9-9 9z"/><circle cx="8" cy="8" r="1.5"/>',
  "vinyle-adhesif": '<path d="M4 4h16v10l-6 6H4z"/><path d="M20 14h-4a2 2 0 0 0-2 2v4"/>',
  "roll-up-kakemono": '<rect x="7" y="3" width="10" height="15" rx="1"/><path d="M12 18v3M8 21h8"/>',
  "signaletique-enseignes": '<path d="M12 3v18M5 6h11l3 2.5-3 2.5H5zM8 21h8"/>',
  "enseignes": '<rect x="3" y="6" width="18" height="9" rx="2"/><path d="M7 15v4M17 15v4M8 12.5V9l4 3.5V9M15 9h2M15 10.7h2M15 12.5h2"/>',
  "support-rigide": '<path d="M12 3l9 5-9 5-9-5zM3 12l9 5 9-5M3 16l9 5 9-5"/>',
  "tampons": '<path d="M9 3h6v6a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2z"/><path d="M5 14h14v4H5zM7 21h10"/>',
  "plv-expo": '<path d="M4 9l1.5-5h13L20 9M4 9v11h16V9M4 9h16M9 20v-6h6v6"/>',
  "objets-packaging": '<path d="M5 8h14l-1 13H6zM9 8V6a3 3 0 0 1 6 0v2"/>',
};
const catIcon = (id) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${CAT_ICONS[id] || ""}</svg>`;

/* Pictogrammes partagés par le panier (tiroir et page) */
const BAG_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 8h14l-1 12H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>';
const TRASH_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></svg>';
/* Icône d'une ligne de panier : le pictogramme de sa famille, retrouvé via le nom du produit */
const lineIcon = (name) => { const p = Object.values(PRODUCTS).find((p) => p.name === name); return p ? catIcon(p.catId) : BAG_ICON; };

/* ---------- Produits express (24h) : les cartes configurables et le roll-up ---------- */
const isExpress = (it) => (isConf(it) && !it.no24) || (typeof it === "object" && !!it.x); /* no24 : pas de badge « 24h » */

/* ---------- Visuels de roll-up (exemples dessinés, pas des photos) ---------- */
const ROLLUPS = [
  { cls: "ru--tech", tag: "Salon 2026", title: "Tech Days", sub: "Innovation · Stand B12", url: "tech-days.fr" },
  { cls: "ru--resto", tag: "Nouvelle carte", title: "La Table de Clara", sub: "Cuisine maison · Paris 10e", url: "latabledeclara.fr" },
  { cls: "ru--immo", tag: "Agence immobilière", title: "Maison Lumière", sub: "Achat · Vente · Location", url: "maison-lumiere.fr" },
  { cls: "ru--beaute", tag: "Institut", title: "Atelier Rose", sub: "Soins visage & bien-être", url: "atelier-rose.fr" },
  { cls: "ru--mp", tag: "Votre logo ici", title: "Votre roll-up", sub: "Imprimé en 24h", url: "mauripresse.com" },
];
const rollupHTML = (i) => {
  const r = ROLLUPS[i % ROLLUPS.length];
  return `<div class="ru ${r.cls}" aria-hidden="true"><div class="ru__rail"></div><div class="ru__banner">
      <span class="ru__tag">${r.tag}</span><b class="ru__title">${r.title}</b><span class="ru__sub">${r.sub}</span>
      <span class="ru__art"><i></i><i></i><i></i></span><span class="ru__url">${r.url}</span>
    </div><div class="ru__base"></div></div>`;
};

/* Envoi des formulaires par e-mail à l'atelier (service FormSubmit, sans serveur).
   Le tout premier envoi déclenche un e-mail d'activation à SHOP.mail : il faut cliquer dessus une fois. */
/* Envoi par le script Google, fichiers inclus (base64) */
const fileB64 = (f) => new Promise((ok, ko) => { const r = new FileReader(); r.onload = () => ok(String(r.result).split(",")[1]); r.onerror = ko; r.readAsDataURL(f); });
async function sendGas(subject, data, file, extra, commande) {
  const files = file && file.size <= 10 * 1024 * 1024 ? [{ name: file.name, type: file.type, data: await fileB64(file) }] : [];
  (extra || []).forEach((x) => x && files.push(x));
  const fields = Object.assign({}, data); if (file && !files.length) fields.fichier = file.name + " (trop lourd : à envoyer séparément)";
  const ctrl = new AbortController(), t = setTimeout(() => ctrl.abort(), 25000);
  try {
    const r = await fetch(SHOP.gasUrl, { method: "POST", body: JSON.stringify({ token: SHOP.gasToken, subject, fields, files, commande }), signal: ctrl.signal });
    const j = await r.json().catch(() => ({}));
    if (!j.success) throw new Error(j.message || "Envoi impossible");
    return j;
  } finally { clearTimeout(t); }
}
const fileAuto = (file) => !!(file && ((SHOP.gasUrl && file.size <= 10 * 1024 * 1024) || (SHOP.web3key && SHOP.web3pro)));
async function sendMail(subject, data, file, extra, commande) {
  if (SHOP.gasUrl) { try { return await sendGas(subject, data, file, extra, commande); } catch (e) { /* secours : Web3Forms ci-dessous */ } }
  /* Le texte part par un service d'e-mail (Web3Forms si une clé est configurée, sinon FormSubmit).
     Les fichiers ne passent pas par ces services gratuits (non pris en charge ou instables) :
     le nom du fichier est indiqué, et le client l'envoie ensuite par WhatsApp ou e-mail (voir fileShareHTML). */
  const fields = Object.assign({}, data);
  const attach = !!(file && SHOP.web3key && SHOP.web3pro);
  if (file && !attach) fields.fichier = file.name + " (envoyé séparément par le client)";
  const web3 = !!SHOP.web3key;
  const fd = new FormData();
  if (web3) { fd.append("access_key", SHOP.web3key); fd.append("subject", subject); fd.append("from_name", "Site Mauri Presse"); if (data.email) fd.append("replyto", data.email); }
  else { fd.append("_subject", subject); fd.append("_template", "table"); fd.append("_captcha", "false"); if (data.email) fd.append("_replyto", data.email); }
  Object.entries(fields).forEach(([k, v]) => { if (v !== "" && v != null) fd.append(k, v); });
  if (attach) fd.append("attachment", file);
  const url = web3 ? "https://api.web3forms.com/submit" : "https://formsubmit.co/ajax/" + (SHOP.formKey || SHOP.mail);
  let last;
  for (let attempt = 0; attempt < 2; attempt++) { /* 2 essais, 8 s maximum chacun (un envoi normal prend moins d’1 s) */
    const ctrl = new AbortController(), t = setTimeout(() => ctrl.abort(), 8000);
    try {
      const r = await fetch(url, { method: "POST", body: fd, headers: { Accept: "application/json" }, signal: ctrl.signal });
      const j = await r.json().catch(() => ({}));
      if (r.ok && String(j.success) !== "false") return j;
      last = new Error(j.message || "Envoi impossible");
    } catch (e) { last = e; } finally { clearTimeout(t); }
  }
  throw last;
}
/* Envoi d'un fichier (capture, devis, maquette) : partage natif sur téléphone, sinon WhatsApp / e-mail */
function fileShareHTML(file, ref, force) {
  if (!file || (!force && fileAuto(file))) return "";
  const txt = `Bonjour Mauri Presse, voici le fichier de ma demande ${ref}.`;
  return `<div class="fshare"><b>📎 Dernière étape : envoyez-nous votre fichier « ${esc(file.name)} »</b>
    <p>Les pièces jointes ne passent pas par le formulaire : envoyez-la en un clic, avec la référence ${esc(ref)}.</p>
    <div class="fshare__btns">
      <button type="button" class="btn btn--cyan btn--sm" data-share>Envoyer le fichier</button>
      <a class="btn btn--ghost btn--sm" href="${SHOP.wa.split("&text=")[0]}&text=${encodeURIComponent(txt)}" target="_blank" rel="noopener">Par WhatsApp</a>
      <a class="btn btn--ghost btn--sm" href="mailto:${SHOP.mail}?subject=${encodeURIComponent("Fichier – " + ref)}&body=${encodeURIComponent(txt + "\n\n(Pensez à joindre le fichier.)")}">Par e-mail</a>
    </div></div>`;
}
function bindFileShare(root, file, ref) {
  const b = root && root.querySelector("[data-share]"); if (!b || !file) return;
  const can = navigator.canShare && navigator.canShare({ files: [file] });
  if (!can) { b.remove(); return; }
  b.addEventListener("click", () => navigator.share({ files: [file], title: "Mauri Presse – " + ref, text: `Fichier de ma demande ${ref}` }).catch(() => {}));
}
const formData = (form) => Object.fromEntries([...new FormData(form)].filter(([, v]) => typeof v === "string"));
const mailError = (el, subject, data) => {
  const body = data ? Object.entries(data).map(([k, v]) => `${k} : ${v}`).join("\n").slice(0, 1800) : "";
  const href = `mailto:${SHOP.mail}?subject=${encodeURIComponent(subject || "Demande")}&body=${encodeURIComponent(body)}`;
  el.innerHTML = `L'envoi automatique n'a pas abouti. <a class="btn btn--cyan btn--sm" href="${href}">Envoyer par e-mail (message déjà rédigé)</a> ou appelez le ${SHOP.tel}.`;
  el.classList.add("is-on", "is-err");
};

/* Espace client : comptes enregistrés dans ce navigateur (mot de passe chiffré en SHA-256). */
const Account = {
  users() { try { return JSON.parse(localStorage.getItem("mp_users") || "{}"); } catch { return {}; } },
  save(u) { localStorage.setItem("mp_users", JSON.stringify(u)); },
  async hash(pw) {
    const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode("mauripresse:" + pw));
    return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join("");
  },
  current() { const e = localStorage.getItem("mp_session"); return e ? Object.assign({ email: e }, this.users()[e] || null) : null; },
  async signup(d) {
    const u = this.users(), email = d.email.trim().toLowerCase();
    if (u[email]) throw new Error("Un compte existe déjà avec cet e-mail : connectez-vous.");
    u[email] = { nom: d.nom, societe: d.societe || "", tel: d.tel || "", hash: await this.hash(d.password), orders: [], since: Date.now() };
    this.save(u); localStorage.setItem("mp_session", email);
  },
  async login(email, pw) {
    email = email.trim().toLowerCase();
    const u = this.users()[email];
    if (!u || u.hash !== await this.hash(pw)) throw new Error("E-mail ou mot de passe incorrect.");
    localStorage.setItem("mp_session", email);
  },
  logout() { localStorage.removeItem("mp_session"); },
  /* Coordonnées du client mémorisées après une commande : pré-remplies la fois suivante (compte ou simple navigateur) */
  PROFILE: ["type", "nom", "email", "tel", "societe", "siret", "adresse", "cp", "ville"],
  remember(d) {
    const p = {}; this.PROFILE.forEach((k) => { if (d[k]) p[k] = d[k]; });
    try { localStorage.setItem("mp_client", JSON.stringify(p)); } catch (e) {}
    const e = localStorage.getItem("mp_session"), u = this.users();
    if (e && u[e]) { Object.assign(u[e], p); delete u[e].email; this.save(u); }
  },
  profile() {
    let p = {}; try { p = JSON.parse(localStorage.getItem("mp_client")) || {}; } catch (e) {}
    const me = this.current(); return me ? Object.assign(p, Object.fromEntries(Object.entries(me).filter(([k, v]) => this.PROFILE.includes(k) && v))) : p;
  },
  addOrder(o) {
    const e = localStorage.getItem("mp_session"), u = this.users();
    if (!e || !u[e]) return;
    u[e].orders = [Object.assign({ date: Date.now() }, o), ...(u[e].orders || [])].slice(0, 50);
    this.save(u);
  },
};

/* ---------- Produits « au format » : roll-up, flyers, dépliants ----------
   Le client choisit une taille (dessinée à l'échelle) et ses options.
   Un prix n'est affiché que s'il est connu ; sinon la demande part en devis. */
const RU_SIZES = [
  /* Prix HT à la pièce selon le nombre de roll-up dans le panier : 1 · 2 à 4 · 5 à 9 · 10 et plus */
  { w: 85, h: 200, name: "Classique", use: "Le plus commandé", tiers: [95, 90.25, 85.5, 80.75], star: true },
  { w: 100, h: 200, name: "Large", use: "Salon, accueil", tiers: [129, 122, 116, 109] },
  { w: 120, h: 200, name: "XL", use: "Fond de stand", tiers: [159, 151, 143, 135] },
  { w: 150, h: 200, name: "XXL", use: "Mur d'image", tiers: [229, 217, 206, 194] },
  { w: 200, h: 200, name: "Géant", use: "Scène, grand stand", tiers: [299, 284, 269, 254] },
].map((s) => Object.assign(s, { price: s.tiers[0] }));
/* Rang de remise roll-up selon la quantité totale */
const ruTier = (n) => (n >= 10 ? 3 : n >= 5 ? 2 : n >= 2 ? 1 : 0);
const RU_LOT = ["", "−5 %", "−10 %", "−15 %"];
const FORMATS = {
  rollup: {
    name: "Roll-up", catId: "roll-up-kakemono", cat: "Roll-up & kakémono", kind: "rollup",
    desc: "Roll-up classique : structure aluminium rétractable, bâche PVC 500 g imprimée et montée, housse de transport incluse. Jour même possible à l'atelier, ou moins cher en choisissant une date plus lointaine.",
    sizes: RU_SIZES.map((s) => ({ label: `${s.w} × ${s.h} cm`, w: s.w, h: s.h, name: s.name, hint: s.use, price: s.price, tiers: s.tiers, star: s.star })),
    defSize: 0,
    groups: [
      { id: "structure", label: "Structure", options: [{ label: "Impression et structure", hint: "Structure aluminium, housse incluse" }] },
      { id: "bache", label: "Bâche", options: [{ label: "PVC Extreme Classic 500 g", hint: "Robuste, couleurs éclatantes" }] },
    ],
    qty: [1, 2, 3, 4, 5, 10], unit: "roll-up",
    deliv: [
      { id: "pickup", label: "Retrait à l'atelier", sub: "Prêt en 24h · gratuit" },
      { id: "day", label: "Livraison jour même", sub: "Paris 20 € · hors Paris (Île-de-France) 50 € TTC", paid: true },
    ],
  },
  flyers: {
    name: "Flyers & tracts", catId: "flyers-tracts", cat: "Flyers & tracts", kind: "sheet", from: 36.27,
    desc: "Pour vos ouvertures, événements et opérations commerciales. Papier brillant ou mat, recto ou recto/verso, du A6 au A3.",
    sizes: [
      { label: "A6", w: 10.5, h: 14.8, hint: "10,5 × 14,8 cm" },
      { label: "10 × 15 cm", w: 10, h: 15, hint: "Format carte postale" },
      { label: "DL", w: 10, h: 21, hint: "10 × 21 cm · format enveloppe" },
      { label: "A5", w: 14.8, h: 21, hint: "14,8 × 21 cm · le plus commandé", star: true },
      { label: "A4", w: 21, h: 29.7, hint: "21 × 29,7 cm" },
      { label: "A3", w: 29.7, h: 42, hint: "29,7 × 42 cm · affichette" },
    ],
    defSize: 3,
    groups: [
      { id: "papier", label: "Papier", options: [{ label: "Couché brillant 135 g", hint: "Le classique des flyers" }, { label: "Couché mat 170 g", hint: "Plus épais, aspect soigné" }, { label: "Couché 250 g", hint: "Épais, tient bien en main" }, { label: "Couché 350 g rigide", hint: "Effet carton" }] },
      { id: "impression", label: "Impression", options: [{ label: "Recto" }, { label: "Recto/verso" }] },
    ],
    qty: [100, 250, 500, 1000, 2500, 5000], unit: "ex.",
    deliv: [
      { id: "pickup", label: "Retrait à l'atelier", sub: "Jour même possible · gratuit" },
      { id: "day", label: "Livraison jour même", sub: "Paris 20 € · hors Paris (Île-de-France) 50 € TTC", paid: true },
    ],
  },
  depliants: {
    name: "Dépliants & plaquettes", catId: "depliants-plaquettes", cat: "Dépliants & plaquettes", kind: "fold",
    desc: "1 ou 2 plis, roulé ou accordéon : présentez votre activité, vos tarifs ou votre menu. Pliage fait à l'atelier.",
    sizes: [
      { label: "A6 fermé", w: 21, h: 14.8, fw: 10.5, folds: 1, pli: "1 pli", hint: "A5 ouvert · 4 pages" },
      { label: "A5 fermé", w: 29.7, h: 21, fw: 14.8, folds: 1, pli: "1 pli", hint: "A4 ouvert · 4 pages" },
      { label: "A4 fermé", w: 42, h: 29.7, fw: 21, folds: 1, pli: "1 pli", hint: "A3 ouvert · 4 pages" },
      { label: "DL roulé", w: 29.7, h: 21, fw: 10, folds: 2, pli: "2 plis roulés", hint: "A4 ouvert · 6 volets · le plus commandé", star: true },
      { label: "DL accordéon", w: 29.7, h: 21, fw: 10, folds: 2, pli: "2 plis accordéon", zig: true, hint: "A4 ouvert · 6 volets en Z" },
      { label: "Carré 15 cm", w: 30, h: 15, fw: 15, folds: 1, pli: "1 pli", hint: "30 × 15 cm ouvert" },
    ],
    defSize: 3,
    groups: [
      { id: "papier", label: "Papier", options: [{ label: "Couché brillant 135 g" }, { label: "Couché mat 170 g", hint: "Le plus choisi" }, { label: "Couché mat 250 g", hint: "Plus rigide, rainage inclus" }] },
    ],
    qty: [100, 250, 500, 1000, 2500], unit: "ex.",
    deliv: [
      { id: "pickup", label: "Retrait à l'atelier", sub: "Sous 24 – 48 h · gratuit" },
      { id: "day", label: "Livraison jour même", sub: "Paris 20 € · hors Paris (Île-de-France) 50 € TTC", paid: true },
    ],
  },
};
/* Roll-up dessiné à l'échelle (taille réelle en cm → --w / --h) */
const rollupSized = (i, s) => `<div class="rusz" style="--w:${s.w};--h:${s.h}">${rollupHTML(i)}</div>`;
/* Silhouette humaine de 1,70 m, pour comparer les tailles */
const PERSON_SVG = '<svg class="person" viewBox="0 0 40 170" aria-hidden="true"><circle cx="20" cy="12" r="10"/><path d="M8 28h24l3 60h-7l-1 80h-9l-1-55-1 55h-9l-1-80H5z"/></svg>';

/* ---------- Avis clients (avis Google réels de Mauri Presse, relevés le 16/11/2026) ---------- */
/* Avis Google : valeurs de secours ; assets/avis.json (mis à jour automatiquement) les remplace au chargement.
   Seuls les meilleurs avis (5 étoiles, avec un vrai texte) sont affichés. */
let REVIEWS = {
 "rating": "4,9",
 "count": 80,
 "url": "https://www.google.com/maps/place/Mauri+Presse/@48.8768922,2.353372,17z",
 "list": [
  {
   "name": "Ismael B.",
   "when": "novembre 2026",
   "text": "J'ai imprimé deux roll-up en urgence avec Mauri Presse : l'accueil est chaleureux, le service est rapide, la qualité est excellente. Je recommande.",
   "tag": "roll-up-kakemono"
  },
  {
   "name": "Sarah O.",
   "when": "octobre 2026",
   "text": "Vraiment génial : les impressions sont de très belle qualité et l'équipe est très pro et très agréable !"
  },
  {
   "name": "Alicia T.",
   "when": "septembre 2026",
   "text": "Service et qualité au rendez-vous ! Merci encore, les stickers ont fait sensation ! Je recommande à 100%",
   "tag": "etiquettes-autocollants"
  },
  {
   "name": "Wissem A.",
   "when": "juin 2026",
   "text": "Franchement excellent, rien à redire : le service est rapide, les personnes sont bienveillantes. Je recommande à 200 % ! La qualité est vraiment super pour un très bon prix."
  },
  {
   "name": "Louise R.",
   "when": "juin 2026",
   "text": "Le rendu de mes menus de mariage est super ! Je suis très contente du résultat et l'accompagnement de l'équipe était très à l'écoute et aidant.",
   "tag": "flyers-tracts"
  },
  {
   "name": "Skaytira",
   "when": "septembre 2026",
   "text": "Génial ! Vous pouvez imprimer vos affiches pour moins de 15 € ici, les gars sont super sympas !",
   "tag": "affiche-poster"
  }
 ]
};
fetch("assets/avis.json", { cache: "no-cache" }).then((r) => (r.ok ? r.json() : null)).then((d) => {
  if (!d || !d.list || !d.list.length) return;
  REVIEWS = Object.assign({}, REVIEWS, d, { url: REVIEWS.url });
  document.querySelectorAll(".revs").forEach((el) => { el.outerHTML = reviewsHTML(el.dataset.cat || undefined); });
}).catch(() => {});
function reviewsHTML(catId) {
  const l = [...REVIEWS.list].filter((r) => !r.stars || r.stars >= 5).sort((a, b) => (b.tag === catId) - (a.tag === catId)).slice(0, 6);
  const stars = '<span class="stars" aria-label="5 étoiles sur 5">★★★★★</span>';
  return `<section class="revs" data-cat="${catId || ""}" aria-labelledby="revs-t">
    <div class="revs__head">
      <div><span class="eyebrow eyebrow--cyan">Avis clients</span><h2 id="revs-t">Ils ont imprimé chez nous.</h2></div>
      <a class="revs__score" href="${REVIEWS.url}" target="_blank" rel="noopener"><b>${REVIEWS.rating}</b><span>${stars}<small>${REVIEWS.count} avis Google</small></span></a>
    </div>
    <div class="revs__list">${l.map((r) => `<figure class="rev">${stars}<blockquote>« ${esc(r.text)} »</blockquote><figcaption><b>${esc(r.name)}</b><span>Avis Google · ${esc(r.when)}</span></figcaption></figure>`).join("")}</div>
    <div class="revs__foot"><a class="btn btn--ghost btn--sm" href="${REVIEWS.url}" target="_blank" rel="noopener">Voir les ${REVIEWS.count} avis sur Google <span class="arrow">→</span></a><a class="btn btn--ghost btn--sm" href="${REVIEWS.url}" target="_blank" rel="noopener">Laisser un avis</a></div>
  </section>`;
}

/* ---------- Alignement à l'échelle (roll-up, flyers) ----------
   Chaque élément a sa taille réelle en cm (--w, --h) ; l'échelle --k s'adapte à la largeur disponible. */
function lineupHTML(items, sel = -1, extra = "") {
  const sum = items.reduce((a, b) => a + b.w, 0);
  return `<div class="lineup${sel >= 0 ? " has-sel" : ""}" style="--sum:${sum};--gaps:${items.length - 1}${extra}">${items.map((it, i) => {
    const tag = it.static ? "span" : "button";
    return `<${tag}${it.static ? ' aria-hidden="true"' : ` type="button" data-i="${i}" aria-label="${esc(it.label + " " + (it.sub || ""))}"`} class="lineup__it${i === sel ? " is-on" : ""}${it.cls ? " " + it.cls : ""}">
      <span class="lineup__lbl"><b>${it.label}</b>${it.sub ? `<small>${it.sub}</small>` : ""}</span>
      <span class="lineup__shape" style="--w:${it.w};--h:${it.h}">${it.inner}</span></${tag}>`;
  }).join("")}</div>`;
}
const rollupLineup = (sel = -1) => lineupHTML([
  ...RU_SIZES.map((s, i) => ({ w: s.w, h: s.h, label: `${s.w} × ${s.h}`, sub: s.name + (s.price ? " · " + eur(s.price) : ""), inner: rollupHTML(i), cls: "is-ru" })),
  { w: 42, h: 170, label: "1,70 m", sub: "repère", inner: PERSON_SVG, cls: "is-person", static: true },
], sel);
const sheetArt = '<span class="sheet"><i></i><i></i><i></i><i></i></span>';
const flyerLineup = (sel = -1) => lineupHTML(FORMATS.flyers.sizes.map((s) => ({ w: s.w, h: s.h, label: s.label, sub: s.hint.split(" · ")[0], inner: sheetArt, cls: "is-sheet" })), sel);

/* ---------- Modèles dessinés pour toutes les autres familles (sur devis) ---------- */
(() => {
  const D3 = (sub = "Sous 24 – 72 h") => [
    { id: "pickup", label: "Retrait à l'atelier", sub: sub + " · gratuit" },
    { id: "day", label: "Livraison jour même", sub: "Paris 20 € · hors Paris (Île-de-France) 50 € TTC", paid: true },
  ];
  const opt = (...l) => l.map((x) => (typeof x === "string" ? { label: x } : x));
  const mk = (key, o) => { FORMATS[key] = Object.assign({ kind: "sheet", defSize: 0, deliv: D3(), unit: "ex." }, o); };
  mk("affiches", { name: "Affiches & posters", catId: "affiche-poster", cat: "Affiches & posters", art: "poster", person: true,
    desc: "Affiches à l'unité ou en série, du A3 au format Abribus. Couleurs éclatantes, papier photo, dos bleu ou backlight.",
    sizes: [{ label: "A3", w: 29.7, h: 42, hint: "29,7 × 42 cm" }, { label: "A2", w: 42, h: 59.4, hint: "42 × 59,4 cm" }, { label: "A1", w: 59.4, h: 84.1, hint: "59,4 × 84,1 cm · le plus commandé", star: true }, { label: "A0", w: 84.1, h: 118.9, hint: "84,1 × 118,9 cm" }, { label: "Abribus", w: 120, h: 176, hint: "120 × 176 cm" }],
    defSize: 2, qty: [1, 5, 10, 25, 50, 100],
    groups: [{ id: "papier", label: "Papier", options: opt({ label: "Couché satiné 200 g", hint: "Le standard" }, { label: "Papier photo brillant 260 g" }, { label: "Dos bleu 115 g", hint: "Affichage extérieur" }, { label: "Backlight", hint: "Caisson lumineux" }) }] });
  mk("etiquettes", { name: "Étiquettes & autocollants", catId: "etiquettes-autocollants", cat: "Étiquettes & autocollants", art: "sticker",
    desc: "Stickers et étiquettes ronds, carrés ou rectangulaires : papier, vinyle, holographique ou imperméable, en planche ou en rouleau.",
    sizes: [{ label: "Rond 3 cm", w: 3, h: 3, round: true, hint: "Ø 3 cm" }, { label: "Rond 5 cm", w: 5, h: 5, round: true, hint: "Ø 5 cm · le plus commandé", star: true }, { label: "Carré 5 cm", w: 5, h: 5, hint: "5 × 5 cm" }, { label: "7 × 4 cm", w: 7, h: 4, hint: "Rectangle" }, { label: "10 × 5 cm", w: 10, h: 5, hint: "Rectangle" }, { label: "10 × 15 cm", w: 10, h: 15, hint: "Grand format" }],
    defSize: 1, qty: [50, 100, 250, 500, 1000, 5000],
    groups: [{ id: "matiere", label: "Matière", options: opt({ label: "Papier adhésif mat" }, { label: "Vinyle blanc brillant", hint: "Résiste à l'eau" }, { label: "Holographique" }, { label: "Transparent" }) }, { id: "livraison", label: "Conditionnement", options: opt("Planches", "Rouleau", "À l'unité (découpe)") }] });
  mk("vinyle", { name: "Vinyle adhésif", catId: "vinyle-adhesif", cat: "Vinyle adhésif", art: "window", person: true,
    desc: "Lettrage, vitrophanie, adhésif dépoli ou microperforé : habillez vitrines, murs, sols et véhicules. Pose possible à Paris.",
    sizes: [{ label: "Lettrage", w: 80, h: 25, hint: "80 × 25 cm" }, { label: "Porte vitrée", w: 90, h: 200, hint: "90 × 200 cm" }, { label: "Vitrine", w: 150, h: 120, hint: "150 × 120 cm · le plus commandé", star: true }, { label: "Grande vitrine", w: 250, h: 200, hint: "250 × 200 cm" }],
    defSize: 2, qty: [1, 2, 3, 5, 10], unit: "pièce(s)",
    groups: [{ id: "type", label: "Type d'adhésif", options: opt({ label: "Vinyle couleur", hint: "Lettrage, logo" }, { label: "Vitrophanie", hint: "Lisible des deux côtés" }, { label: "Dépoli", hint: "Effet verre sablé" }, { label: "Microperforé", hint: "On voit à travers" }) }, { id: "pose", label: "Pose", options: opt({ label: "Sans pose" }, { label: "Pose par l'atelier", hint: "Paris & IDF" }) }] });
  mk("signaletique", { name: "Bâches & enseignes", catId: "signaletique-enseignes", cat: "Bâches & signalétique", art: "banner", person: true,
    desc: "Bâches PVC avec œillets, banderoles et enseignes pour façades, chantiers et événements. Résistantes à l'extérieur.",
    sizes: [{ label: "100 × 50", w: 100, h: 50, hint: "Petite bâche" }, { label: "200 × 100", w: 200, h: 100, hint: "le plus commandé", star: true }, { label: "300 × 100", w: 300, h: 100, hint: "Façade" }, { label: "400 × 80", w: 400, h: 80, hint: "Banderole" }],
    defSize: 1, qty: [1, 2, 3, 5, 10], unit: "pièce(s)",
    groups: [{ id: "matiere", label: "Matière", options: opt({ label: "Bâche PVC 510 g", hint: "Extérieur, œillets" }, { label: "Bâche microperforée", hint: "Laisse passer le vent" }, { label: "Enseigne Dibond", hint: "Panneau aluminium" }) }, { id: "finition", label: "Finition", options: opt("Œillets tous les 50 cm", "Ourlets + œillets", "Fourreaux") }] });
  mk("rigide", { name: "Panneaux rigides", catId: "support-rigide", cat: "Supports rigides", art: "rigid",
    desc: "Panneaux Forex, Dibond ou carton plume, découpés sur mesure : signalétique, panneaux d'exposition, photos d'art.",
    sizes: [{ label: "A3", w: 29.7, h: 42, hint: "29,7 × 42 cm" }, { label: "50 × 70", w: 50, h: 70, hint: "cm · le plus commandé", star: true }, { label: "60 × 80", w: 60, h: 80, hint: "cm" }, { label: "80 × 120", w: 80, h: 120, hint: "cm" }, { label: "100 × 150", w: 100, h: 150, hint: "cm" }],
    defSize: 1, qty: [1, 2, 5, 10, 25], unit: "panneau(x)",
    groups: [{ id: "matiere", label: "Matière", options: opt({ label: "Forex PVC 3 mm", hint: "Léger, intérieur" }, { label: "Dibond aluminium 3 mm", hint: "Extérieur, premium" }, { label: "Carton plume 5 mm", hint: "Exposition" }) }] });
  mk("plv", { name: "PLV & expo", catId: "plv-expo", cat: "PLV & expo", art: "plv", person: true,
    desc: "Présentoirs, totems, stop-trottoirs et comptoirs pour vos points de vente, salons et événements.",
    sizes: [{ label: "Chevalet", w: 30, h: 40, hint: "Comptoir · 30 × 40 cm" }, { label: "Stop-trottoir", w: 60, h: 100, hint: "60 × 100 cm · le plus commandé", star: true }, { label: "Totem", w: 60, h: 180, hint: "60 × 180 cm" }, { label: "Comptoir", w: 100, h: 90, hint: "Stand · 100 × 90 cm" }],
    defSize: 1, qty: [1, 2, 3, 5, 10], unit: "pièce(s)",
    groups: [{ id: "usage", label: "Utilisation", options: opt("Intérieur", { label: "Extérieur", hint: "Matière résistante à la pluie" }) }] });
  mk("packaging", { name: "Sacs & packaging", catId: "objets-packaging", cat: "Sacs, objets pub & packaging", art: "box",
    desc: "Sacs kraft, tote bags, boîtes et emballages personnalisés à vos couleurs, en petite ou grande série.",
    sizes: [{ label: "Boîte 15 cm", w: 15, h: 15, hint: "15 × 15 cm" }, { label: "Sac kraft", w: 25, h: 32, hint: "25 × 32 cm · le plus commandé", star: true }, { label: "Boîte 30 × 20", w: 30, h: 20, hint: "cm" }, { label: "Tote bag", w: 38, h: 42, hint: "38 × 42 cm" }],
    defSize: 1, qty: [25, 50, 100, 250, 500, 1000],
    groups: [{ id: "marquage", label: "Marquage", options: opt("Logo 1 couleur", "Logo quadri", "Impression tout autour") }] });
  mk("brochures", { name: "Catalogues & brochures", catId: "catalogue-brochures", cat: "Catalogues & brochures", art: "booklet",
    desc: "Brochures agrafées, spirales ou dos carré collé : catalogues, rapports, menus, livres. Mise en page possible par nos graphistes.",
    sizes: [{ label: "A6", w: 10.5, h: 14.8, hint: "10,5 × 14,8 cm" }, { label: "A5", w: 14.8, h: 21, hint: "14,8 × 21 cm · le plus commandé", star: true }, { label: "Carré 21", w: 21, h: 21, hint: "21 × 21 cm" }, { label: "A4", w: 21, h: 29.7, hint: "21 × 29,7 cm" }],
    defSize: 1, qty: [10, 25, 50, 100, 250, 500],
    groups: [{ id: "reliure", label: "Reliure", options: opt({ label: "Agrafée", hint: "8 à 64 pages" }, { label: "Spirale métallique" }, { label: "Dos carré collé", hint: "Effet livre" }, { label: "Couverture rigide" }) }, { id: "pages", label: "Nombre de pages", options: opt("8 pages", "16 pages", "32 pages", "48 pages et plus") }] });
  /* Tampons encreurs Trodat : prix HT. Gravure à l'atelier. */
  mk("tampons", { name: "Tampons personnalisés", catId: "tampons", cat: "Tampons", art: "stamp", kind: "stamp", unit: "tampon(s)",
    desc: "Tampons encreurs automatiques Trodat Printy et Professional, gravés à votre texte ou à votre logo dans notre atelier. Encrage intégré, cassette rechargeable.",
    sizes: [
      { label: "Printy 4910", w: 2.6, h: 0.9, hint: "26 × 9 mm · 2 lignes", price: 22.9 },
      { label: "Printy 4911", w: 3.8, h: 1.4, hint: "38 × 14 mm · 3 lignes", price: 22.9 },
      { label: "Printy 4912", w: 4.7, h: 1.8, hint: "47 × 18 mm · 4 lignes", price: 26.9 },
      { label: "Printy 4913", w: 5.8, h: 2.2, hint: "58 × 22 mm · 5 lignes · le plus commandé", price: 33.9, star: true },
      { label: "Printy 4914", w: 6.4, h: 2.6, hint: "64 × 26 mm · 6 lignes", price: 43.9 },
      { label: "Printy 4915", w: 7.0, h: 2.5, hint: "70 × 25 mm · 6 lignes", price: 45.9 },
      { label: "Printy 4916", w: 7.0, h: 1.0, hint: "70 × 10 mm · 2 lignes", price: 31.9 },
      { label: "Printy 4921", w: 1.2, h: 1.2, hint: "12 × 12 mm · 2 lignes", price: 22.9 },
      { label: "Printy 4922", w: 2.0, h: 2.0, hint: "20 × 20 mm · 5 lignes", price: 29.9 },
      { label: "Printy 4923", w: 3.0, h: 3.0, hint: "30 × 30 mm · 7 lignes", price: 36.9 },
      { label: "Printy 4924", w: 4.0, h: 4.0, hint: "40 × 40 mm · 10 lignes", price: 45.9 },
      { label: "Printy 4926", w: 7.5, h: 3.8, hint: "75 × 38 mm · 8 lignes", price: 54.9 },
      { label: "Printy 4928", w: 6.0, h: 3.3, hint: "60 × 33 mm · 9 lignes", price: 45.9 },
      { label: "Printy 4630", w: 3, h: 3, round: true, hint: "Ø 30 mm · rond, texte en cercle", price: 36.9 },
      { label: "Professional 5200", w: 4.1, h: 2.4, hint: "41 × 24 mm · 6 lignes", price: 75.9 },
      { label: "Professional 5203", w: 4.9, h: 2.8, hint: "49 × 28 mm · 8 lignes", price: 86.9 },
      { label: "Professional 5206", w: 5.6, h: 3.3, hint: "56 × 33 mm · 10 lignes", price: 91.9 },
    ],
    defSize: 3, qty: [1, 2, 3, 5, 10], deliv: D3("Fabriqué à l'atelier en 24 h"),
    groups: [
      { id: "encre", label: "Couleur d'encre", options: opt({ label: "Noir" }, { label: "Bleu" }, { label: "Rouge" }, { label: "Vert" }, { label: "Violet" }) },
      { id: "contenu", label: "Contenu de l'empreinte", options: opt({ label: "Texte seul" }, { label: "Texte + logo", hint: "Logo inclus, sans supplément" }) },
    ] });
  mk("papeterie", { name: "Papeterie & bureautique", catId: "papeterie-bureautique", cat: "Papeterie & bureautique", art: "doc",
    desc: "En-têtes de lettre, enveloppes, cartes de correspondance, documents administratifs et plaques gravées.",
    sizes: [{ label: "Carte DL", w: 10, h: 21, hint: "Correspondance 10 × 21 cm" }, { label: "Enveloppe", w: 22, h: 11, hint: "DL 22 × 11 cm" }, { label: "En-tête A4", w: 21, h: 29.7, hint: "21 × 29,7 cm · le plus commandé", star: true }, { label: "Plaque 30 × 20", w: 30, h: 20, hint: "Gravée laiton / alu" }],
    defSize: 2, qty: [50, 100, 250, 500, 1000],
    groups: [{ id: "papier", label: "Papier", options: opt("Offset 90 g", "Offset 120 g", "Vergé premium") }] });
  mk("repro", { name: "Reprographie", catId: "reprographie", cat: "Reprographie", art: "doc",
    desc: "Photocopies, impressions, reliures, scans et plastification, en noir & blanc ou couleur. Sur place, à la minute.",
    sizes: [{ label: "A5", w: 14.8, h: 21, hint: "14,8 × 21 cm" }, { label: "A4", w: 21, h: 29.7, hint: "21 × 29,7 cm · le plus commandé", star: true }, { label: "A3", w: 29.7, h: 42, hint: "29,7 × 42 cm" }, { label: "Plan A2", w: 42, h: 59.4, hint: "42 × 59,4 cm" }, { label: "Plan A1", w: 59.4, h: 84.1, hint: "59,4 × 84,1 cm" }, { label: "Plan A0", w: 84.1, h: 118.9, hint: "84,1 × 118,9 cm" }],
    defSize: 1, qty: [1, 10, 50, 100, 500, 1000], deliv: D3("Sur place, à la minute"),
    groups: [{ id: "couleur", label: "Impression", options: opt("Noir & blanc", "Couleur") }, { id: "finition", label: "Finition", options: opt("Sans", "Reliure", "Plastification", "Agrafage") }] });
  FORMATS.flyers.art = "poster";
  /* Tous les articles de ces familles ouvrent leur modèle dessiné */
  const BY_CAT = Object.fromEntries(Object.entries(FORMATS).map(([k, f]) => [f.catId, k]));
  CATS.forEach((c) => {
    const k = BY_CAT[c.id]; if (!k || k === "rollup") return;
    c.items = c.items.map((it) => (typeof it === "string" ? { n: it, f: k, v: 1 } : it.f || it.p ? it : Object.assign({ f: k, v: 1 }, it)));
  });
  window.CAT_FORMAT = BY_CAT;
})();

/* Dessin d'un exemplaire selon la famille (affiche, sticker, vitrine, bâche…) */
const artHTML = (F, s) => F.art === "photo" ? flyerEx(s.ex || 0) : `<span class="sheet sheet--${F.art || "poster"}${s.round ? " is-round" : ""}"><i></i><i></i><i></i><i></i></span>`;
const formatLineup = (key, sel = -1, only, auto) => {
  const F = FORMATS[key], list = F.sizes.map((s, i) => ({ s, i })).filter(({ i }) => !only || only.includes(i));
  const items = list.map(({ s }) => ({ w: s.w, h: s.h, label: s.label, sub: s.hint.split(" · ")[0], inner: artHTML(F, s), cls: "is-sheet" }));
  const maxH = Math.max(...F.sizes.map((s) => s.h));
  if (F.person && maxH > 60) items.push({ w: 42, h: 170, label: "1,70 m", sub: "repère", inner: PERSON_SVG, cls: "is-person", static: true });
  /* Échelle adaptée : le plus grand modèle fait environ 300 px de haut */
  const extra = auto ? `;--kmax:${(300 / Math.max(maxH, F.person && maxH > 60 ? 170 : 0)).toFixed(2)}px;--g:22px` : "";
  const html = lineupHTML(items, list.findIndex(({ i }) => i === sel), extra);
  /* data-i = index réel de la taille */
  return only ? html.replace(/data-i="(\d+)"/g, (m, n) => `data-i="${list[+n] ? list[+n].i : n}"`) : html;
};

/* ---------- Exemples réalistes (vraies photos) pour flyers et dépliants ---------- */
const EX = [
  { ph: "1504674900247-0877df9cc836", tag: "Nouvelle carte", title: "La Table de Clara", sub: "Cuisine maison · Paris 10e", cta: "Réservez au 01 23 45 67 89", c: "#6b1d2b" },
  { ph: "1514525253161-7a46d19cd819", tag: "Samedi · 23h", title: "Nuit Électro", sub: "Line-up exclusif · Entrée 10 €", cta: "Billets sur nuitelectro.fr", c: "#e6007e" },
  { ph: "1517836357463-d25dfeac3438", tag: "1er mois offert", title: "Studio Move", sub: "Coaching · Cross training · Yoga", cta: "Séance d'essai gratuite", c: "#01a0e2" },
  { ph: "1600585154340-be6161a56a0c", tag: "Estimation gratuite", title: "Maison Lumière", sub: "Achat · Vente · Location", cta: "maison-lumiere.fr", c: "#0f3d33" },
  { ph: "1540555700478-4be289fbecef", tag: "-20 % ce mois-ci", title: "Atelier Rose", sub: "Soins visage & bien-être", cta: "Prenez rendez-vous", c: "#a8336a" },
  { ph: "1495474472287-4d71bcdd2085", tag: "Ouverture", title: "Café Chabrol", sub: "Torréfié sur place", cta: "24 rue de Chabrol", c: "#3b2a1e" },
];
const exPhoto = (id, w = 600) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=70`;
/* Flyer imprimé : photo + bandeau de texte, la mise en page s'adapte au format */
const flyerEx = (n) => { const e = EX[n % EX.length];
  return `<span class="pf" style="--c:${e.c}"><img src="${exPhoto(e.ph)}" alt="" loading="lazy"><span class="pf__band"><em>${e.tag}</em><b>${e.title}</b><small>${e.sub}</small><i>${e.cta}</i></span></span>`; };
/* Dépliant : volets intérieurs (photo + texte) ouverts, ou couverture fermée */
const DEP_EX = [
  { c: "#6b1d2b", t: ["La Table de Clara", "Nos entrées", "Nos plats"], ph: ["1555396273-367ea4eb4db5", "1504674900247-0877df9cc836", "1414235077428-338989a2e8c0"] },
  { c: "#0f3d33", t: ["Maison Lumière", "Nos services", "Nos biens"], ph: ["1600585154340-be6161a56a0c", "1560518883-ce09059eeffa", "1600596542815-ffad4c1539a9"] },
  { c: "#a8336a", t: ["Atelier Rose", "Nos soins", "Nos tarifs"], ph: ["1540555700478-4be289fbecef", "1556228578-8c89e6adf883", "1570172619644-dfd03ed5d881"] },
];
function depEx(s, open, n = 0) {
  const e = DEP_EX[n % DEP_EX.length], k = s.folds + 1;
  if (!open) return `<span class="fo fo--closed fo--ph" style="--w:${s.fw};--h:${s.h};--c:${e.c}"><i><img src="${exPhoto(e.ph[0], 400)}" alt="" loading="lazy"><b>${e.t[0]}</b></i></span>`;
  return `<span class="fo fo--open fo--ph${s.zig ? " fo--zig" : ""}" style="--w:${s.w};--h:${s.h};--c:${e.c}">${Array.from({ length: k }, (_, j) => `<i><img src="${exPhoto(e.ph[(j + 1) % 3], 400)}" alt="" loading="lazy"><b>${e.t[(j + 1) % 3]}</b><u></u><u></u><u></u></i>`).join("")}</span>`;
}
FORMATS.flyers.art = "photo";
FORMATS.flyers.sizes.forEach((s, i) => { s.ex = i; });

/* ---------- Sac kraft personnalisé (restaurants, vente à emporter) ---------- */
const SAC = {
  colors: [
    { id: "kraft", label: "Kraft brun", hint: "Naturel, le plus choisi", hex: "#b88a55" },
    { id: "blanc", label: "Kraft blanc", hint: "Couleurs éclatantes", hex: "#f2efe7" },
    { id: "noir", label: "Noir", hint: "Chic, impression blanche", hex: "#26262b" },
  ],
  sides: [{ label: "Recto", hint: "Logo sur une face" }, { label: "Recto-verso", hint: "Logo sur les deux faces" }],
  inks: [{ id: "noir", label: "Noir", hint: "1 couleur" }, { id: "blanc", label: "Blanc", hint: "Pour sac noir" }, { id: "quadri", label: "Couleurs (quadri)", hint: "Votre logo en couleurs" }],
  qty: [100, 250, 500, 1000, 2000, 5000, 10000],
  /* Prix HT dégressifs. 100 sacs : prix fixé par Mauri Presse ; au-delà, grille estimée d'après le marché
     (≈ 0,25 € HT / sac à 1 000 en impression couleur), à aligner sur le concurrent si besoin. */
  old: { 100: 99.99, 250: 169.99, 500: 219.99, 1000: 289.99, 2000: 499.99, 5000: 1049.99, 10000: 1899.99 },
  /* Prix affichés : −10 % sur la grille ci-dessus (l'ancien prix reste barré dans le tableau). */
  get prices() { return Object.fromEntries(Object.entries(this.old).map(([q, p]) => [q, Math.round(p * 0.9 * 100) / 100])); },
  /* Impression noire : −15 % en plus, sur le prix déjà remisé de 10 % (ex. 100 sacs : 89,99 € → 76,49 €).
     refFor = prix barré affiché : l'ancien prix pour les couleurs, le prix à −10 % pour le noir. */
  off: (ink) => (ink === "noir" ? 0.15 : 0.1),
  /* Recto-verso (rv) : +15 % sur le prix, en noir comme en couleurs (le prix barré suit aussi). */
  refFor(n, ink, rv) { const p = ink === "noir" ? this.prices[n] : this.old[n]; return rv ? Math.round(p * 1.15 * 100) / 100 : p; },
  priceFor(n, ink, rv) { const p = ink === "noir" ? Math.round(this.prices[n] * 0.85 * 100) / 100 : this.prices[n]; return rv ? Math.round(p * 1.15 * 100) / 100 : p; },
  deliv: [
    { id: "pickup", label: "Retrait à l'atelier", hint: "Paris 10e · gratuit · prêt sous 2 à 5 jours" },
    { id: "livr", label: "Livraison", hint: "Sous 2 à 5 jours · Paris 30 € · IDF 60 € TTC", paid: true },
  ],
};
/* Sac dessiné (bannière) : même rendu que l'aperçu de la page produit */
function bagHTML(color = "kraft", ink = "noir", n = 0) {
  const g = "g" + n;
  return `<div class="bag bag--mini" data-color="${color}" data-ink="${ink}"><div class="bag__stage">
    <svg class="bag__svg" viewBox="0 0 440 540" aria-hidden="true"><defs>
      <filter id="${g}n" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="4"/><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncA type="table" tableValues="0 .16"/></feComponentTransfer><feBlend in2="SourceGraphic" mode="multiply"/><feComposite in2="SourceGraphic" operator="in"/></filter>
      <linearGradient id="${g}f" x1="0" x2="1"><stop offset="0" style="stop-color:var(--bag-2)"/><stop offset=".35" style="stop-color:var(--bag)"/><stop offset="1" style="stop-color:var(--bag-2)"/></linearGradient>
      <linearGradient id="${g}s" x1="0" x2="1"><stop offset="0" style="stop-color:var(--bag-3)"/><stop offset="1" style="stop-color:var(--bag-2)"/></linearGradient></defs>
      <ellipse cx="225" cy="508" rx="190" ry="16" fill="rgba(0,0,0,.3)"/>
      <path d="M205 150 C205 40, 335 40, 335 150" fill="none" stroke="var(--handle-2)" stroke-width="9" stroke-linecap="round"/>
      <polygon points="60,180 130,150 400,150 330,180" fill="var(--bag-3)"/>
      <polygon points="330,180 400,150 400,470 330,500" fill="url(#${g}s)"/>
      <polyline points="330,180 362,210 400,150" fill="none" stroke="var(--bag-3)" stroke-width="2" opacity=".8"/>
      <rect x="60" y="180" width="270" height="320" fill="url(#${g}f)"/>
      <rect x="60" y="180" width="270" height="320" fill="var(--bag)" filter="url(#${g}n)" opacity=".9"/>
      <rect x="60" y="180" width="270" height="30" fill="rgba(0,0,0,.08)"/>
      <path d="M135 190 C135 70, 255 70, 255 190" fill="none" stroke="var(--handle)" stroke-width="10" stroke-linecap="round"/>
      <rect x="125" y="186" width="20" height="16" rx="2" fill="var(--bag-2)"/><rect x="245" y="186" width="20" height="16" rx="2" fill="var(--bag-2)"/>
    </svg>
    <div class="bag__print"><img src="${IMG}mauri_logo.png" alt=""><span>Imprimerie · Paris 10e</span></div>
  </div></div>`;
}

/* ---------- Sac kraft en 3D (on le fait tourner pour voir recto et verso) ---------- */
function bag3dHTML(o = {}) {
  const { color = "kraft", ink = "noir", sides = "rv", text = "Imprimerie · Paris 10e", back = "Merci & à bientôt !", spin = false, u = 12 } = o;
  const handle = (c) => `<svg class="b3f__handle" viewBox="0 0 100 60" preserveAspectRatio="none" aria-hidden="true"><path d="M8 60 C8 -8, 92 -8, 92 60" fill="none" stroke="var(${c})" stroke-width="5.5" stroke-linecap="round"/><path d="M8 60 C8 -8, 92 -8, 92 60" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="1.2" stroke-dasharray="2 4"/></svg>`;
  return `<div class="bag b3d${spin ? " b3d--spin" : ""}" data-color="${color}" data-ink="${ink}" data-sides="${sides}" style="--u:${u}px">
    <div class="b3d__scene"><div class="b3d__box" style="--ry:-28deg">
      <div class="b3f b3f--inner"></div><div class="b3f b3f--inner b3f--inner2"></div>
      <div class="b3f b3f--left"></div><div class="b3f b3f--right"></div><div class="b3f b3f--bottom"></div>
      <div class="b3f b3f--back">${handle("--handle-2")}<div class="bag__print bag__print--back"><b data-bag-back>${esc(back)}</b><img data-bag-logo src="${IMG}mauri_logo.png" alt=""></div></div>
      <div class="b3f b3f--front">${handle("--handle")}<div class="bag__print"><img data-bag-logo src="${IMG}mauri_logo.png" alt=""><span data-bag-text>${esc(text)}</span></div></div>
    </div><div class="b3d__shadow"></div></div></div>`;
}
/* Faire tourner un sac à la souris / au doigt */
function bag3dDrag(root, onTurn) {
  const box = root.querySelector(".b3d__box"); let ry = -28, x0 = null, r0 = 0;
  const set = (v) => { ry = v; box.style.setProperty("--ry", v + "deg"); onTurn && onTurn(v); };
  root.addEventListener("pointerdown", (e) => { x0 = e.clientX; r0 = ry; root.classList.add("is-drag"); root.classList.remove("b3d--spin"); root.setPointerCapture(e.pointerId); });
  root.addEventListener("pointermove", (e) => { if (x0 != null) set(r0 + (e.clientX - x0) * 0.6); });
  const end = () => { x0 = null; root.classList.remove("is-drag"); };
  root.addEventListener("pointerup", end); root.addEventListener("pointercancel", end);
  return { set, get: () => ry };
}

/* ---------- Sac kraft sur une vraie photo (le logo est incrusté sur la face) ---------- */
SAC.colors = SAC.colors.filter((c) => c.id !== "noir");
SAC.inks = SAC.inks.filter((c) => c.id !== "blanc");
/* Sac dessiné (vue de trois quarts) : la couleur suit data-color ; au verso le sac est retourné. */
let bagUid = 0;
const BAG_SVG = `<svg class="bph__svg" viewBox="0 0 400 500" role="img" aria-label="Sac papier à poignées torsadées, 26 × 17 × 29 cm">
  <defs>
    <linearGradient id="bphFace" x1="0" x2="1"><stop offset="0" stop-color="var(--bag-l)"/><stop offset=".55" stop-color="var(--bag)"/><stop offset="1" stop-color="var(--bag)"/></linearGradient>
    <linearGradient id="bphSide" x1="0" x2="1"><stop offset="0" stop-color="var(--bag-d)"/><stop offset="1" stop-color="var(--bag)"/></linearGradient>
    <linearGradient id="bphShade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".14"/></linearGradient>
  </defs>
  <ellipse cx="215" cy="452" rx="150" ry="16" fill="#000" opacity=".16"/>
  <g class="bph__bag">
    <path class="bph__handle" d="M135 150 C 135 40, 245 40, 245 150" />
    <path d="M290 150 L 335 168 L 335 438 L 290 446 Z" fill="url(#bphSide)"/>
    <path d="M290 150 L 312 159 L 312 196 L 290 188 Z" fill="var(--bag-d)" opacity=".55"/>
    <path d="M290 300 L 335 318 M290 300 L 335 296" stroke="var(--bag-d)" stroke-width="1.5" opacity=".6"/>
    <rect x="90" y="150" width="200" height="296" fill="url(#bphFace)"/>
    <rect x="90" y="150" width="200" height="38" fill="var(--bag-l)"/>
    <line x1="90" y1="188" x2="290" y2="188" stroke="var(--bag-d)" stroke-width="1.5" opacity=".7"/>
    <rect x="90" y="150" width="200" height="296" fill="url(#bphShade)"/>
    <path d="M90 420 L 290 420" stroke="var(--bag-d)" stroke-width="1" opacity=".5"/>
    <circle cx="150" cy="170" r="4" fill="var(--bag-d)"/><circle cx="230" cy="170" r="4" fill="var(--bag-d)"/>
    <path class="bph__handle bph__handle--front" d="M150 170 C 150 70, 230 70, 230 170" />
  </g>
</svg>`;
/* Vraie photo (Unsplash, licence libre, usage commercial autorisé) : sac kraft vente à emporter, vu de face */
const BAG_PHOTO = "https://images.unsplash.com/photo-1633414654227-2b5ea828b3ef?auto=format&fit=crop&crop=focalpoint&fp-x=0.527&fp-y=0.47&fp-z=1.05&w=800&h=1000&q=80";
function bagPhotoHTML(o = {}) {
  const { color = "kraft", ink = "noir", side = "front", text = "Imprimerie · Paris 10e", back = "Merci & à bientôt !" } = o;
  return `<div class="bph" data-color="${color}" data-ink="${ink}" data-side="${side}">
    <img class="bph__img" src="${BAG_PHOTO}" alt="Sac kraft à poignées plates, 26 × 17 × 29 cm">
    <div class="bph__print bph__print--front"><img data-bag-logo src="${IMG}mauri_logo.png" alt=""><span data-bag-text>${esc(text)}</span></div>
    <div class="bph__print bph__print--back"><b data-bag-back>${esc(back)}</b><img data-bag-logo src="${IMG}mauri_logo.png" alt=""></div>
    <span class="bph__side">Recto</span>
  </div>`;
}

/* ---------- Papier alimentaire et serviettes personnalisés (sur devis) ---------- */
const PERSO = {
  papier: {
    name: "Papier alimentaire personnalisé", short: "papier alimentaire",
    lead: "Papier ingraissable pour burgers, sandwichs, frites et viennoiseries, imprimé à votre logo. Encres alimentaires, contact direct avec les aliments.",
    photo: "1585238341267-1cfec2046a55", photoAlt: "Burger posé sur du papier alimentaire",
    /* Photos réelles (en situation) : elles défilent dans l'aperçu */
    photos: [IMG + "papier-alimentaire-1.jpg", IMG + "papier-alimentaire-2.jpg"], photosAlt: ["Croissant garni sur papier alimentaire imprimé à motif", "Croquettes et sauce sur papier alimentaire imprimé à motif"],
    badges: [["✓ Maquette avant tirage", "BAT envoyé avant impression"], ["🍔 Contact alimentaire", "Encres et papier certifiés"], ["🇫🇷 Imprimé en France", "dans notre atelier, Paris 10e"], ["🔒 Paiement sécurisé", "CB, espèces ou lien de paiement"]],
    groups: [
      { id: "papier", label: "Papier", swatch: true, options: [{ label: "Blanc ingraissable", hint: "40 g · le plus choisi", hex: "#f7f5ef", v: "blanc" }, { label: "Kraft ingraissable", hint: "40 g · aspect naturel", hex: "#c9a173", v: "kraft" }] },
      { id: "format", label: "Format", options: [{ label: "25 × 35 cm", hint: "Sandwichs, viennoiseries", w: 25, h: 35 }, { label: "31 × 38 cm", hint: "Burgers · le plus commandé", w: 31, h: 38 }, { label: "35 × 50 cm", hint: "Plateaux, fonds de panier", w: 35, h: 50 }] },
      { id: "motif", label: "Mise en page", options: [{ label: "Motif répété", hint: "Logo en quinconce sur toute la feuille", v: "repeat" }, { label: "Logo centré", hint: "Un grand logo au centre", v: "center" }] },
      { id: "encre", label: "Couleur d'impression", options: [{ label: "Noir", v: "noir" }, { label: "Rouge", v: "rouge" }, { label: "Couleurs (quadri)", v: "quadri" }] },
    ],
    text: "Fait maison · Paris 10e",
    qty: [1000, 2500, 5000, 10000, 25000], unit: "feuilles",
  },
  serviette: {
    name: "Serviettes personnalisées", short: "serviettes",
    lead: "Serviettes en ouate de cellulose imprimées à votre logo, pour restaurants, cafés, traiteurs et événements. Pliées en 4, prêtes à poser sur la table.",
    photo: "1767528402041-55425fc177ee", photoAlt: "Serviette blanche imprimée au logo d'un café",
    badges: [["✓ Maquette avant tirage", "BAT envoyé avant impression"], ["🧻 Douces et résistantes", "2 ou 3 plis, ouate de cellulose"], ["🇫🇷 Imprimé en France", "dans notre atelier, Paris 10e"], ["🔒 Paiement sécurisé", "CB, espèces ou lien de paiement"]],
    groups: [
      { id: "couleur", label: "Couleur de la serviette", swatch: true, options: [{ label: "Blanc", hint: "Le classique", hex: "#ffffff", v: "blanc" }, { label: "Kraft", hint: "Recyclé, naturel", hex: "#c8a47a", v: "kraft" }, { label: "Noir", hint: "Chic, logo blanc", hex: "#24242a", v: "noir" }, { label: "Bordeaux", hint: "Gastronomique", hex: "#6b1d2b", v: "bordeaux" }] },
      { id: "format", label: "Format", options: [{ label: "33 × 33 cm", hint: "Plié 16,5 × 16,5 cm · café, snack" }, { label: "40 × 40 cm", hint: "Plié 20 × 20 cm · restaurant" }] },
      { id: "plis", label: "Épaisseur", options: [{ label: "2 plis", hint: "Le standard" }, { label: "3 plis", hint: "Plus épaisse, effet tissu" }] },
      { id: "position", label: "Position du logo", options: [{ label: "Dans le coin", hint: "Visible une fois pliée", v: "corner" }, { label: "Au centre", hint: "Grand logo", v: "center" }] },
    ],
    text: "Bon appétit",
    qty: [500, 1000, 2500, 5000, 10000], unit: "serviettes",
  },
};
const LOGO_URL = IMG + "mauri_logo.png";
/* Aperçu réaliste : feuille de papier alimentaire ou serviette pliée, avec le logo */
function persoHTML(key, st, logo = LOGO_URL, text = "") {
  const P = PERSO[key], v = (id) => { const g = P.groups.find((x) => x.id === id); return g.options[st[id] || 0]; };
  if (key === "papier") {
    const f = v("format"), cells = Array.from({ length: 48 }, (_, i) => `<span class="fp__cell">${i % 2 ? `<b>${esc(text)}</b>` : `<img src="${logo}" alt="">`}</span>`).join("");
    return `<div class="fp" data-paper="${v("papier").v}" data-ink="${v("encre").v}" data-motif="${v("motif").v}" style="--ar:${f.w / f.h}">
      <div class="fp__sheet"><div class="fp__grid">${cells}</div><div class="fp__center"><img src="${logo}" alt=""><b>${esc(text)}</b></div><i class="fp__light"></i></div>
      <span class="fp__dim">${esc(f.label)}</span></div>`;
  }
  return `<div class="fn" data-color="${v("couleur").v}" data-pos="${v("position").v}">
    <div class="fn__napkin"><i class="fn__fold fn__fold--a"></i><i class="fn__fold fn__fold--b"></i><div class="fn__print"><img src="${logo}" alt=""><b>${esc(text)}</b></div></div>
    <div class="fn__napkin fn__napkin--2"></div><span class="fp__dim">${esc(v("format").hint.split(" · ")[0])}</span></div>`;
}

/* ---------- Flyers : grille de prix par quantité et date de livraison (prix HT) ----------
   old = prix avant remise (barré), now = prix remisé. Jour même : +40 % sur le prix de base le plus rapide, jusqu'à 5 000 ex. */
const FLY_GRID = {
  qty: [100, 250, 500, 1000, 2500, 5000, 7500, 10000, 15000, 20000, 30000],
  cols: [
    { id: "j2", days: 2, badge: "jusqu'à -5%",
      old: [50.48, 54.41, 60.96, 74.06, 102.86, 148.35, 204.29, 245.65, 352.85, 448.28, 665.86],
      now: [47.96, 51.69, 57.91, 70.36, 97.72, 140.93, 194.08, 233.37, 335.21, 425.87, 665.86] },
    { id: "j3", days: 3, badge: "jusqu'à -5%",
      old: [44.13, 47.57, 53.29, 64.74, 89.92, 129.70, 178.60, 214.76, 308.48, 391.91, 582.13],
      now: [41.92, 45.19, 50.63, 61.50, 85.42, 123.21, 169.67, 204.02, 293.06, 372.31, 582.13] },
    { id: "j5", days: 5, badge: "jusqu'à -15%",
      old: [36.27, 39.10, 43.80, 53.21, 73.91, 106.60, 146.80, 176.52, 253.55, 322.12, 478.46],
      now: [30.83, 33.23, 37.23, 45.23, 62.82, 90.61, 124.78, 150.04, 215.52, 273.80, 406.69] },
  ],
};
/* Jour même = prix de base (non remisé) du délai le plus rapide + 40 %, seulement jusqu'à 5 000 ex. */
FLY_GRID.cols.unshift({ id: "day", sameDay: true, badge: "+40 % · Paris & IDF", max: 5000,
  now: FLY_GRID.cols[0].old.map((p, i) => (FLY_GRID.qty[i] <= 5000 ? Math.round(p * 1.4 * 100) / 100 : null)) });
/* Jours fériés français : pas de livraison ces jours-là (fixes + lundi de Pâques, Ascension, lundi de Pentecôte) */
const isFerie = (d) => {
  const y = d.getFullYear(), md = (d.getMonth() + 1) + "-" + d.getDate();
  if (["1-1", "5-1", "5-8", "7-14", "8-15", "11-1", "11-11", "12-25"].includes(md)) return true;
  const a = y % 19, b = Math.floor(y / 100), c = y % 100, e = (19 * a + b - Math.floor(b / 4) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30;
  const l = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - e - (c % 4)) % 7, m = Math.floor((a + 11 * e + 22 * l) / 451);
  const paques = new Date(y, Math.floor((e + l - 7 * m + 114) / 31) - 1, ((e + l - 7 * m + 114) % 31) + 1);
  return [1, 39, 50].some((k) => { const x = new Date(paques); x.setDate(x.getDate() + k); return x.getMonth() === d.getMonth() && x.getDate() === d.getDate(); });
};
/* Date de livraison : jours ouvrés (lundi → vendredi, hors jours fériés) */
const workDate = (n) => { const d = new Date(); let k = n; while (k > 0) { d.setDate(d.getDate() + 1); if (d.getDay() !== 0 && d.getDay() !== 6 && !isFerie(d)) k--; } return d; };
const fmtDay = (d) => [d.toLocaleDateString("fr-FR", { weekday: "long" }), d.toLocaleDateString("fr-FR", { day: "2-digit", month: "2-digit" })];
FORMATS.flyers.grid = FLY_GRID;
/* Prix retenus : les anciens prix (non remisés) deviennent les prix du site, sans prix barré ni remise. */
FLY_GRID.cols.forEach((c) => { if (c.old) { c.now = c.old.slice(); delete c.old; c.badge = c.id === "j5" ? "Le moins cher" : ""; } });
FORMATS.flyers.from = FLY_GRID.cols.find((c) => c.id === "j5").now[0];

/* ---------- Flyers : prix par format (relevé fournisseur du 25/11/2026, prix non remisés, HT) ----------
   Ordre des formats = FORMATS.flyers.sizes : A6, 10×15, DL (10×21), A5, A4, A3.
   Chaque ligne = quantité, colonnes = [J+2, J+3, J+5]. */
FLY_GRID.byFormat = [
  [[42.29,36.97,30.38],[43.97,38.45,31.6],[46.79,40.91,33.62],[52.42,45.83,37.67],[66.1,57.78,47.49],[86.78,75.86,62.35],[108.39,94.76,77.88],[135.69,118.62,97.5],[199.31,174.25,143.22],[251.95,220.27,181.04],[352.85,308.48,253.55]],
  [[42.29,36.97,30.38],[43.97,38.45,31.6],[46.79,40.91,33.62],[52.42,45.83,37.67],[66.1,57.78,47.49],[86.78,75.86,62.35],[108.39,94.76,77.88],[135.69,118.62,97.5],[199.31,174.25,143.22],[251.95,220.27,181.04],[352.85,308.48,253.55]],
  [[49.61,43.37,35.64],[52.23,45.66,37.53],[56.59,49.47,40.66],[65.32,57.11,46.94],[91.52,80.01,65.76],[131.41,114.88,94.42],[180.92,158.17,130],[230.42,201.45,165.57],[314.94,275.34,226.3],[389.78,340.77,280.08],[527.39,461.07,378.96]],
  [[50.48,44.13,36.27],[54.41,47.57,39.1],[60.96,53.29,43.8],[74.06,64.74,53.21],[102.86,89.92,73.91],[148.35,129.7,106.6],[204.29,178.6,146.8],[245.65,214.76,176.52],[352.85,308.48,253.55],[448.28,391.91,322.12],[665.86,582.13,478.46]],
  [[63.72,55.71,45.79],[73.15,63.95,52.56],[81.46,71.22,58.53],[112.34,98.21,80.72],[172.56,150.86,123.99],[267.7,234.03,192.36],[352.85,308.48,253.55],[474.65,414.96,341.07],[665.86,582.13,478.46],[916.16,800.95,658.32],[1319.82,1153.85,948.37]],
  [[67.73,59.21,43.8],[81.88,71.58,52.95],[109.87,96.05,71.05],[145.3,127.03,104.41],[277.69,242.77,199.53],[514.8,450.06,369.91],[716.63,626.51,514.94],[929.94,813,668.22],[1403.79,1227.26,1008.71],[1840.78,1609.3,1322.71],[2702.67,2362.81,1942.04]],
];
/* Met la grille aux prix du format choisi. Jour même = prix J+2 + 40 % (jusqu'à 5 000 ex.), + 10 % en recto/verso. */
FLY_GRID.apply = (sizeIdx, rectoVerso) => {
  const rows = FLY_GRID.byFormat[sizeIdx] || FLY_GRID.byFormat[3];
  const r2 = (n) => Math.round(n * 100) / 100;
  FLY_GRID.cols.forEach((c) => {
    if (c.sameDay) c.now = rows.map((r, i) => (FLY_GRID.qty[i] <= 5000 ? r2(r[0] * 1.4 * (rectoVerso ? 1.1 : 1)) : null));
    else c.now = rows.map((r) => r[{ j2: 0, j3: 1, j5: 2 }[c.id]]);
  });
};
(() => { const day = FLY_GRID.cols.find((c) => c.sameDay); day.badge = "Express +40 %"; FLY_GRID.apply(3, false);
  FORMATS.flyers.from = Math.min(...FLY_GRID.byFormat.map((f) => f[0][2])); })();

/* ---------- Flyers : prix par papier (relevé fournisseur du 25/11/2026, prix barrés, HT) ----------
   Papier 0 = couché brillant (130 g chez le fournisseur), 1 = couché mat 170 g, 2 = 250 g, 3 = 350 g.
   null = délai non proposé (fournisseur : pas de J+2 / J+3 au-delà de 5 000 ex. en 130, 250 et 350 g). */
FLY_GRID.byPaper = [
  [
    [[37.7,32.96,27.09],[38.97,34.07,28],[43.76,38.26,31.44],[48.27,42.2,34.69],[61.82,54.04,44.42],[79.89,69.84,57.41],[null,null,70.46],[null,null,76.15],[null,null,127.79],[null,null,153.53],[null,null,213.39]],
    [[37.7,32.96,27.09],[38.97,34.07,28],[43.76,38.26,31.44],[48.27,42.2,34.69],[61.82,54.04,44.42],[79.89,69.84,57.41],[null,null,70.46],[null,null,76.15],[null,null,127.79],[null,null,153.53],[null,null,213.39]],
    [[49.33,43.12,35.44],[51.53,45.05,37.03],[55.2,48.26,39.66],[62.54,54.68,44.94],[84.56,73.93,60.76],[119.48,104.46,85.86],[null,null,117.15],[null,null,139.75],[null,null,191.92],[null,null,228.44],[null,null,310.19]],
    [[47.56,41.58,34.17],[50.7,44.32,36.43],[53.57,46.84,38.5],[63.59,55.6,45.7],[94.3,82.44,67.76],[133.68,116.87,96.06],[null,null,130.99],[null,null,149.69],[null,null,213.39],[null,null,263.66],[null,null,385.61]],
    [[62.72,54.83,45.07],[70.64,61.76,50.76],[76.87,67.2,55.24],[91.9,80.35,66.04],[154.82,135.35,111.25],[227.02,198.47,163.13],[null,null,213.39],[null,null,279.17],[null,null,385.61],[null,null,519.4],[null,null,744.11]],
    [[66.23,57.9,42.83],[78.12,68.3,50.52],[92.5,80.87,59.82],[123.72,108.16,88.9],[237.32,207.48,170.53],[423.87,370.57,304.58],[null,null,416.94],[null,null,529.3],[null,null,793.7],[null,null,1030.24],[null,null,1503.33]]
  ],
  FLY_GRID.byFormat,
  [
    [[49.66,43.41,35.68],[52.36,45.77,37.62],[56.86,49.71,40.86],[65.85,57.57,47.32],[83.56,73.06,60.05],[113.63,99.34,81.65],[null,null,105.96],[null,null,126.64],[null,null,193.31],[null,null,243.2],[null,null,360]],
    [[49.66,43.41,35.68],[52.36,45.77,37.62],[56.86,49.71,40.86],[65.85,57.57,47.32],[83.56,73.06,60.05],[113.63,99.34,81.65],[null,null,105.96],[null,null,126.64],[null,null,193.31],[null,null,243.2],[null,null,360]],
    [[50.26,43.94,36.11],[53.86,47.09,38.7],[59.86,52.33,43.01],[71.85,62.82,51.63],[119.93,104.85,86.18],[171.48,149.92,123.22],[null,null,168.85],[null,null,223.16],[null,null,304],[null,null,386.58],[null,null,543.05]],
    [[51.46,44.99,36.98],[56.86,49.71,40.86],[65.85,57.57,47.32],[83.85,73.31,60.25],[134.93,117.96,96.96],[211.48,184.89,151.96],[null,null,205.39],[null,null,237.12],[null,null,360],[null,null,461.59],[null,null,703.88]],
    [[66.07,57.76,47.47],[79.03,69.09,56.78],[92.24,80.64,66.28],[131.93,115.34,94.8],[224.46,196.24,161.29],[359.61,314.39,258.4],[null,null,360],[null,null,488.74],[null,null,703.88],[null,null,970.08],[null,null,1416.01]],
    [[71.26,62.3,46.08],[90.69,79.29,65.17],[126.52,110.61,90.91],[183.75,160.64,132.04],[369.28,322.84,265.35],[731.73,639.72,525.79],[null,null,752.89],[null,null,979.98],[null,null,1500.96],[null,null,1979.05],[null,null,2926.54]]
  ],
  [
    [[50.31,43.98,36.15],[53.99,47.2,38.79],[60.12,52.56,43.2],[72.38,63.27,52.01],[109.11,95.39,78.4],[147.66,129.09,106.1],[null,null,143.96],[null,null,169.78],[null,null,262.34],[null,null,328.3],[null,null,499.32]],
    [[50.31,43.98,36.15],[53.99,47.2,38.79],[60.12,52.56,43.2],[72.38,63.27,52.01],[109.11,95.39,78.4],[147.66,129.09,106.1],[null,null,143.96],[null,null,169.78],[null,null,262.34],[null,null,328.3],[null,null,499.32]],
    [[51.13,44.7,36.74],[56.03,48.99,40.26],[64.2,56.13,46.13],[80.55,70.42,57.88],[141.67,123.85,101.8],[220.83,193.06,158.68],[null,null,226.38],[null,null,294.08],[null,null,419.06],[null,null,528.41],[null,null,764.48]],
    [[52.76,46.13,37.91],[60.12,52.56,43.2],[72.38,63.27,52.01],[108.98,95.27,78.31],[175.15,153.13,125.86],[283.54,247.88,203.74],[null,null,278.74],[null,null,320.09],[null,null,499.32],[null,null,642.43],[null,null,991.1]],
    [[69.2,60.5,49.72],[86.85,75.93,62.41],[119.88,104.8,86.14],[170.1,148.71,122.22],[300.43,262.65,215.88],[485.44,424.4,348.82],[null,null,499.32],[null,null,680.22],[null,null,991.1],[null,null,1374.3],[null,null,2030.6]],
    [[75.95,66.4,54.58],[113.31,99.06,81.42],[158.96,138.97,114.23],[231.94,202.77,166.66],[494.28,432.13,355.17],[1013,885.62,727.91],[null,null,1056.06],[null,null,1384.2],[null,null,2147.9],[null,null,2838.73],[null,null,4211.73]]
  ],
];
/* Coefficient appliqué aux grilles de prix. */
const PX_MARGE = 1.05;
const pxMarge = (rows) => rows.map((r) => r.map((v) => (v == null ? v : Math.round(v * PX_MARGE * 100) / 100)));
FLY_GRID.byPaper = FLY_GRID.byPaper.map((g) => (g === FLY_GRID.byFormat ? g : g.map(pxMarge)));
FLY_GRID.byFormat = FLY_GRID.byFormat.map(pxMarge);
if (FLY_GRID.byPaper[1] !== FLY_GRID.byFormat) FLY_GRID.byPaper[1] = FLY_GRID.byFormat;
if (typeof PXDATA !== "undefined") Object.values(PXDATA).forEach((d) => { if (d.t) Object.keys(d.t).forEach((k) => { d.t[k] = pxMarge(d.t[k]); }); });
FLY_GRID.apply = (sizeIdx, rectoVerso, paperIdx) => {
  const grid = FLY_GRID.byPaper[paperIdx == null ? 1 : paperIdx] || FLY_GRID.byFormat;
  const rows = grid[sizeIdx] || grid[3];
  const r2 = (n) => Math.round(n * 100) / 100;
  FLY_GRID.cols.forEach((c) => {
    /* Jour même : +100 % dès 250 ex. ; recto/verso : +10 % de plus (1,1 × 1,1). */
    if (c.sameDay) c.now = rows.map((r, i) => (FLY_GRID.qty[i] <= 5000 && r[0] != null ? r2(r[0] * 1.4 * (rectoVerso ? 1.1 * 1.1 : 1) * (FLY_GRID.qty[i] >= 250 ? 2 : 1)) : null));
    else c.now = rows.map((r) => r[{ j2: 0, j3: 1, j5: 2 }[c.id]]);
  });
};
FLY_GRID.apply(3, false, 0);
FORMATS.flyers.from = Math.min(...FLY_GRID.byPaper.flatMap((g) => g.map((f) => f[0][2])));
/* Vignettes des formats : prix « dès » (100 ex., délai le moins cher, papier le moins cher) au lieu de « Sur devis » */
FORMATS.flyers.sizes.forEach((z, i) => { const v = Math.min(...FLY_GRID.byPaper.map((g) => (g[i] && g[i][0][2] != null ? g[i][0][2] : Infinity))); if (isFinite(v)) z.price = v; });
/* Flyers : dates de livraison affichées (jours ouvrés après la commande) : jeudi, lundi suivant, mercredi suivant pour une commande le lundi.
   Les prix des colonnes ne changent pas. */
/* Commande payée avant midi (heure de Paris, du lundi au vendredi) : chaque date arrive un jour ouvré plus tôt (2, 4 et 6 jours).
   Après midi, le week-end ou un jour férié : 3, 5 et 7 jours ouvrés. */
const FLY_AVANT_MIDI = (() => { try {
  const f = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Paris", weekday: "short", hour: "2-digit", hour12: false }).formatToParts(new Date());
  const g = (t) => f.find((x) => x.type === t).value;
  return !["Sat", "Sun"].includes(g("weekday")) && +g("hour") < 12;
} catch (e) { return false; } })();
FLY_GRID.cols.forEach((c) => { const d = { j2: 3, j3: 5, j5: 7 }[c.id]; if (d) c.days = d - (FLY_AVANT_MIDI ? 1 : 0); });

/* ---------- Cartes de visite : prix fournisseur (relevé du 25/11/2026, prix barrés, HT) ----------
   Prix de base par format (couché mat 350 g, recto/verso, sans pelliculage) pour 100 → 2 500 ex. et 3 dates
   (J+2, J+3, J+5 ouvrés). Chaque option applique le rapport de prix relevé chez le fournisseur.
   Jour même = prix J+2 + 40 % (+10 % en recto/verso). */
const CARD_PX = {
  qty: [100, 250, 500, 1000, 2500],
  fmt: [[[29.77, 23.39, 18.98], [30.88, 24.26, 19.69], [32.72, 25.71, 21.85], [36.41, 28.61, 24.32], [47.47, 37.3, 33.14]], [[33.66, 26.45, 24.04], [35.67, 28.02, 25.48], [39.69, 31.18, 28.35], [51.74, 40.66, 36.96], [71.23, 55.97, 50.88]], [[34.28, 26.93, 24.48], [36.32, 28.54, 25.94], [40.41, 31.75, 28.87], [52.69, 41.4, 37.64], [72.54, 57, 51.82]], [[30.88, 24.26, 22.06], [32.72, 25.71, 23.37], [36.41, 28.61, 26.01], [47.47, 37.3, 33.91], [65.35, 51.35, 46.68]]],
  r: {"l_mat1": [[1.4179, 1.4177, 1.5885], [1.4061, 1.4064, 1.5754], [1.4691, 1.4691, 1.5712], [1.5946, 1.5945, 1.7052], [1.7535, 1.7534, 1.7942]], "l_soft1": [[1.788, 1.7879, 2.0032], [1.7668, 1.7671, 1.9792], [1.846, 1.846, 1.9744], [2.0044, 2.0042, 2.1435], [2.4605, 2.4603, 2.5175]], "l_bri2": [[1.4286, 1.4288, 1.6006], [1.422, 1.4221, 1.5932], [1.5755, 1.5753, 1.6851], [1.8075, 1.8074, 1.933], [2.2562, 2.256, 2.3084]], "l_mat2": [[1.4286, 1.4288, 1.6006], [1.422, 1.4221, 1.5932], [1.5755, 1.5753, 1.6851], [1.8075, 1.8074, 1.933], [2.2562, 2.256, 2.3084]], "l_soft2": [[1.8105, 1.8106, 2.0285], [1.8993, 1.8994, 2.1275], [2.2127, 2.2124, 2.3666], [2.641, 2.6407, 2.824], [3.4715, 3.4713, 3.5519]], "g300": [[0.9966, 0.9966, 0.9963], [0.9916, 0.9918, 0.9914], [0.9844, 0.9844, 0.9844], [0.9717, 0.9717, 0.9716], [0.9459, 0.9458, 0.946]], "g250": [[1.0208, 1.0209, 1.0205], [1.0278, 1.028, 1.0767], [1.0529, 1.0529, 1.0531], [1.1692, 1.1692, 1.222], [1.182, 1.1818, 1.2094]], "g130": [[1.003, 1.003, 1.0032], [0.9938, 0.9938, 1.0411], [0.9887, 0.9887, 0.9886], [1.025, 1.0248, 1.0711], [0.9732, 0.9732, 0.9958]], "recycle": [[1.2405, 1.2407, 1.3899], [1.3251, 1.3256, 1.4845], [1.4542, 1.4539, 1.5556], [1.6723, 1.6721, 1.7887], [2.1241, 2.1239, 2.1732]], "havane": [[1.2553, 1.2552, 1.4062], [1.3611, 1.3611, 1.5246], [1.5214, 1.5212, 1.6275], [1.7935, 1.7931, 1.9178], [2.356, 2.3558, 2.4104]], "round": [[1.7071, 1.7071, 1.9125], [1.7302, 1.7304, 1.9385], [1.7659, 1.7658, 1.8888], [1.8259, 1.8256, 1.9527], [1.6863, 1.6861, 1.7254]], "vernis": [[1.4734, 1.4733, 1.4733], [1.5628, 1.5629, 1.5625], [1.6938, 1.6938, 1.694], [1.9046, 1.9048, 1.9044], [2.5026, 2.5028, 2.5024]], "or": [[1.6114, 1.6116, 1.6116], [1.6098, 1.6098, 1.6094], [1.6071, 1.607, 1.6072], [1.603, 1.6033, 1.6029], [1.5322, 1.5322, 1.532]]},
};
/* Prix relevés le 23/12/2026 (format 8,5 × 5,5 cm, 100 → 10 000 ex., colonnes J+2 / J+3 / J+5), +10 % puis encore +10 %.
   Au-delà de 2 500 ex., les autres formats et les options suivent le même rapport qu'à 2 500 ex. */
(() => {
  const C = [[29.77, 23.39, 18.98], [30.88, 24.26, 19.69], [32.72, 25.71, 21.85], [36.41, 28.61, 24.32], [47.47, 37.3, 33.14], [65.35, 51.35, 46.68], [93.98, 73.84, 67.13], [111.36, 87.5, 79.54]];
  const ref = CARD_PX.fmt[0][4];
  CARD_PX.fmt = CARD_PX.fmt.map((rows, f) => C.map((row, q) => row.map((v, c) => {
    const base = f === 0 ? v : (q < 5 ? rows[q][c] : v * rows[4][c] / ref[c]);
    return Math.round(base * 1.1 * 1.1 * 100) / 100; /* +10 % puis encore +10 % */
  })));
  Object.keys(CARD_PX.r).forEach((k) => { const r = CARD_PX.r[k]; while (r.length < C.length) r.push(r[4].slice()); });
  CARD_PX.qty = [100, 250, 500, 1000, 2500, 5000, 7500, 10000];
})();
const NO_SAME_DAY = ["vernis", "or"];
/* Pelliculage brillant recto : même tarif que le mat recto (chez le fournisseur, brillant et mat recto/verso ont le même prix). */
const FIN_PX = [{ label: "Sans pelliculage", full: true },
  { label: "Brillant recto seul", px: "l_mat1" }, { label: "Mat recto seul", px: "l_mat1" }, { label: "Soft Touch recto seul", px: "l_soft1" },
  { label: "Brillant recto et verso", px: "l_bri2" }, { label: "Mat recto et verso", px: "l_mat2" }, { label: "Soft Touch recto et verso", px: "l_soft2" }];
/* Finition spéciale (étape à part) : vernis 3D, dorure à chaud 3D or ou argent (l'argent au même tarif que l'or) */
const SPEC_PX = [{ label: "Aucun", fin: "none" }, { label: "Vernis 3D", fin: "vernis", px: "vernis" },
  { label: "Dorure à chaud 3D or", fin: "or", px: "or" }, { label: "Dorure à chaud 3D argent", fin: "argent", px: "or" }];
(() => {
  const D = () => [
    { id: "day", label: "Jour même", sub: "Livraison Paris 20 € · hors Paris 50 € TTC", short: "Jour même", days: 0, paid: true },
    /* Cartes de visite : 4, 5 et 8 jours ouvrés (Pixartprinting + 1 jour, jours fériés exclus) */
    ...[[4, 0], [5, 1], [8, 2]].map(([n, col]) => { const [wd, dd] = fmtDay(workDate(n)); return { id: "j" + n, col, days: n, label: wd.charAt(0).toUpperCase() + wd.slice(1) + " " + dd, sub: n === 8 ? "Le moins cher · livraison incluse" : "Livraison incluse", short: wd + " " + dd }; }),
  ];
  const fmtIdx = (o) => ["8,5 × 5,5", "9,0 × 5,0", "8,5 × 5,0", "5,5 × 5,5"].findIndex((f) => o.label.replace("8,50", "8,5").replace("5,50", "5,5").replace("9,00", "9,0").replace("5,00", "5,0").startsWith(f));
  const price = (p) => (qi, choices, d) => {
    const opt = (id) => { const i = p.groups.findIndex((g) => g.id === id); return i < 0 ? null : p.groups[i].options[choices?.[i] ?? 0]; };
    const col = d.id === "day" ? 0 : d.col;
    let v = CARD_PX.fmt[Math.max(0, fmtIdx(opt("format")))][qi][col];
    /* Jour même en Soft Touch : calculé comme le brillant (recto ou recto et verso), puis +20 % */
    const SOFT_JM = { l_soft1: "l_mat1", l_soft2: "l_bri2" };
    const pxOf = (o) => (d.id === "day" && SOFT_JM[o.px] ? SOFT_JM[o.px] : o.px);
    p.groups.forEach((g, i) => { const o = g.options[choices?.[i] ?? 0]; if (o && o.px) v *= CARD_PX.r[pxOf(o)][qi][col]; });
    /* Vernis sélectif 3D, vernis sélectif 3D et dorure : pas de fabrication le jour même */
    if (d.id === "day" && p.groups.some((g, i) => { const o = g.options[choices?.[i] ?? 0]; return o && NO_SAME_DAY.includes(o.px); })) return NaN;
    /* Jour même : prix fixés par Mauri Presse (HT, 8,5 × 5,5 cm sans option) jusqu'à 2 500 ex. ;
       les autres formats et options gardent le même écart qu'au délai le plus rapide (+15 % en recto verso). */
    /* Finitions spéciales : prix relevés (8,5 × 5,5 cm, 350 g), pelliculage COMPRIS, +25 %.
       Clé « pelliculage/côté de la finition » : R = recto seul (ou sans pelliculage), RV = recto et verso, SR / SRV = Soft Touch recto seul / recto et verso.
       Brillant = même prix que le mat. Pas de relevé pour « pelliculage recto seul + finition recto et verso » : prix de la version recto et verso.
       Dorure à chaud argent : même prix que la dorure or. Formats et autres options : même écart qu'ailleurs. */
    const SPEC_TAB = {
      vernis: { "R/R": [[65.06, 51.12, 46.47], [71.99, 56.56, 51.42], [88.16, 69.27, 62.97], [124.22, 97.6, 88.73], [233.59, 183.54, 166.85], [462.67, 363.53, 330.48], [null, null, 507.75], [null, null, 649.36]], "RV/R": [[65.39, 51.38, 46.71], [72.48, 56.95, 51.77], [93.65, 73.58, 66.89], [137.98, 108.41, 98.56], [287.52, 225.91, 205.37], [594.21, 466.88, 424.44], [null, null, 661.61], [null, null, 847.14]], "RV/RV": [[69.2, 54.37, 49.43], [82, 64.43, 58.57], [114.7, 90.12, 81.93], [186.09, 146.22, 132.92], [437.87, 344.04, 312.77], [980.11, 770.09, 700.08], [null, null, 1110.51], [null, null, 1445.68]], "SR/R": [[74.88, 58.83, 53.49], [81.62, 64.13, 58.3], [98.49, 77.39, 70.35], [136.12, 106.95, 97.23], [279.18, 219.35, 199.41], [549.56, 431.8, 392.54], [null, null, 629.08], [null, null, 800.91]], "SRV/R": [[75.55, 59.36, 53.96], [87.22, 68.53, 62.3], [116.5, 91.53, 83.21], [174.34, 136.98, 124.53], [369.27, 290.14, 263.76], [748.41, 588.04, 534.58], [null, null, 856.19], [null, null, 1092.9]], "SRV/RV": [[79.16, 62.2, 56.54], [96.74, 76.01, 69.1], [138.55, 108.86, 98.96], [226.46, 177.93, 161.76], [539.66, 424.02, 385.47], [1189.44, 934.56, 849.6], [null, null, 1387.78], [null, null, 1801.69]] },
      or: { "R/R": [[71.73, 56.36, 51.23], [74.37, 58.43, 53.12], [83.15, 65.33, 59.39], [102.16, 80.27, 72.97], [136.49, 107.24, 97.49], [207.98, 163.41, 148.56], [null, null, 209.47], [null, null, 247.71]], "RV/R": [[72.05, 56.61, 51.47], [74.86, 58.82, 53.47], [88.39, 69.45, 63.13], [113.93, 89.51, 81.38], [171.0, 134.36, 122.14], [275.85, 216.74, 197.03], [null, null, 283.79], [null, null, 338.39]], "RV/RV": [[73.01, 57.36, 52.15], [77.24, 60.69, 55.17], [93.65, 73.58, 66.89], [125.95, 98.96, 89.97], [189.8, 149.13, 135.57], [324.08, 254.64, 231.49], [null, null, 339.9], [null, null, 413.2]], "SR/R": [[81.19, 63.8, 58.0], [83.88, 65.9, 59.91], [93.73, 73.65, 66.95], [115.07, 90.42, 82.2], [174.31, 136.96, 124.5], [267.58, 210.24, 191.13], [null, null, 281.09], [null, null, 332.32]], "SRV/R": [[81.86, 64.32, 58.47], [89.6, 70.4, 64.0], [110.99, 87.2, 79.28], [148.28, 116.5, 105.91], [237.21, 186.38, 169.44], [384.57, 302.16, 274.69], [null, null, 408.76], [null, null, 490.43]], "SRV/RV": [[82.77, 65.03, 59.12], [91.98, 72.27, 65.7], [116.5, 91.53, 83.21], [161.31, 126.74, 115.22], [258.51, 203.12, 184.65], [439.69, 345.47, 314.07], [null, null, 475.21], [null, null, 579.03]] },
    };
    const sfin = (opt("speciale") || {}).fin;
    if (d.id !== "day" && SPEC_TAB[sfin === "argent" ? "or" : sfin]) {
      const tab = SPEC_TAB[sfin === "argent" ? "or" : sfin], fpx = (opt("finition") || {}).px;
      const soft = /soft/.test(fpx || ""), pRV = ["l_bri2", "l_mat2", "l_soft2"].includes(fpx), fRV = /verso/i.test((opt("cote-fin") || {}).label || "");
      const key = (soft ? "S" : "") + (pRV || fRV ? "RV" : "R") + "/" + (fRV ? "RV" : "R");
      const t = tab[key][qi][col]; if (t == null) return NaN;
      const sp = (opt("speciale") || {}).px;
      const other = v / (sp ? CARD_PX.r[sp][qi][col] : 1) / (fpx ? CARD_PX.r[fpx][qi][col] : 1); /* format et autres options, sans pelliculage ni finition */
      return t * 1.25 * other / CARD_PX.fmt[0][qi][col];
    }
    if (d.id !== "day" && CARD_PX.qty[qi] >= 250) v *= 1.2; /* 3 dates de livraison : 100 ex. inchangé, +20 % dès 250 ex. */
    if (d.id === "day") {
      const JM = { 100: 40, 250: 70, 500: 90, 1000: 120, 2500: 190 }, n = CARD_PX.qty[qi];
      if (JM[n] == null) return NaN;
      v = JM[n] * (v / CARD_PX.fmt[0][qi][0]) * (/verso/i.test((opt("impression") || {}).label || "") ? 1.15 : 1); /* jour même recto verso : +15 % */
      /* Pelliculage brillant ou mat recto et verso : +10 % en jour même seulement */
      const fpx = (opt("finition") || {}).px;
      if (["l_bri2", "l_mat2", "l_soft2"].includes(fpx)) v *= 1.1;
      if (SOFT_JM[fpx]) v *= 1.2; /* Soft Touch : +20 % sur le prix jour même du brillant */
    }
    return v;
  };
  Object.entries(PRODUCTS).forEach(([k, p]) => {
    p.qty = CARD_PX.qty.slice(); p.defQty = 100; p.deliv = D(); p.defDeliv = "j8"; delete p.base;
    p.groups.forEach((g) => g.options.forEach((o) => { delete o.mult; }));
    const g = (id) => p.groups.find((x) => x.id === id);
    if (g("finition")) {
      g("finition").options = FIN_PX.map((o) => ({ ...o })); g("finition").label = "Pelliculage"; g("finition").cols3 = true;
      p.groups.splice(p.groups.indexOf(g("finition")) + 1, 0, { id: "speciale", label: "Finition spéciale", visual: true, options: SPEC_PX.map((o) => ({ ...o })) },
        /* Côté de la finition : visible seulement si une finition spéciale est choisie (même prix) */
        { id: "cote-fin", label: "Indications pour la finition", showIf: { id: "speciale", not: 0 }, options: [{ label: "Recto seul" }, { label: "Recto et verso" }] });
    }
    if (g("coins")) g("coins").options[1].px = "round";
    /* Face imprimée : Recto ou Recto verso (même prix sur les 3 dates, +15 % en jour même) */
    const FACE = { id: "impression", label: "Face imprimée", options: [{ label: "Recto", face: "recto" }, { label: "Recto verso", face: "rv" }] };
    if (g("impression")) p.groups.splice(p.groups.indexOf(g("impression")), 1, FACE);
    else p.groups.splice(Math.min(2, p.groups.length), 0, FACE);
    p.px = price(p);
  });
  /* Cartes classiques : papiers et grammages proposés chez le fournisseur */
  PRODUCTS.cartes.groups.find((x) => x.id === "papier").options = [{ label: "Classic demimatt – Couché mat" }, { label: "Classic gloss – Couché brillant" }];
  PRODUCTS.cartes.groups.find((x) => x.id === "grammage").options = [{ label: "350 g", hint: "Le standard, rigide" }];
  PRODUCTS.cartes.groups.find((x) => x.id === "grammage").label = "Grammage";
  const kraft = PRODUCTS.classic.groups.find((x) => x.id === "papier").options.find((o) => /kraft/i.test(o.label)); if (kraft) kraft.px = "havane";
  /* Cartes de visite pelliculées : même configurateur que les cartes classiques, pelliculage obligatoire (pas de « Sans pelliculage ») */
  {
    const C = PRODUCTS.cartes, P = Object.assign({}, C, { name: "Cartes de visite pelliculées", groups: C.groups.map((g) => Object.assign({}, g, { options: g.options.map((o) => ({ ...o })) })) });
    const fin = P.groups.find((x) => x.id === "finition"); fin.options = fin.options.filter((o) => o.px);
    P.px = price(P); PRODUCTS.pelliculees = P;
  }
  /* Cartes de visite finitions Deluxe : mêmes prix et délais (jour même compris) que les cartes classiques, sans pelliculage uniquement */
  {
    const C = PRODUCTS.cartes, P = Object.assign({}, C, { name: "Cartes de visite finitions Deluxe", groups: C.groups.map((g) => Object.assign({}, g, { options: g.options.map((o) => ({ ...o })) })) });
    const finD = P.groups.find((x) => x.id === "finition"); finD.options = finD.options.filter((o) => !o.px); /* Deluxe : sans pelliculage uniquement */
    P.px = price(P); PRODUCTS.deluxe = P;
  }
  /* Cartes de visite en PVC (PVC blanc 0,5 mm, 8,5 × 5,4 cm, coins arrondis, quadri, lamination brillante ou mate).
     Prix HT relevés le 23/12/2026 : Express et Standard, recto ou recto verso. Délais : 12 jours ouvrés (Express) et 18 jours ouvrés (Standard), quelle que soit la quantité. */
  {
    const Q = [100, 250, 500, 1000, 2000, 2500, 5000, 8000, 10000];
    const T = { R: { exp: [93, 133, 183, 225, 414, 497, 716, 1157, 1459], std: [79, 112, 154, 189, 346, 415, 598, 965, 1219] },
                RV: { exp: [97, 144, 200, 236, 434, 511, 899, 1267, 1521], std: [81, 121, 168, 198, 363, 426, 751, 1057, 1270] } };
    /* Épaisseur 0,76 mm (norme ISO) : prix relevés, +35 % */
    const T76 = { R: { exp: [93, 134, 192, 312, 612, 752, 1216, 1457, 1627], std: [79, 113, 161, 261, 511, 628, 1016, 1217, 1360] },
                  RV: { exp: [99, 149, 213, 346, 675, 831, 1352, 1560, 1708], std: [83, 125, 179, 290, 564, 694, 1129, 1303, 1428] } };
    const dayQ = (a, b, c) => Object.fromEntries(Q.map((n) => [n, n <= 1000 ? a : n <= 5000 ? b : c]));
    const dl = (id, name, n, daysQ, sub) => { const [, dd] = fmtDay(workDate(n)); return { id, label: name + " " + dd, short: name, sub, days: n, daysQ }; };
    const P = {
      name: "Cartes de visite en PVC", cat: "Cartes de visite", catId: "cartes-de-visite", img: PRODUCTS.cartes.img,
      desc: "Cartes en PVC blanc 0,5 mm ou 0,76 mm (norme ISO), format carte bancaire 8,5 × 5,4 cm, coins arrondis, impression quadri et lamination brillante. Solides et résistantes à l'eau.",
      qty: Q, defQty: 100, defDeliv: "std",
      deliv: [dl("exp", "Express", 12, null, "12 jours ouvrés · livraison incluse"), dl("std", "Standard", 18, null, "18 jours ouvrés · le moins cher · livraison incluse")], /* délais fixes : 12 et 18 jours ouvrés */
      groups: [
        { id: "support", label: "Support", options: [{ label: "PVC blanc" }] },
        { id: "epaisseur", label: "Épaisseur", options: [{ label: "0,5 mm" }, { label: "0,76 mm", hint: "Norme ISO" }] },
        { id: "format", label: "Format", options: [{ label: "8,5 × 5,4 cm", hint: "Format carte bancaire" }] },
        { id: "impression", label: "Face imprimée", options: [{ label: "Recto", face: "recto" }, { label: "Recto verso", face: "rv" }] },
        { id: "lamination", label: "Lamination", options: [{ label: "Brillante" }, { label: "Mate" }] },
        { id: "coins", label: "Coins", options: [{ label: "Arrondis" }] },
        { id: "couleur", label: "Couleur d'impression", options: [{ label: "Quadri", hint: "Couleurs" }] },
      ],
    };
    P.px = (qi, choices, d) => {
      const c = (id) => choices?.[P.groups.findIndex((g) => g.id === id)] ?? 0, iso = c("epaisseur") === 1;
      const t = (iso ? T76 : T)[c("impression") ? "RV" : "R"][d.id];
      return t ? Math.round(t[qi] * 1.35 * 100) / 100 : NaN; /* 0,5 mm et 0,76 mm : +35 % */
    }; /* +25 % puis encore +10 % ; lamination brillante ou mate : même prix */
    PRODUCTS.pvc = P;
  }
  /* Cartes PVC à l'unité (1 à 50) : prix à la pièce HT fixés par Mauri Presse selon la quantité */
  {
    const Q = [1, 2, 3, 4, 5, 10, 15, 20, 25, 30, 40, 50];
    const PU = { R: [[5, 15], [10, 12], [15, 10], [25, 8], [50, 7]], RV: [[5, 18], [10, 15], [15, 12], [25, 10], [50, 8]] };
    const unit = (n, rv) => PU[rv ? "RV" : "R"].find(([max]) => n <= max)[1];

    const P = {
      name: "Cartes PVC à l'unité", cat: "Cartes de visite", catId: "cartes-de-visite", img: PRODUCTS.cartes.img,
      desc: "De 1 à 50 cartes en PVC blanc, format carte bancaire 8,5 × 5,4 cm, impression couleur recto ou recto verso. Idéal pour badges, cartes de membre ou cartes de fidélité.",
      qty: Q, defQty: 1, defDeliv: "j2",
      deliv: [{ id: "j2", label: "Délai 24h à 48h", short: "24h à 48h", sub: "Retrait gratuit · livraison Paris 20 € · IDF 50 € TTC", days: 2 }], /* délai : 24 à 48 h */
      groups: [
        { id: "support", label: "Support", options: [{ label: "PVC blanc" }] },
        { id: "format", label: "Format", options: [{ label: "8,5 × 5,4 cm", hint: "Format carte bancaire" }] },
        { id: "impression", label: "Face imprimée", options: [{ label: "Recto", face: "recto" }, { label: "Recto verso", face: "rv" }] },
      ],
    };
    P.px = (qi, choices, d) => { const n = Q[qi], rv = (choices?.[P.groups.findIndex((g) => g.id === "impression")] ?? 0) === 1; return Math.round(n * unit(n, rv) * (n >= 2 ? 0.9 : 1) * 100) / 100; }; /* 1 carte : prix plein ; dès 2 cartes : −10 % */
    PRODUCTS.pvcunite = P;
  }
})();

/* ---------- Grille fournisseur pour les autres familles (relevé du 25/11/2026, prix barrés HT) ----------
   F.px = { qty, days: [3 délais en jours ouvrés], t: tableaux relevés, key(s, choix) → nom du tableau,
            r: rapports de prix des options (option.px) }. Jour même = 1er délai + 40 % (+10 % recto/verso), jusqu'à 5 000. */
function pxGrid(F) {
  const P = F.px, r2 = (n) => Math.round(n * 100) / 100;
  const G = { qty: P.qty, cols: [...(F.noDay ? [] : [{ id: "day", sameDay: true, badge: P.day ? "Fait à l'atelier" : "Express +40 %" }]), { id: "j2", days: P.days[0], badge: "" }, { id: "j3", days: P.days[1], badge: "" }, { id: "j5", days: P.days[2], badge: "Le moins cher" }] };
  const nc = { day: 0, j2: 0, j3: 1, j5: 2 }; /* colonne du relevé */
  const rows = (s, ch) => P.t[P.key(s, ch || [])];
  const mult = (ch, q, c) => F.groups.reduce((m, g, i) => { const o = g.options[(ch || [])[i] || 0]; const r = o && o.px && P.r && P.r[o.px]; return r ? m * (r[q] && r[q][c] != null ? r[q][c] : NaN) : m; }, 1);
  G.apply = (s, rv, pi, ch) => {
    const t = rows(s, ch) || [], kd = P.kd && P.kd[P.key(s, ch || [])];
    G.cols.forEach((col) => { if (!col.sameDay) col.days = (kd || P.days)[nc[col.id]]; });
    G.cols.forEach((col) => {
      col.now = P.qty.map((n, q) => {
        if (col.sameDay && P.day) { const dd = P.day[P.key(s, ch || [])]; return dd && dd[q] != null ? r2(dd[q]) : null; } /* jour même : grille propre (roll-up) */
        const c = nc[col.id], b = t[q] && t[q][c], m = mult(ch, q, c);
        if (b == null || !isFinite(m) || (col.sameDay && n > 5000)) return null;
        return r2(b * m * (col.sameDay ? 1.4 * (rv ? 1.1 : 1) : 1));
      });
    });
  };
  F.sizes.forEach((z, s) => { const t = rows(s); const v = t && t.map((r) => r[2]).find((x) => x != null); if (v) z.price = v; });
  F.from = Math.min(...F.sizes.map((z) => z.price || Infinity));
  F.grid = G; G.apply(F.defSize || 0, false, 0, []);
  return G;
}

/* ---------- Branchement des relevés fournisseur (assets/pxdata.js) sur les familles ---------- */
(() => {
  if (typeof PXDATA === "undefined") return;
  const wire = (fk, key, extra) => {
    const d = PXDATA[fk], F = FORMATS[fk]; if (!d || !F) return;
    F.px = Object.assign({ qty: d.qty, days: d.days || [2, 3, 5], t: d.t, r: d.r || {}, key }, extra || {});
    pxGrid(F);
  };
  const c = (F, id, ch) => { const i = F.groups.findIndex((g) => g.id === id); return i < 0 ? 0 : ch[i] || 0; };
  /* A6 fermé ajouté en 1re position (pas de relevé : sur devis) ; les autres formats gardent leurs grilles (s0 = A5 fermé…) */
  /* A6 fermé : prix relevés le 30/12/2026 (prix barrés, couché mat 130 g, HT), +10 % puis −8 %.
     Autres papiers : même écart qu'entre les papiers de l'A5 fermé. */
  {
    const A6 = [[75.2, 65.74, 54.04], [79.95, 69.9, 57.45], [87.88, 76.83, 63.14], [93.35, 81.61, 67.08], [130.68, 114.24, 93.9], [null, null, 135.4], [null, null, 194.83], [null, null, 217.43], [null, null, 316.74], [null, null, 396.53]];
    const T = PXDATA.depliants.t, r2 = (n) => Math.round(n * 100) / 100;
    [0, 1, 2].forEach((pi) => { T["a6_" + pi] = A6.map((row, q) => row.map((v, c) => (v == null ? null : r2(v * 1.1 * 0.92 * (pi && T["s0_" + pi] && T["s0_0"][q][c] ? T["s0_" + pi][q][c] / T["s0_0"][q][c] : 1))))); });
  }
  /* DL roulé (3) et DL accordéon (4) : mêmes prix que l'A5 fermé (A4 ouvert), jour même compris */
  wire("depliants", (s, ch) => (s === 0 ? "a6" : s === 3 || s === 4 ? "s0" : "s" + (s - 1)) + "_" + c(FORMATS.depliants, "papier", ch));
  /* Dépliants A5 et A4 fermés (135, 170 et 250 g) : prix jour même fixés par Mauri Presse (HT ; 100 ex. à 90 €, le reste +5 % arrondi). Au-delà de 2 500 ex. : pas de jour même. */
  const DEP_DAY = {
    s0_0: { 100: 90, 250: 131, 500: 184, 1000: 305, 2500: 609 },              /* couché brillant 135 g */
    s0_1: { 100: 104.5, 250: 148.5, 500: 214.5, 1000: 385, 2500: 731.5 },     /* couché mat 170 g */
    s0_2: { 100: 108.9, 250: 159.5, 500: 231, 1000: 438.9, 2500: 907.5 },     /* couché mat 250 g */
    s1_0: { 100: 117, 250: 193.5, 500: 261, 1000: 463.5, 2500: 1026 },        /* A4 fermé · couché brillant 135 g */
    s1_1: { 100: 136.8, 250: 220.5, 500: 337.5, 1000: 576, 2500: 1300.5 },    /* A4 fermé · couché mat 170 g */
    s1_2: { 100: 144, 250: 243, 500: 373.5, 1000: 711, 2500: 1674 },          /* A4 fermé · couché mat 250 g */
  };
  const DG = FORMATS.depliants.grid, depApply = DG && DG.apply;
  if (depApply) DG.apply = (s, rv, pi, ch) => {
    depApply(s, rv, pi, ch);
    const fixe = DEP_DAY[FORMATS.depliants.px.key(s, ch || [])], day = DG.cols.find((col) => col.sameDay);
    if (fixe && day) day.now = DG.qty.map((n) => (fixe[n] != null ? fixe[n] : null));
    /* A6 fermé (1er format) : jour même fixé par Mauri Presse (HT), même prix pour tous les papiers */
    if (s === 0 && day) {
      const JM6 = { 100: 85, 250: 110, 500: 140, 1000: 180, 2500: 380 };
      day.now = DG.qty.map((n) => (JM6[n] == null ? null : JM6[n]));
    }
  };
})();
(() => {
  if (typeof PXDATA === "undefined") return;
  const wire = (fk, key, extra) => { const d = PXDATA[fk], F = FORMATS[fk]; if (!d || !F) return; F.px = Object.assign({ qty: d.qty, days: d.days || [2, 3, 5], t: d.t, r: d.r || {}, kd: d.kd, key }, extra || {}); pxGrid(F); };
  const ci = (F, id, ch) => { const i = F.groups.findIndex((g) => g.id === id); return i < 0 ? 0 : ch[i] || 0; };
  /* Affiches : papiers des affiches grand format fournisseur (prix à l'unité, 1 à 5 affiches) */
  const A = FORMATS.affiches;
  A.groups.find((g) => g.id === "papier").options = [
    { label: "Papier affiche dos blanc", hint: "Le standard intérieur" }, { label: "Papier photo haute qualité", hint: "Couleurs et détails photo" },
    { label: "Papier affiche dos bleu", hint: "Affichage extérieur, opaque" }, { label: "Backlight", hint: "Caisson lumineux", quote: true }];
  A.unit = "affiche(s)";
  /* Coefficient par format : A3 −40 %, A2 −20 %, A1 +35 %, A0 +50 %, Abribus inchangé */
  const COEF = [0.6, 0.8, 1.35, 1.5, 1], r2 = (n) => Math.round(n * 100) / 100, U = PXDATA.affiches;
  Object.keys(U.t).forEach((k) => {
    const s = +k[1], t = U.t[k], cinq = t[4];
    /* De 6 à 10 affiches : même prix à la pièce que pour 5, sans descendre sous le forfait minimum */
    const unit = t[4].map((v, c) => (k.endsWith("_1") ? PX_MARGE * [47.78, 37.54, 34.13][c] * A.sizes[s].w * A.sizes[s].h / 10000 : v / 5));
    for (let n = 6; n <= 10; n++) t.push(unit.map((u, c) => Math.max(cinq[c], u * n)));
    U.t[k] = t.map((r) => r.map((v) => r2(v * COEF[s])));
  });
  /* A3 papier affiche (dos blanc et dos bleu) : 2 € TTC la pièce (2, 4, 6 … 20 €), quel que soit le délai standard */
  ["s0_0", "s0_2"].forEach((k) => { U.t[k] = U.t[k].map((r, i) => r.map(() => (i + 1) * 2 / 1.2)); });
  U.qty = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  A.name = "Affiches à l'unité";
  A.desc = "De 1 à 10 affiches, du A3 au format Abribus. Papier affiche, papier photo ou dos bleu, livraison possible le jour même à Paris et en Île-de-France.";
  wire("affiches", (s, ch) => "s" + s + "_" + ci(A, "papier", ch));
  /* Petite série (1 à 99) et grande série (dès 100) : A3 et A2 en couché 170 g, plus grands formats en dos bleu 120 g. Pas de jour même. */
  const SR = PXDATA.affiches_series; if (!SR) return;
  const serie = (fk, name, desc, qty) => {
    const F = FORMATS[fk] = Object.assign({}, A, { name, desc, noDay: true, deliv: A.deliv.filter((d) => !d.paid), sizes: A.sizes.map((z) => Object.assign({}, z)),
      papierTaille: ["Couché brillant 170 g", "Couché brillant 170 g", "Dos bleu 120 g", "Dos bleu 120 g", "Dos bleu 120 g"],
      groups: [{ id: "papier", label: "Papier", options: [{ label: "Dos bleu 120 g" }] }] });
    const t = {};
    F.sizes.forEach((z, s) => {
      const q = SR.q["s" + s], tb = SR.t["s" + s], maj = Math.max(1, COEF[s]); /* hausses appliquées ; pas de baisse sur les séries */
      t["s" + s] = qty.map((n) => {
        const i = q.findIndex((x) => x >= n); if (i < 0 || (n >= 100 && q[i] !== n)) return [null, null, null];
        return tb[i].map((v, c) => r2(Math.min(v * maj, n < 100 ? U.t["s" + s + "_2"][0][c] * n : Infinity)));
      });
    });
    F.px = { qty, days: [2, 3, 5], t, r: {}, key: (s) => "s" + s }; pxGrid(F);
  };
  serie("affichespetite", "Affiches petite série", "De 1 à 99 affiches du même visuel. Le prix à la pièce baisse vite avec la quantité. Livraison en 2 à 5 jours ouvrés.", [1, 2, 3, 5, 10, 20, 30, 50, 75, 99]);
  /* Roll-up : grille par date. Jour même = grille Mauri Presse (RU_SIZES.tiers) ; autres dates = prix fournisseur exact
     (roll-up classique, PVC 500 g, impression + structure, prix HT à la pièce relevé le 16/12/2026), sans marge,
     avec les mêmes remises par quantité : −5 % de 2 à 4, −10 % de 5 à 9, −15 % dès 10.
     120 × 200 et 200 × 200 n'existent pas chez le fournisseur : jour même uniquement. */
  (() => {
    const R = FORMATS.rollup, Q = [1, 2, 3, 4, 5, 10];
    const REL = [[79.66, 62.59, 56.9], [92.26, 72.49, 65.9], null, [134.26, 105.49, 95.9], null], REM = [1, 0.95, 0.9, 0.85];
    const t = {}, day = {};
    R.sizes.forEach((z, s) => {
      day["s" + s] = Q.map((n) => z.tiers[ruTier(n)] * n);
      t["s" + s] = Q.map((n) => (REL[s] ? REL[s].map((u) => r2(u * REM[ruTier(n)] * n)) : [null, null, null]));
    });
    R.px = { qty: Q, days: [2, 3, 5], t, day, r: {}, key: (s) => "s" + s }; pxGrid(R);
    R.sizes.forEach((z) => { z.price = z.tiers[0]; }); R.from = R.sizes[0].price;
  })();
  serie("affichesgrande", "Affiches grande série", "À partir de 100 affiches du même visuel, jusqu'à 5 000 exemplaires en A3 et A2. Livraison en 2 à 5 jours ouvrés.", [100, 150, 200, 250, 300, 500, 1000, 2500, 5000]);
  /* Affiches à l'unité (1 à 10) et petite série (1 à 99) : plus de format Abribus (dernier format de la liste). */
  ["affiches", "affichespetite"].forEach((fk) => { const F = FORMATS[fk]; if (!F) return; F.sizes = F.sizes.filter((z) => z.label !== "Abribus"); F.from = Math.min(...F.sizes.map((z) => z.price || Infinity)); });
  A.desc = A.desc.replace("du A3 au format Abribus", "du A3 au A0");
  /* Affiches petite série (1 à 99) et grande série (dès 100) : papiers et prix Saxoprint (relevé du 19/12/2026, prix HT, formats verticaux), +20 %.
     Choix : papier (couché ou affiche 115 g), puis pour le couché la finition (brillant / mat) et le grammage.
     Couché 130 / 170 / 250 / 300 g et papier affiche 115 g : produit Saxoprint « Affiches » (Standard et Standard+, pas d'Express).
     Couché 200 g, photo 230 g et outdoor 130 g (petite série) : produit Saxoprint « Posters » (jusqu'à 50 ex. ; 75 et 99 = prix à la pièce de 50).
     Colonnes : Express (j2), Standard+ (j3), Standard (j5). */
  (() => {
    const SAXO = {"s0_b130":{"1":[null,24.42,17.87],"2":[null,24.91,18.36],"3":[null,25.4,18.85],"5":[null,26.39,19.82],"10":[null,28.86,22.27],"20":[null,33.8,27.15],"25":[null,36.27,29.59],"30":[null,36.59,29.88],"50":[null,38.85,31.02],"75":[null,42.02,33.08],"99":[null,45.1,35.05],"100":[null,45.19,35.13],"150":[null,50.35,39.14],"200":[null,56.32,43.14],"250":[null,62.29,47.15],"300":[null,64.78,48.51],"500":[null,75.25,53.96],"1000":[null,121.45,79.39],"2500":[null,289.81,170.78],"5000":[null,520.33,275.96]},"s0_b170":{"1":[null,29.73,23.18],"2":[null,30.15,23.59],"3":[null,30.57,24.01],"5":[null,31.41,24.84],"10":[null,33.52,26.9],"20":[null,37.73,31.04],"25":[null,40.84,33.11],"30":[null,41.93,34.16],"50":[null,47.25,38.36],"75":[null,50.63,40.59],"99":[null,53.82,42.72],"100":[null,53.92,42.81],"150":[null,60.21,47.05],"200":[null,66.5,51.3],"250":[null,72.51,55.54],"300":[null,74.97,56.51],"500":[null,86.52,60.37],"1000":[null,143.79,85.18],"2500":[null,373.28,212.92],"5000":[null,727.53,393.8]},"s0_b250":{"1":[null,29.33,22.78],"2":[null,29.93,23.37],"3":[null,30.52,23.95],"5":[null,31.71,25.12],"10":[null,34.68,28.03],"20":[null,41.63,33.87],"25":[null,44.6,36.78],"30":[null,46.14,38.26],"50":[null,54.22,44.19],"75":[null,58.51,47.32],"99":[null,63.46,50.34],"100":[null,63.59,50.46],"150":[null,72.65,56.44],"200":[null,80.85,62.43],"250":[null,89.04,68.41],"300":[null,92.6,69.77],"500":[null,114.77,75.22],"1000":[null,211.73,110.2],"2500":[null,532.93,290.32],"5000":[null,1053.01,545.36]},"s0_b300":{"1":[null,28.18,21.63],"2":[null,28.89,22.32],"3":[null,29.6,23.02],"5":[null,31.01,24.41],"10":[null,34.55,27.88],"20":[null,42.64,34.83],"25":[null,46.18,38.31],"30":[null,48.98,40.07],"50":[null,57.27,47.13],"75":[null,63.05,50.87],"99":[null,68.63,54.46],"100":[null,68.8,54.61],"150":[null,79.39,61.73],"200":[null,88.82,68.86],"250":[null,98.82,75.99],"300":[null,106.31,77.62],"500":[null,131.71,84.11],"1000":[null,245.19,125.79],"2500":[null,640.86,340.39],"5000":[null,1245.24,644.27]},"s0_m130":{"1":[null,24.42,17.87],"2":[null,24.91,18.36],"3":[null,25.4,18.85],"5":[null,26.39,19.82],"10":[null,28.86,22.27],"20":[null,33.8,27.15],"25":[null,36.27,29.59],"30":[null,36.59,29.88],"50":[null,38.85,31.02],"75":[null,42.02,33.08],"99":[null,45.1,35.05],"100":[null,45.19,35.13],"150":[null,50.35,39.14],"200":[null,56.32,43.14],"250":[null,62.29,47.15],"300":[null,64.78,48.51],"500":[null,75.25,53.96],"1000":[null,121.45,79.39],"2500":[null,289.81,170.78],"5000":[null,520.33,275.96]},"s0_m170":{"1":[null,29.73,23.18],"2":[null,30.15,23.59],"3":[null,30.57,24.01],"5":[null,31.41,24.84],"10":[null,33.52,26.9],"20":[null,37.73,31.04],"25":[null,40.84,33.11],"30":[null,41.93,34.16],"50":[null,47.25,38.36],"75":[null,50.63,40.59],"99":[null,53.82,42.72],"100":[null,53.92,42.81],"150":[null,60.21,47.05],"200":[null,66.5,51.3],"250":[null,72.51,55.54],"300":[null,74.97,56.51],"500":[null,86.52,60.37],"1000":[null,143.79,85.18],"2500":[null,373.28,212.92],"5000":[null,727.53,393.8]},"s0_m250":{"1":[null,29.33,22.78],"2":[null,29.93,23.37],"3":[null,30.52,23.95],"5":[null,31.71,25.12],"10":[null,34.68,28.03],"20":[null,41.63,33.87],"25":[null,44.6,36.78],"30":[null,46.14,38.26],"50":[null,54.22,44.19],"75":[null,58.51,47.32],"99":[null,63.46,50.34],"100":[null,63.59,50.46],"150":[null,72.65,56.44],"200":[null,80.85,62.43],"250":[null,89.04,68.41],"300":[null,92.6,69.77],"500":[null,114.77,75.22],"1000":[null,211.73,110.2],"2500":[null,532.93,290.32],"5000":[null,1053.01,545.36]},"s0_m300":{"1":[null,28.18,21.63],"2":[null,28.89,22.32],"3":[null,29.6,23.02],"5":[null,31.01,24.41],"10":[null,34.55,27.88],"20":[null,42.64,34.83],"25":[null,46.18,38.31],"30":[null,48.98,40.07],"50":[null,57.27,47.13],"75":[null,63.05,50.87],"99":[null,68.63,54.46],"100":[null,68.8,54.61],"150":[null,79.39,61.73],"200":[null,88.82,68.86],"250":[null,98.82,75.99],"300":[null,106.31,77.62],"500":[null,131.71,84.11],"1000":[null,245.19,125.79],"2500":[null,640.86,340.39],"5000":[null,1245.24,644.27]},"s0_aff115":{"1":[null,30.45,23.91],"2":[null,30.71,24.16],"3":[null,30.96,24.41],"5":[null,31.47,24.91],"10":[null,32.74,26.15],"20":[null,35.28,28.64],"25":[null,36.56,29.89],"30":[null,37.25,30.56],"50":[null,41.02,33.22],"75":[null,43.91,35.02],"99":[null,45.76,36.75],"100":[null,45.84,36.82],"150":[null,53.28,42.16],"200":[null,59.7,47.5],"250":[null,66.98,52.84],"300":[null,70.64,55.41],"500":[null,85.55,65.7],"1000":[null,129.99,93.22],"2500":[null,306.22,192.6],"5000":[null,537.91,319.69]},"s0_b200":{"1":[28.6,23.78,17.23],"2":[31.02,25.67,19.12],"3":[32.71,27.0,20.43],"5":[37.17,30.49,23.91],"10":[47.4,38.49,31.87],"20":[70.81,56.8,50.1],"25":[83.52,66.97,59.21],"30":[95.23,76.12,68.33],"50":[143.02,113.72,104.79],"75":[214.53,170.58,157.19],"99":[283.18,225.17,207.48]},"s0_m200":{"1":[28.6,23.78,17.23],"2":[31.02,25.67,19.12],"3":[32.71,27.0,20.43],"5":[37.17,30.49,23.91],"10":[47.4,38.49,31.87],"20":[70.81,56.8,50.1],"25":[83.52,66.97,59.21],"30":[95.23,76.12,68.33],"50":[143.02,113.72,104.79],"75":[214.53,170.58,157.19],"99":[283.18,225.17,207.48]},"s0_photo230":{"1":[31.15,25.77,19.22],"2":[36.11,29.65,23.09],"3":[40.35,32.97,26.39],"5":[49.9,40.44,33.84],"10":[72.86,58.39,51.75],"20":[122.73,97.6,89.85],"25":[147.16,116.71,108.9],"30":[171.59,135.81,127.95],"50":[270.29,213.2,204.16],"75":[405.44,319.8,306.24],"99":[535.17,422.14,404.24]},"s0_outdoor130":{"1":[28.89,24.01,17.46],"2":[31.36,25.94,19.38],"3":[33.08,27.28,20.72],"5":[37.62,30.84,24.27],"10":[48.05,38.99,32.39],"20":[71.89,57.64,50.99],"25":[83.82,66.96,60.28],"30":[95.74,76.29,69.58],"50":[144.45,114.6,106.77],"75":[216.67,171.9,160.15],"99":[286.01,226.91,211.4]},"s1_b130":{"1":[null,25.53,18.98],"2":[null,26.43,19.86],"3":[null,27.32,20.75],"5":[null,29.11,22.51],"10":[null,33.58,26.93],"20":[null,43.54,35.76],"25":[null,48.01,40.18],"30":[null,49.34,41.45],"50":[null,56.59,46.53],"75":[null,60.04,48.83],"99":[null,64.19,51.03],"100":[null,64.29,51.12],"150":[null,69.99,53.73],"200":[null,74.84,56.33],"250":[null,89.48,68.19],"300":[null,96.2,72.67],"500":[null,132.65,90.59],"1000":[null,245.42,140.47],"2500":[null,527.25,282.88],"5000":[null,1014.73,518.85]},"s1_b170":{"1":[null,34.13,27.58],"2":[null,35.87,29.3],"3":[null,37.61,31.03],"5":[null,41.09,34.48],"10":[null,49.78,43.09],"20":[null,68.17,60.33],"25":[null,77.84,68.95],"30":[null,78.26,69.29],"50":[null,81.78,70.67],"75":[null,85.71,72.56],"99":[null,89.57,74.37],"100":[null,89.66,74.45],"150":[null,97.75,79.29],"200":[null,105.54,84.12],"250":[null,115.11,88.96],"300":[null,124.11,92.55],"500":[null,165.53,106.92],"1000":[null,314.32,184.09],"2500":[null,693.92,360.19],"5000":[null,1315.95,639.05]},"s1_b250":{"1":[null,38.61,32.05],"2":[null,41.05,34.47],"3":[null,43.48,36.88],"5":[null,48.35,41.71],"10":[null,61.54,53.77],"20":[null,86.86,77.9],"25":[null,100.0,89.97],"30":[null,100.6,90.45],"50":[null,105.51,92.38],"75":[null,111.23,95.02],"99":[null,115.97,97.56],"100":[null,116.09,97.67],"150":[null,127.27,104.44],"200":[null,142.69,111.21],"250":[null,157.54,117.98],"300":[null,170.62,123.01],"500":[null,244.66,143.13],"1000":[null,454.23,251.17],"2500":[null,1005.36,497.71],"5000":[null,1903.42,888.11]},"s1_b300":{"1":[null,43.53,36.96],"2":[null,46.45,39.86],"3":[null,49.37,42.75],"5":[null,55.22,48.55],"10":[null,70.83,63.03],"20":[null,101.03,91.98],"25":[null,116.61,106.46],"30":[null,118.19,107.04],"50":[null,123.54,109.35],"75":[null,130.18,112.53],"99":[null,135.51,115.58],"100":[null,135.66,115.7],"150":[null,152.53,123.83],"200":[null,168.95,131.96],"250":[null,187.68,140.08],"300":[null,209.06,146.12],"500":[null,289.66,170.25],"1000":[null,532.1,299.9],"2500":[null,1196.72,595.75],"5000":[null,2270.47,1064.23]},"s1_m130":{"1":[null,25.53,18.98],"2":[null,26.43,19.86],"3":[null,27.32,20.75],"5":[null,29.11,22.51],"10":[null,33.58,26.93],"20":[null,43.54,35.76],"25":[null,48.01,40.18],"30":[null,49.34,41.45],"50":[null,56.59,46.53],"75":[null,60.04,48.83],"99":[null,64.19,51.03],"100":[null,64.29,51.12],"150":[null,69.99,53.73],"200":[null,74.84,56.33],"250":[null,89.48,68.19],"300":[null,96.2,72.67],"500":[null,132.65,90.59],"1000":[null,245.42,140.47],"2500":[null,527.25,282.88],"5000":[null,1014.73,518.85]},"s1_m170":{"1":[null,34.13,27.58],"2":[null,35.87,29.3],"3":[null,37.61,31.03],"5":[null,41.09,34.48],"10":[null,49.78,43.09],"20":[null,68.17,60.33],"25":[null,77.84,68.95],"30":[null,78.26,69.29],"50":[null,81.78,70.67],"75":[null,85.71,72.56],"99":[null,89.57,74.37],"100":[null,89.66,74.45],"150":[null,97.75,79.29],"200":[null,105.54,84.12],"250":[null,115.11,88.96],"300":[null,124.11,92.55],"500":[null,165.53,106.92],"1000":[null,314.32,184.09],"2500":[null,693.92,360.19],"5000":[null,1315.95,639.05]},"s1_m250":{"1":[null,38.61,32.05],"2":[null,41.05,34.47],"3":[null,43.48,36.88],"5":[null,48.35,41.71],"10":[null,61.54,53.77],"20":[null,86.86,77.9],"25":[null,100.0,89.97],"30":[null,100.6,90.45],"50":[null,105.51,92.38],"75":[null,111.23,95.02],"99":[null,115.97,97.56],"100":[null,116.09,97.67],"150":[null,127.27,104.44],"200":[null,142.69,111.21],"250":[null,157.54,117.98],"300":[null,170.62,123.01],"500":[null,244.66,143.13],"1000":[null,454.23,251.17],"2500":[null,1005.36,497.71],"5000":[null,1903.42,888.11]},"s1_m300":{"1":[null,43.53,36.96],"2":[null,46.45,39.86],"3":[null,49.37,42.75],"5":[null,55.22,48.55],"10":[null,70.83,63.03],"20":[null,101.03,91.98],"25":[null,116.61,106.46],"30":[null,118.19,107.04],"50":[null,123.54,109.35],"75":[null,130.18,112.53],"99":[null,135.51,115.58],"100":[null,135.66,115.7],"150":[null,152.53,123.83],"200":[null,168.95,131.96],"250":[null,187.68,140.08],"300":[null,209.06,146.12],"500":[null,289.66,170.25],"1000":[null,532.1,299.9],"2500":[null,1196.72,595.75],"5000":[null,2270.47,1064.23]},"s1_aff115":{"1":[null,30.73,24.18],"2":[null,32.25,25.69],"3":[null,33.77,27.2],"5":[null,36.82,30.23],"10":[null,44.42,37.78],"20":[null,60.64,52.89],"25":[null,68.25,60.45],"30":[null,68.49,60.65],"50":[null,70.45,61.43],"75":[null,75.17,64.05],"99":[null,78.76,66.57],"100":[null,78.87,66.67],"150":[null,87.54,72.31],"200":[null,95.64,77.94],"250":[null,103.43,83.58],"300":[null,111.0,88.99],"500":[null,147.41,110.64],"1000":[null,256.73,168.21],"2500":[null,548.43,330.21],"5000":[null,1037.94,598.37]},"s1_b200":{"1":[34.42,28.33,21.77],"2":[37.92,31.07,24.5],"3":[40.37,32.99,26.4],"5":[46.84,38.05,31.43],"10":[61.67,49.66,42.95],"20":[96.6,77.22,69.34],"25":[114.54,91.46,82.53],"30":[131.5,104.74,95.72],"50":[201.2,159.69,148.49],"75":[301.8,239.53,222.74],"99":[398.38,316.19,294.01]},"s1_m200":{"1":[34.42,28.33,21.77],"2":[37.92,31.07,24.5],"3":[40.37,32.99,26.4],"5":[46.84,38.05,31.43],"10":[61.67,49.66,42.95],"20":[96.6,77.22,69.34],"25":[114.54,91.46,82.53],"30":[131.5,104.74,95.72],"50":[201.2,159.69,148.49],"75":[301.8,239.53,222.74],"99":[398.38,316.19,294.01]},"s1_photo230":{"1":[36.96,30.32,23.76],"2":[43.02,35.05,28.47],"3":[48.01,38.96,32.36],"5":[59.58,48.01,41.37],"10":[88.15,70.59,62.83],"20":[148.53,118.02,109.09],"25":[178.23,141.26,132.22],"30":[208.9,165.46,155.35],"50":[329.41,260.11,247.87],"75":[494.12,390.17,371.81],"99":[652.23,515.02,490.78]},"s1_outdoor130":{"1":[34.83,28.65,22.1],"2":[38.4,31.45,24.88],"3":[40.9,33.4,26.82],"5":[47.48,38.55,31.95],"10":[62.58,50.36,43.71],"20":[98.14,78.39,70.62],"25":[115.42,91.91,84.08],"30":[132.69,105.42,97.53],"50":[203.73,161.41,151.36],"75":[305.6,242.11,227.04],"99":[403.39,319.59,299.69]},"s2_b130":{"1":[null,29.06,22.5],"2":[null,31.27,24.69],"3":[null,33.48,26.87],"5":[null,37.89,31.24],"10":[null,49.94,42.17],"20":[null,72.99,64.02],"25":[null,85.0,74.94],"30":[null,87.85,77.68],"50":[null,101.81,88.63],"75":[null,108.19,91.92],"99":[null,113.56,95.07],"100":[null,113.71,95.2],"150":[null,128.06,104.52],"200":[null,145.5,113.85],"250":[null,165.24,123.17],"300":[null,183.34,133.15],"500":[null,278.01,173.05],"1000":[null,463.25,260.6],"2500":[null,1037.54,541.59],"5000":[null,2007.2,1002.74]},"s2_b170":{"1":[null,37.32,30.75],"2":[null,40.34,33.74],"3":[null,43.35,36.73],"5":[null,49.39,42.7],"10":[null,65.48,57.64],"20":[null,97.6,87.52],"25":[null,113.57,102.46],"30":[null,114.63,102.55],"50":[null,118.1,102.89],"75":[null,129.12,110.66],"99":[null,139.5,118.11],"100":[null,139.84,118.42],"150":[null,174.83,143.26],"200":[null,210.43,168.1],"250":[null,251.56,192.94],"300":[null,272.51,196.81],"500":[null,342.56,212.31],"1000":[null,606.78,340.74],"2500":[null,1371.41,694.43],"5000":[null,2583.52,1220.51]},"s2_b250":{"1":[null,81.58,75.0],"2":[null,85.96,79.33],"3":[null,90.33,83.66],"5":[null,100.09,92.33],"10":[null,122.95,113.99],"20":[null,168.56,157.32],"25":[null,192.11,178.98],"30":[null,193.3,179.1],"50":[null,198.03,179.6],"75":[null,213.69,190.86],"99":[null,233.11,201.67],"100":[null,233.6,202.12],"150":[null,285.75,238.14],"200":[null,345.77,274.16],"250":[null,411.72,310.17],"300":[null,435.76,315.79],"500":[null,541.35,338.26],"1000":[null,930.66,524.48],"2500":[null,2052.77,1037.33],"5000":[null,3831.03,1800.15]},"s2_b300":{"1":[null,103.74,97.14],"2":[null,108.42,101.77],"3":[null,113.1,106.41],"5":[null,123.48,115.67],"10":[null,147.87,138.83],"20":[null,197.38,185.14],"25":[null,222.49,208.29],"30":[null,223.72,208.43],"50":[null,228.92,208.96],"75":[null,249.7,221.0],"99":[null,269.5,232.55],"100":[null,270.03,233.03],"150":[null,334.49,271.53],"200":[null,402.93,310.04],"250":[null,467.96,348.54],"300":[null,490.31,354.54],"500":[null,610.79,378.56],"1000":[null,1051.53,577.63],"2500":[null,2332.24,1125.85],"5000":[null,4354.49,1941.27]},"s2_m130":{"1":[null,29.06,22.5],"2":[null,31.27,24.69],"3":[null,33.48,26.87],"5":[null,37.89,31.24],"10":[null,49.94,42.17],"20":[null,72.99,64.01],"25":[null,85.0,74.94],"30":[null,87.85,77.68],"50":[null,101.81,88.63],"75":[null,108.19,91.92],"99":[null,113.56,95.07],"100":[null,113.71,95.2],"150":[null,128.06,104.52],"200":[null,145.5,113.85],"250":[null,165.24,123.17],"300":[null,183.34,133.15],"500":[null,278.01,173.05],"1000":[null,463.25,260.6],"2500":[null,1037.54,541.59],"5000":[null,2007.2,1002.74]},"s2_m170":{"1":[null,37.32,30.75],"2":[null,40.34,33.74],"3":[null,43.35,36.73],"5":[null,49.39,42.7],"10":[null,65.48,57.64],"20":[null,97.6,87.52],"25":[null,113.57,102.46],"30":[null,114.63,102.55],"50":[null,118.1,102.89],"75":[null,129.12,110.66],"99":[null,139.5,118.11],"100":[null,139.84,118.42],"150":[null,174.83,143.26],"200":[null,210.43,168.1],"250":[null,251.56,192.94],"300":[null,272.51,196.81],"500":[null,342.56,212.31],"1000":[null,606.78,340.74],"2500":[null,1371.41,694.43],"5000":[null,2583.52,1220.51]},"s2_m250":{"1":[null,81.58,75.0],"2":[null,85.96,79.33],"3":[null,90.33,83.66],"5":[null,100.09,92.33],"10":[null,122.95,113.99],"20":[null,168.56,157.32],"25":[null,192.11,178.98],"30":[null,193.3,179.1],"50":[null,198.03,179.6],"75":[null,213.69,190.86],"99":[null,233.11,201.67],"100":[null,233.6,202.12],"150":[null,285.75,238.14],"200":[null,345.77,274.16],"250":[null,411.72,310.17],"300":[null,435.76,315.79],"500":[null,541.35,338.26],"1000":[null,930.66,524.48],"2500":[null,2052.77,1037.33],"5000":[null,3831.03,1800.15]},"s2_m300":{"1":[null,103.74,97.14],"2":[null,108.42,101.77],"3":[null,113.1,106.41],"5":[null,123.48,115.67],"10":[null,147.87,138.83],"20":[null,197.38,185.14],"25":[null,222.49,208.29],"30":[null,223.72,208.43],"50":[null,228.92,208.96],"75":[null,249.7,221.0],"99":[null,269.5,232.55],"100":[null,270.03,233.03],"150":[null,334.49,271.53],"200":[null,402.93,310.04],"250":[null,467.96,348.54],"300":[null,490.31,354.54],"500":[null,610.79,378.56],"1000":[null,1051.53,577.63],"2500":[null,2332.24,1125.85],"5000":[null,4354.49,1941.27]},"s2_aff115":{"1":[null,36.82,30.26],"2":[null,39.78,33.2],"3":[null,42.74,36.14],"5":[null,48.67,42.03],"10":[null,64.48,56.73],"20":[null,95.06,86.14],"25":[null,109.87,100.85],"30":[null,111.41,101.32],"50":[null,115.38,103.18],"75":[null,121.29,106.06],"99":[null,126.49,108.82],"100":[null,126.63,108.93],"150":[null,138.89,116.87],"200":[null,153.6,124.81],"250":[null,169.53,132.75],"300":[null,184.77,140.01],"500":[null,257.58,169.04],"1000":[null,435.17,253.76],"2500":[null,992.25,536.15],"5000":[null,1926.46,991.93]},"s2_b200":{"1":[34.11,28.09,21.52],"2":[38.67,31.67,25.06],"3":[41.87,34.17,27.53],"5":[50.29,40.77,34.06],"10":[70.62,56.91,49.03],"20":[116.74,93.45,83.3],"25":[139.7,111.62,100.43],"30":[162.62,129.75,117.56],"50":[254.35,202.32,186.09],"75":[381.52,303.48,279.13],"99":[503.61,400.59,368.46]},"s2_m200":{"1":[34.11,28.09,21.52],"2":[38.67,31.67,25.06],"3":[41.87,34.17,27.53],"5":[50.29,40.77,34.06],"10":[70.62,56.91,49.03],"20":[116.74,93.45,83.3],"25":[139.7,111.62,100.43],"30":[162.62,129.75,117.56],"50":[254.35,202.32,186.09],"75":[381.52,303.48,279.13],"99":[503.61,400.59,368.46]},"s2_photo230":{"1":[36.66,30.09,23.51],"2":[43.78,35.66,29.04],"3":[49.52,40.16,33.49],"5":[64.06,51.75,44.0],"10":[97.11,77.84,68.91],"20":[168.65,134.25,123.05],"25":[204.33,162.36,150.12],"30":[240.87,191.33,177.19],"50":[383.07,303.25,285.47],"75":[574.61,454.88,428.21],"99":[758.48,600.44,565.23]},"s2_outdoor130":{"1":[34.65,28.51,21.95],"2":[39.29,32.15,25.56],"3":[42.54,34.69,28.08],"5":[51.11,41.39,34.74],"10":[71.77,57.78,50.01],"20":[117.69,93.93,84.96],"25":[141.13,112.49,102.44],"30":[163.61,130.08,119.91],"50":[256.06,202.99,189.81],"75":[384.09,304.49,284.72],"99":[507.0,401.92,375.82]},"s3_b130":{"1":[null,68.38,61.79],"2":[null,74.43,67.8],"3":[null,80.48,73.81],"5":[null,93.6,85.82],"10":[null,124.84,115.87],"20":[null,188.05,175.95],"25":[null,219.17,205.99],"30":[null,221.11,206.86],"50":[null,228.86,210.35],"75":[null,234.11,210.58],"99":[null,242.4,210.79],"100":[null,242.46,210.8],"150":[null,278.18,228.01],"200":[null,308.53,245.21],"250":[null,344.25,262.42],"300":[null,378.16,283.18],"500":[null,524.52,366.23],"1000":[null,909.8,593.22],"2500":[null,2020.45,1228.99],"5000":[null,3823.2,2240.29]},"s3_b170":{"1":[null,85.37,78.77],"2":[null,92.85,86.19],"3":[null,101.34,93.62],"5":[null,116.3,108.46],"10":[null,155.64,145.56],"20":[null,232.99,219.76],"25":[null,272.07,256.86],"30":[null,274.84,257.94],"50":[null,283.67,262.25],"75":[null,294.09,262.52],"99":[null,305.07,262.79],"100":[null,305.14,262.8],"150":[null,347.81,284.05],"200":[null,389.98,305.3],"250":[null,432.65,326.55],"300":[null,479.2,352.19],"500":[null,666.44,454.76],"1000":[null,1158.45,735.09],"2500":[null,2578.67,1520.27],"5000":[null,4886.04,2769.22]},"s3_b250":{"1":[null,96.22,89.6],"2":[null,105.02,98.31],"3":[null,114.83,107.02],"5":[null,133.4,124.44],"10":[null,179.25,168.0],"20":[null,271.44,255.13],"25":[null,317.11,298.69],"30":[null,319.91,299.95],"50":[null,336.49,305.01],"75":[null,352.95,305.33],"99":[null,377.18,305.65],"100":[null,377.28,305.66],"150":[null,433.72,330.61],"200":[null,498.81,355.56],"250":[null,555.24,380.51],"300":[null,625.49,410.61],"500":[null,889.16,531.03],"1000":[null,1576.42,860.17],"2500":[null,3572.66,1782.04],"5000":[null,6829.67,3248.42]},"s3_b300":{"1":[null,64.96,58.31],"2":[null,67.34,59.58],"3":[null,68.71,60.85],"5":[null,72.43,63.39],"10":[null,81.97,69.73],"20":[null,100.46,82.67],"25":[null,108.98,89.01],"30":[null,117.5,95.35],"50":[null,157.98,120.98],"75":[null,215.9,152.95],"99":[null,276.7,183.91],"100":[null,278.08,185.17],"150":[null,388.06,258.15],"200":[null,509.42,323.62],"250":[null,619.4,396.59],"300":[null,719.25,440.55],"500":[null,1002.03,537.52],"1000":[null,1702.15,773.13],"2500":[null,3841.21,1518.66],"5000":[null,7347.18,2702.08]},"s3_m130":{"1":[null,68.38,61.79],"2":[null,74.43,67.8],"3":[null,80.48,73.81],"5":[null,93.6,85.82],"10":[null,124.84,115.87],"20":[null,188.05,175.95],"25":[null,219.17,205.99],"30":[null,221.11,206.86],"50":[null,228.86,210.35],"75":[null,234.11,210.58],"99":[null,242.4,210.79],"100":[null,242.46,210.8],"150":[null,278.18,228.01],"200":[null,308.53,245.21],"250":[null,344.25,262.42],"300":[null,378.16,283.18],"500":[null,524.52,366.23],"1000":[null,909.8,593.22],"2500":[null,2020.45,1228.99],"5000":[null,3823.2,2240.29]},"s3_m170":{"1":[null,85.37,78.77],"2":[null,92.85,86.19],"3":[null,101.34,93.62],"5":[null,116.3,108.46],"10":[null,155.64,145.56],"20":[null,232.99,219.76],"25":[null,272.07,256.86],"30":[null,274.84,257.94],"50":[null,283.67,262.25],"75":[null,294.09,262.52],"99":[null,305.07,262.79],"100":[null,305.14,262.8],"150":[null,347.81,284.05],"200":[null,389.98,305.3],"250":[null,432.65,326.55],"300":[null,479.2,352.19],"500":[null,666.44,454.76],"1000":[null,1158.45,735.09],"2500":[null,2578.67,1520.27],"5000":[null,4886.04,2769.22]},"s3_m250":{"1":[null,96.22,89.6],"2":[null,105.02,98.31],"3":[null,114.83,107.02],"5":[null,133.4,124.44],"10":[null,179.25,168.0],"20":[null,271.44,255.13],"25":[null,317.11,298.69],"30":[null,319.91,299.95],"50":[null,336.49,305.01],"75":[null,352.95,305.33],"99":[null,377.18,305.65],"100":[null,377.28,305.66],"150":[null,433.72,330.61],"200":[null,498.81,355.56],"250":[null,555.24,380.51],"300":[null,625.49,410.61],"500":[null,889.16,531.03],"1000":[null,1576.42,860.17],"2500":[null,3572.66,1782.04],"5000":[null,6829.67,3248.42]},"s3_m300":{"1":[null,64.96,58.31],"2":[null,67.34,59.58],"3":[null,68.71,60.85],"5":[null,72.43,63.39],"10":[null,81.97,69.73],"20":[null,100.46,82.67],"25":[null,108.98,89.01],"30":[null,117.5,95.35],"50":[null,157.98,120.98],"75":[null,215.9,152.95],"99":[null,276.7,183.91],"100":[null,278.08,185.17],"150":[null,388.06,258.15],"200":[null,509.42,323.62],"250":[null,619.4,396.59],"300":[null,719.25,440.55],"500":[null,1002.03,537.52],"1000":[null,1702.15,773.13],"2500":[null,3848.41,1525.86],"5000":[null,7357.98,2712.88]},"s3_aff115":{"1":[null,68.54,61.96],"2":[null,74.61,67.99],"3":[null,80.67,74.01],"5":[null,93.81,86.06],"10":[null,125.1,116.19],"20":[null,187.61,176.43],"25":[null,218.76,206.56],"30":[null,220.76,207.52],"50":[null,229.05,211.35],"75":[null,238.15,216.14],"99":[null,249.48,220.73],"100":[null,249.71,220.92],"150":[null,288.7,242.21],"200":[null,321.09,263.5],"250":[null,360.08,284.79],"300":[null,393.7,307.32],"500":[null,541.43,397.46],"1000":[null,918.38,630.45],"2500":[null,2045.91,1326.08],"5000":[null,3851.54,2411.88]},"s3_b200":{"1":[38.85,31.81,25.2],"2":[48.85,39.63,32.96],"3":[60.27,48.8,41.05],"5":[71.63,57.7,49.82],"10":[103.35,82.98,72.83],"20":[172.22,137.7,123.49],"25":[206.65,165.04,148.81],"30":[240.51,191.82,174.14],"50":[375.34,298.33,275.45],"75":[563.01,447.5,413.17],"99":[743.17,590.69,545.39]},"s3_m200":{"1":[38.85,31.81,25.2],"2":[48.85,39.63,32.96],"3":[60.27,48.8,41.05],"5":[71.63,57.7,49.82],"10":[103.35,82.98,72.83],"20":[172.22,137.7,123.49],"25":[206.65,165.04,148.81],"30":[240.51,191.82,174.14],"50":[375.34,298.33,275.45],"75":[563.01,447.5,413.17],"99":[743.17,590.69,545.39]},"s3_photo230":{"1":[43.58,35.51,28.88],"2":[58.31,47.03,40.33],"3":[74.46,59.9,52.1],"5":[96.25,77.17,68.23],"10":[151.52,120.86,109.66],"20":[268.5,213.38,197.14],"25":[326.01,258.66,240.88],"30":[384.05,304.47,284.62],"50":[617.04,488.54,459.58],"75":[925.56,732.81,689.37],"99":[1221.74,967.31,909.97]},"s3_outdoor130":{"1":[39.48,32.29,25.7],"2":[49.65,40.25,33.62],"3":[60.25,48.55,41.87],"5":[72.8,58.59,50.82],"10":[104.03,83.26,74.29],"20":[173.28,138.06,125.95],"25":[207.41,164.97,151.79],"30":[241.53,191.87,177.62],"50":[378.03,299.47,280.96],"75":[567.04,449.21,421.44],"99":[748.5,592.95,556.3]}};
    const MARGE = 1.2, r2 = (n) => Math.round(n * 100) / 100;
    const QUAL = [{ label: "Papier couché", hint: "Brillant ou mat, de 130 à 300 g" }, { label: "Papier affiche 115 g", hint: "Le papier affiche classique" }];
    const build = (fk, qty, grams, extra) => {
      const F = FORMATS[fk]; if (!F) return;
      const old = F.px && F.px.t, abri = F.sizes.findIndex((z) => z.label === "Abribus");
      const other = ["aff115", ...extra.map((o) => o.code)];
      /* choix : [0] papier (couché / affiche…), [1] finition (brillant / mat), [2] grammage — finition et grammage ne servent qu'au couché */
      const key = (s, ch) => { const q = (ch || [])[0] || 0, f = (ch || [])[1] || 0, g = (ch || [])[2] || 0; return "s" + s + "_" + (q === 0 ? (f ? "m" : "b") + grams[g] : other[q - 1]); };
      const t = {};
      F.sizes.forEach((z, s) => {
        ["b", "m"].forEach((c) => grams.forEach((g) => { t["s" + s + "_" + c + g] = null; }));
        other.forEach((o) => { t["s" + s + "_" + o] = null; });
      });
      Object.keys(t).forEach((k) => {
        const s = +k.split("_")[0].slice(1);
        if (s === abri && old) { t[k] = old["s" + s]; return; } /* Abribus : grille d'origine */
        const d = SAXO[k]; t[k] = d ? qty.map((n) => (d[n] || [null, null, null]).map((v) => (v == null ? null : r2(v * MARGE)))) : qty.map(() => [null, null, null]);
      });
      delete F.papierTaille;
      F.groups = [{ id: "papier", label: "Papier", options: [...QUAL, ...extra.map(({ label, hint }) => ({ label, hint }))] },
        { id: "finition", label: "Papier couché : brillant ou mat", when: [0, 0], options: [{ label: "Couché brillant", hint: "Couleurs vives" }, { label: "Couché mat", hint: "Sans reflets" }] },
        { id: "grammage", label: "Grammage (papier couché)", when: [0, 0], options: grams.map((g) => ({ label: g + " g" })) }];
      F.px = { qty, days: [3, 4, 5], t, r: {}, key };
      pxGrid(F);
    };
    build("affichespetite", [1, 2, 3, 5, 10, 20, 25, 30, 50, 75, 99], [130, 170, 200, 250, 300], []);
    build("affichesgrande", [100, 150, 200, 250, 300, 500, 1000, 2500, 5000], [130, 170, 250, 300], []);
    if (FORMATS.affichespetite) FORMATS.affichespetite.desc = "De 1 à 99 affiches du même visuel, du A3 au A0 (format vertical). Couché brillant ou mat de 130 à 300 g ou papier affiche 115 g. Livraison en 3 à 5 jours ouvrés.";
    if (FORMATS.affichesgrande) FORMATS.affichesgrande.desc = "À partir de 100 affiches du même visuel, du A3 au A0. Couché brillant ou mat de 130 à 300 g ou papier affiche 115 g. Livraison en 4 à 5 jours ouvrés.";
  })();
})();
(() => {
  if (typeof PXDATA === "undefined") return;
  const wire = (fk, key, extra) => { const d = PXDATA[fk], F = FORMATS[fk]; if (!d || !F) return; F.px = Object.assign({ qty: d.qty, days: d.days || [2, 3, 5], t: d.t, r: d.r || {}, kd: d.kd, key }, extra || {}); pxGrid(F); };
  const ci = (F, id, ch) => { const i = F.groups.findIndex((g) => g.id === id); return i < 0 ? 0 : ch[i] || 0; };
  /* Étiquettes : autocollants fournisseur (polypropylène blanc / transparent, papier couché) */
  const E = FORMATS.etiquettes, M = E.groups.find((g) => g.id === "matiere"), C = E.groups.find((g) => g.id === "livraison");
  M.options = [{ label: "Vinyle blanc (polypropylène)", hint: "Résiste à l'eau", k: 1 }, { label: "Papier couché adhésif", hint: "Usage intérieur, livré en 8 jours", k: 0 }, { label: "Transparent (polypropylène)", k: 3 }, { label: "Holographique", quote: true }];
  C.options = [{ label: "À l'unité (découpe pleine chair)" }, { label: "Planches (découpe mi-chair)" }, { label: "Rouleau", quote: true }];
  wire("etiquettes", (s, ch) => (M.options[ci(E, "matiere", ch)].quote || C.options[ci(E, "livraison", ch)].quote) ? "devis" : "s" + s + "_" + M.options[ci(E, "matiere", ch)].k);
})();
(() => {
  if (typeof PXDATA === "undefined") return;
  const wire = (fk, key, extra) => { const d = PXDATA[fk], F = FORMATS[fk]; if (!d || !F) return; F.px = Object.assign({ qty: d.qty, days: d.days || [2, 3, 5], t: d.t, r: d.r || {}, kd: d.kd, key }, extra || {}); pxGrid(F); };
  const ci = (F, id, ch) => { const i = F.groups.findIndex((g) => g.id === id); return i < 0 ? 0 : ch[i] || 0; };
  /* Vinyle adhésif : adhésifs pour vitrines fournisseur, prix à la pièce (1 à 4 pièces) */
  const V = FORMATS.vinyle, T = V.groups.find((g) => g.id === "type"), P = V.groups.find((g) => g.id === "pose");
  T.options = [{ label: "Vinyle couleur brillant", hint: "Lettrage, logo, vitrine", k: 0 }, { label: "Vitrophanie (double face)", hint: "Lisible des deux côtés", k: 1 }, { label: "Dépoli", hint: "Effet verre sablé", quote: true }, { label: "Microperforé", hint: "On voit à travers", k: 3 }];
  P.options[1].quote = true;
  wire("vinyle", (s, ch) => (T.options[ci(V, "type", ch)].quote || P.options[ci(V, "pose", ch)].quote) ? "devis" : "s" + s + "_" + T.options[ci(V, "type", ch)].k);
})();
(() => {
  if (typeof PXDATA === "undefined") return;
  const wire = (fk, key, extra) => { const d = PXDATA[fk], F = FORMATS[fk]; if (!d || !F) return; F.px = Object.assign({ qty: d.qty, days: d.days || [2, 3, 5], t: d.t, r: d.r || {}, kd: d.kd, key }, extra || {}); F.qty = d.qty; pxGrid(F); };
  const ci = (F, id, ch) => { const i = F.groups.findIndex((g) => g.id === id); return i < 0 ? 0 : ch[i] || 0; };
  /* Bâches & enseignes : bâche PVC 500 g, mesh micro-perforé, Dibond (fournisseur) */
  const S = FORMATS.signaletique, SF = S.groups.find((g) => g.id === "finition");
  S.groups.find((g) => g.id === "matiere").options = [{ label: "Bâche PVC 500 g", hint: "Extérieur, résistante" }, { label: "Bâche micro-perforée (mesh)", hint: "Laisse passer le vent" }, { label: "Enseigne Dibond", hint: "Panneau aluminium 3 mm" }];
  SF.options = [{ label: "Œillets aluminium", px: "oe" }, { label: "Renfort périmétral + œillets", px: "re" }, { label: "Fourreaux haut et bas", px: "fo" }, { label: "Sans finition" }];
  wire("signaletique", (s, ch) => "s" + s + "_" + ci(S, "matiere", ch));
  /* Panneaux rigides : Forex 3 mm, Dibond 3 mm, carton (fournisseur) */
  const R = FORMATS.rigide;
  R.groups.find((g) => g.id === "matiere").options = [{ label: "Forex PVC 3 mm", hint: "Léger, intérieur" }, { label: "Dibond aluminium 3 mm", hint: "Extérieur, premium" }, { label: "Carton rigide", hint: "Exposition, éphémère" }];
  wire("rigide", (s, ch) => "s" + s + "_" + ci(R, "matiere", ch));
})();
(() => {
  if (typeof PXDATA === "undefined") return;
  const wire = (fk, key, extra) => { const d = PXDATA[fk], F = FORMATS[fk]; if (!d || !F) return; F.px = Object.assign({ qty: d.qty, days: d.days || [2, 3, 5], t: d.t, r: d.r || {}, kd: d.kd, key }, extra || {}); F.qty = d.qty; pxGrid(F); };
  const ci = (F, id, ch) => { const i = F.groups.findIndex((g) => g.id === id); return i < 0 ? 0 : ch[i] || 0; };
  /* Brochures : reliure agrafée fournisseur par format et nombre de pages ; spirale, dos carré collé
     et couverture rigide = rapport de prix relevé chez le fournisseur (48 pages). */
  const B = FORMATS.brochures, RL = B.groups.find((g) => g.id === "reliure");
  ["", "spi", "dcc", "cr"].forEach((k, i) => { if (k && RL.options[i]) RL.options[i].px = k; });
  B.groups.find((g) => g.id === "pages").options[3].label = "48 pages";
  wire("brochures", (s, ch) => "s" + s + "_" + ci(B, "pages", ch));
})();
/* Papeterie, PLV et packaging : relevés fournisseur du 04/12/2026 (prix barrés, HT). Plaque gravée, vergé,
   sac kraft (page dédiée) et options spéciales : sur devis. */
(() => {
  if (typeof PXDATA === "undefined") return;
  const wire = (fk, key) => { const d = PXDATA[fk], F = FORMATS[fk]; if (!d || !F) return; F.px = { qty: d.qty, days: d.days, t: d.t, r: {}, kd: d.kd, key }; F.qty = d.qty; pxGrid(F); };
  const ci = (F, id, ch) => { const i = F.groups.findIndex((g) => g.id === id); return i < 0 ? 0 : ch[i] || 0; };
  /* Papeterie : carte DL = flyer DL 350 g ; enveloppe DL (C6/5) offset 90 g quadri ; en-tête A4 offset 90 g ou Extraprint 100 g */
  const P = FORMATS.papeterie;
  P.sizes[1].hint = "DL 23 × 11 cm · quadri recto";
  P.groups = [{ id: "papier", label: "Papier (en-tête A4)", options: [{ label: "Offset 90 g", hint: "Classique, non couché" }, { label: "Extraprint 100 g", hint: "Blanc, lisse et mat" }, { label: "Vergé premium", quote: true }] }];
  const DL = FLY_GRID.byPaper && FLY_GRID.byPaper[3] && FLY_GRID.byPaper[3][2];
  if (DL) { const fq = FLY_GRID.qty; PXDATA.papeterie.t.s0 = PXDATA.papeterie.qty.map((q) => DL[fq.indexOf(q)] || [null, null, null]); PXDATA.papeterie.kd = Object.assign({ s0: [2, 3, 5] }, PXDATA.papeterie.kd); }
  wire("papeterie", (s, ch) => (s === 2 ? (ci(P, "papier", ch) === 2 ? "devis" : "s2_" + ci(P, "papier", ch)) : "s" + s));
  /* PLV */
  const L = FORMATS.plv;
  L.sizes = [
    { label: "Chevalet 40 × 60", w: 40, h: 60, hint: "Alu 3 mm · recto/verso" },
    { label: "Stop-trottoir", w: 60, h: 85, hint: "60 × 85 cm · alu, recto/verso · le plus commandé", star: true },
    { label: "Stop-trottoir lesté", w: 60, h: 85, hint: "60 × 85 cm · extérieur, base lestée" },
    { label: "Panneau sur pied", w: 50, h: 100, hint: "50 × 100 cm · intérieur" },
    { label: "Totem 80 × 120", w: 80, h: 120, hint: "Panneau sur pied · intérieur" },
    { label: "Comptoir", w: 100, h: 100, hint: "Carton · 100 × 36 × 100 cm" },
  ];
  L.defSize = 1;
  L.groups = [{ id: "fichier", label: "Fichier", options: [{ label: "Je fournis mon fichier" }, { label: "Création par nos graphistes", quote: true }] }];
  wire("plv", (s, ch) => (ci(L, "fichier", ch) ? "devis" : "s" + s));
  /* Packaging */
  const K = FORMATS.packaging;
  K.sizes[0] = { label: "Boîte 10 × 10", w: 10, h: 10, hint: "Boîte postale 10 × 10 × 5 cm" };
  K.sizes[1].hint = "Voir la page Sac kraft · sur devis ici";
  K.sizes[2] = { label: "Boîte 30 × 20", w: 30, h: 20, hint: "Boîte postale 30 × 20 × 10 cm", star: true };
  K.sizes[3].hint = "38 × 42 cm · coton, logo 1 couleur";
  K.defSize = 2;
  K.groups = [{ id: "marquage", label: "Marquage", options: [{ label: "Logo (zone centrée)", hint: "Boîtes : quadri · tote bag : 1 couleur" }, { label: "Impression tout autour", quote: true }] }];
  wire("packaging", (s, ch) => (ci(K, "marquage", ch) ? "devis" : "s" + s));
})();

/* ---------- Récapitulatif d'une commande (mails et PDF) : neutre, sans prix ni nom de fournisseur ---------- */
function orderFiche(lines, livraison) {
  const out = lines.map((l, i) => {
    const x = l.px || {}, conf = confNet(x.conf).map(([k, v]) => `${k} : ${v}`).join("\n   ");
    return `${i + 1}) ${l.name}\n   ${conf || l.detail}`;
  });
  return out.join("\n\n") + "\n\n" + (livraison ? "LIVRAISON :\n" + livraison : "LIVRAISON À L'ATELIER :\nMauri Presse\n24 rue de Chabrol, 75010 Paris\n01 47 70 79 24");
}
/* Articles du panier, tels que le script Google en a besoin */
const confNet = (c) => (c || []).map(([k, v]) => [k, String(v).replace(" · le plus commandé", "")]);
const orderLines = (cart) => cart.map((l) => { const x = l.px || {}; return { name: l.name, price: l.price, detail: l.detail, k: x.k || "", s: x.s, c: x.c, col: x.col || "", days: x.days || null, conf: confNet(x.conf) }; });

/* Rendu produit d'un tampon automatique (style photo catalogue, fond blanc), proportionnel à l'empreinte */
let stampUid = 0;
function stampSVG(z) {
  const id = "st" + (++stampUid), mmW = z.w * 10, mmH = z.h * 10, pro = /Professional/.test(z.label);
  const W = Math.max(28, mmW + 12), H = pro ? 84 : 72, X = 6, VW = W + 12, VH = H + 14;
  const top = 6, capB = H * (pro ? .5 : .56), baseY = H - 4, r = Math.min(10, W * .14);
  const fx = X + W * .1, fw = W * .8;
  return `<svg class="stamp3d" viewBox="0 0 ${VW} ${VH}" role="img" aria-label="Tampon ${esc(z.label)}">
  <defs>
    <linearGradient id="${id}c" x1="0" x2="1"><stop offset="0" stop-color="#101114"/><stop offset=".45" stop-color="#3b3e45"/><stop offset=".6" stop-color="#2a2c31"/><stop offset="1" stop-color="#0c0d0f"/></linearGradient>
    <linearGradient id="${id}f" x1="0" x2="1"><stop offset="0" stop-color="${pro ? "#8d939b" : "#1c1d21"}"/><stop offset=".5" stop-color="${pro ? "#d7dbe0" : "#44474e"}"/><stop offset="1" stop-color="${pro ? "#7d838b" : "#16171a"}"/></linearGradient>
  </defs>
  <ellipse cx="${VW / 2}" cy="${H + 6}" rx="${W * .55}" ry="3.2" fill="#000" opacity=".18"/>
  <rect x="${X - 1}" y="${baseY - 7}" width="${W + 2}" height="9" rx="2" fill="url(#${id}c)"/>
  <rect x="${fx}" y="${capB - 2}" width="${fw}" height="${baseY - capB - 3}" rx="1.5" fill="url(#${id}f)"/>
  <rect x="${fx + fw * .12}" y="${capB + (baseY - capB) * .22}" width="${fw * .76}" height="${(baseY - capB) * .42}" rx="1" fill="#eef1f5" stroke="#9aa1ab" stroke-width=".4"/>
  <rect x="${fx + fw * .22}" y="${capB + (baseY - capB) * .31}" width="${fw * .56}" height="1.6" rx=".8" fill="#2a4bb3" opacity=".75"/>
  <rect x="${fx + fw * .3}" y="${capB + (baseY - capB) * .45}" width="${fw * .4}" height="1.3" rx=".65" fill="#2a4bb3" opacity=".6"/>
  <path d="M${X} ${capB} V${top + r} Q${X} ${top} ${X + r} ${top} H${X + W - r} Q${X + W} ${top} ${X + W} ${top + r} V${capB} Z" fill="url(#${id}c)"/>
  <path d="M${X + 2} ${top + r * .6} Q${X + W / 2} ${top - 1.5} ${X + W - 2} ${top + r * .6}" stroke="#fff" stroke-opacity=".18" stroke-width="1.2" fill="none"/>
  <text x="${X + W / 2}" y="${top + (capB - top) * .55}" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size="${Math.min(6, W * .13)}" fill="#c9ccd2" letter-spacing=".3">trodat</text>
</svg>`;
}

/* Visuel « catalogue » des tampons (fond clair, 3 modèles + une empreinte), en image SVG */
function stampScene() {
  const pick = (l) => FORMATS.tampons.sizes.find((z) => z.label === l);
  const inner = (z, x, y, w) => stampSVG(z).replace("<svg ", `<svg x="${x}" y="${y}" width="${w}" `);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400"><rect width="600" height="400" fill="#f4f5f7"/>
    ${inner(pick("Printy 4911"), 40, 150, 150)}${inner(pick("Printy 4926"), 180, 90, 250)}${inner(pick("Printy 4922"), 430, 160, 120)}
    <g transform="translate(330 300) rotate(-6)"><rect x="-120" y="-34" width="240" height="68" rx="6" fill="#fff" stroke="#1f3a8a" stroke-width="3"/>
    <text x="0" y="-6" text-anchor="middle" font-family="Arial" font-weight="800" font-size="22" fill="#1f3a8a">VOTRE SOCIÉTÉ</text>
    <text x="0" y="20" text-anchor="middle" font-family="Arial" font-size="13" fill="#1f3a8a">24 rue de Chabrol · 75010 Paris</text></g></svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

/* ---------- Récapitulatif de commande en PDF (pièce jointe des mails) ----------
   Fabriquée dans le navigateur avec jsPDF (chargé à la demande). Renvoie une pièce jointe { name, type, data(base64) }. */
let jsPdfLoad = null;
const loadJsPdf = () => jsPdfLoad || (jsPdfLoad = new Promise((ok, ko) => {
  if (window.jspdf) return ok(window.jspdf);
  const sc = document.createElement("script"); sc.src = "https://cdn.jsdelivr.net/npm/jspdf@2.5.1/dist/jspdf.umd.min.js";
  sc.onload = () => ok(window.jspdf); sc.onerror = ko; document.head.appendChild(sc);
}));
async function orderPDF(fiche, meta = {}) {
  try {
    const { jsPDF } = await loadJsPdf();
    const doc = new jsPDF({ unit: "mm", format: "a4" }), W = 210, M = 16;
    const clean = (t) => String(t || "").replace(/[➜→]/g, "->").replace(/⚡/g, "!").replace(/[\u{1F300}-\u{1FAFF}\u2600-\u27BF]/gu, "").replace(/\u202f|\u00a0/g, " ");
    let y = 0;
    const page = () => { doc.addPage(); y = 18; };
    const need = (h) => { if (y + h > 282) page(); };
    /* En-tête */
    doc.setFillColor(21, 19, 58); doc.rect(0, 0, W, 30, "F");
    doc.setTextColor(255, 255, 255); doc.setFont("helvetica", "bold"); doc.setFontSize(16);
    doc.text("Récapitulatif de commande", M, 13);
    doc.setFont("helvetica", "normal"); doc.setFontSize(10);
    doc.text(clean(`Commande ${meta.numero || ""} · ${new Date().toLocaleDateString("fr-FR")}`), M, 21);
    if (meta.paye) { doc.setFillColor(46, 160, 90); doc.roundedRect(W - M - 34, 9, 34, 10, 2, 2, "F"); doc.setFont("helvetica", "bold"); doc.text("PAYÉ", W - M - 17, 15.6, { align: "center" }); }
    y = 40; doc.setTextColor(21, 19, 58);
    if (meta.client) { doc.setFont("helvetica", "bold"); doc.setFontSize(10); doc.text("Client", M, y); doc.setFont("helvetica", "normal"); doc.text(doc.splitTextToSize(clean(meta.client), W - 2 * M - 22), M + 22, y); y += 10; }
    /* Blocs articles + livraison */
    const blocks = clean(fiche).split(/\n\n+/);
    blocks.forEach((b) => {
      const lines = b.split("\n").map((l) => l.trim()).filter(Boolean); if (!lines.length) return;
      const isLiv = /^LIVRAISON/.test(lines[0]);
      const body = [];
      lines.slice(1).forEach((l) => body.push(...doc.splitTextToSize(l, W - 2 * M - 10)));
      const h = 10 + body.length * 5.2 + 4;
      need(h + 4);
      doc.setDrawColor(210, 212, 220); doc.setFillColor(isLiv ? 255 : 248, isLiv ? 248 : 249, isLiv ? 225 : 252);
      doc.roundedRect(M, y, W - 2 * M, h, 2.5, 2.5, "FD");
      doc.setFont("helvetica", "bold"); doc.setFontSize(11); doc.setTextColor(21, 19, 58);
      doc.text(doc.splitTextToSize(lines[0], W - 2 * M - 10)[0], M + 5, y + 7);
      doc.setFont("helvetica", "normal"); doc.setFontSize(10);
      let yy = y + 13;
      body.forEach((l) => {
        const url = (l.match(/https?:\/\/\S+/) || [])[0];
        if (url) { doc.setTextColor(1, 120, 190); doc.textWithLink(l.trim(), M + 5, yy, { url }); doc.setTextColor(21, 19, 58); }
        else doc.text(l, M + 5, yy);
        yy += 5.2;
      });
      y += h + 5;
    });
    need(12); doc.setFontSize(8.5); doc.setTextColor(120, 120, 130);
    doc.text("Mauri Presse · 24 rue de Chabrol, 75010 Paris · 01 47 70 79 24 · mauripresse24@gmail.com", M, 290);
    const data = doc.output("datauristring").split(",")[1];
    return { name: `Commande-${meta.numero || "recap"}.pdf`, type: "application/pdf", data };
  } catch (e) { return null; }
}

/* Photos des tampons Trodat (fournies par Mauri Presse, une par modèle, dans assets/tampons/) */
const stampImg = (z) => `assets/tampons/${(z.label.match(/\d{4}/) || ["4913"])[0]}.jpg?v=3`;

/* ---------- Enseignes (devis) : les modèles fabriqués, leurs options et une photo d'illustration libre de droits (Unsplash) ---------- */
const ENS_POSE = { id: "pose", label: "Pose", options: [{ label: "Sans pose", hint: "Retrait ou livraison" }, { label: "Avec pose", hint: "Paris & Île-de-France, sur devis" }] };
const ENSEIGNES = [
  { id: "plane", name: "Enseigne plane", img: "1762424361024-766d1a44f54e", short: "Panneau imprimé, posé à plat sur la façade", w: 300, h: 60,
    text: "Un panneau aluminium imprimé à vos couleurs, fixé à plat sur la devanture. C'est la solution la plus simple et la plus économique pour une façade de commerce.",
    groups: [{ id: "support", label: "Support", options: [{ label: "Dibond blanc 3 mm", hint: "Aluminium composite, extérieur" }, { label: "Dibond brossé argent 3 mm", hint: "Effet métal" }, { label: "PVC expansé", hint: "Léger, intérieur ou abrité" }] }, ENS_POSE] },
  { id: "drapeau", name: "Enseigne drapeau", img: "1693259074195-4235f7946471", short: "Perpendiculaire à la façade, vue de loin", w: 60, h: 60,
    text: "Fixée en saillie, elle est visible des deux côtés du trottoir. Idéale dans une rue passante, en complément de l'enseigne de façade.",
    groups: [{ id: "forme", label: "Forme", options: [{ label: "Rectangulaire" }, { label: "Carrée" }, { label: "Ronde" }] }, { id: "eclairage", label: "Éclairage", options: [{ label: "Non lumineuse" }, { label: "Lumineuse LED", hint: "Double face éclairée" }] }, ENS_POSE] },
  { id: "tablette", name: "Enseigne tôle tablette", img: "1577980158219-1d4fb3ec8378", short: "Bandeau en tôle à bords pliés", w: 300, h: 60,
    text: "Une tôle dont les bords sont pliés pour donner de l'épaisseur au bandeau. Aspect net et rigide, sans vis apparentes sur les côtés.",
    groups: [{ id: "decor", label: "Décor", options: [{ label: "Impression personnalisée", hint: "Logo, photo, texte" }, { label: "Fond uni + lettrage" }] }, { id: "couleur", label: "Fond", options: [{ label: "Blanc" }, { label: "Noir" }, { label: "Autre couleur (à préciser)" }] }, ENS_POSE] },
  { id: "relief", name: "Enseigne en relief", img: "1502739423516-a7da6332f56f", short: "Lettres et logo découpés en 3D", w: 200, h: 40,
    text: "Vos lettres et votre logo sont découpés puis fixés un par un sur le mur ou la façade. Un rendu en volume, haut de gamme, en extérieur comme à l'accueil.",
    groups: [{ id: "support", label: "Matière des lettres", options: [{ label: "PVC 10 mm" }, { label: "PVC 19 mm", hint: "Relief plus marqué" }, { label: "Dibond 3 mm", hint: "Fin, aspect métal" }, { label: "À conseiller par l'atelier" }] }, { id: "fixation", label: "Fixation", options: [{ label: "Collée au mur" }, { label: "Sur entretoises", hint: "Lettres décollées du mur" }] }, ENS_POSE] },
  { id: "rail", name: "Enseigne sur rail", img: "1592494650469-631e0e924291", short: "Lettres découpées montées sur rails", w: 300, h: 50,
    text: "Les lettres découpées sont déjà alignées sur des rails discrets : la pose est rapide et la façade reçoit moins de trous.",
    groups: [{ id: "support", label: "Matière des lettres", options: [{ label: "PVC 10 mm" }, { label: "PVC 19 mm" }, { label: "Dibond 3 mm" }, { label: "À conseiller par l'atelier" }] }, { id: "rail", label: "Couleur du rail", options: [{ label: "Blanc" }, { label: "Noir" }, { label: "Gris aluminium" }] }, ENS_POSE] },
  { id: "socle", name: "Enseigne sur socle", img: "1633215882385-a992fbc74ec6", short: "Lettres en relief sur un bandeau", w: 300, h: 60,
    text: "Les lettres en relief sont fixées sur un bandeau en tôle, uni ou imprimé. Tout arrive assemblé, prêt à poser sur la devanture.",
    groups: [{ id: "socle", label: "Socle", options: [{ label: "Uni" }, { label: "Imprimé", hint: "Motif ou photo" }] }, { id: "support", label: "Matière des lettres", options: [{ label: "PVC 10 mm" }, { label: "PVC 19 mm" }, { label: "Dibond 3 mm" }] }, ENS_POSE] },
  { id: "lumineuse", name: "Enseigne lumineuse", img: "1766390002429-9e2d817150f2", short: "Éclairage LED, visible jour et nuit", w: 300, h: 60,
    text: "Lettres ou caisson éclairés par LED : votre commerce reste visible le soir et l'hiver. Pour restaurants, pharmacies, bars et boutiques.",
    groups: [{ id: "modele", label: "Modèle", options: [{ label: "Lettres lumineuses" }, { label: "Caisson lumineux" }, { label: "À conseiller par l'atelier" }] }, { id: "lumiere", label: "Lumière", options: [{ label: "Blanc froid" }, { label: "Blanc chaud" }, { label: "Couleur (à préciser)" }] }, ENS_POSE] },
];
const ensImg = (e, w = 900, h = 640) => `https://images.unsplash.com/photo-${e.img}?auto=format&fit=crop&w=${w}&h=${h}&q=75`;
/* Cartes « photo + nom » : modèles d'enseignes et modèles de tampons */
const ensCards = (sel) => ENSEIGNES.map((e) => `<a class="pcard${e.id === sel ? " is-on" : ""}" href="enseigne.html?t=${e.id}" data-t="${e.id}"><span class="pcard__img"><img src="${ensImg(e, 560, 400)}" alt="${esc(e.name)}" loading="lazy"></span><b>${esc(e.name)}</b><small>${esc(e.short)}</small></a>`).join("");
const stampCards = () => FORMATS.tampons.sizes.map((z, i) => ({ z, i })).sort((a, b) => a.z.w * a.z.h - b.z.w * b.z.h).map(({ z, i }) => { const [dim, nb] = z.hint.split(" · "); return `<a class="pcard pcard--stamp" href="format.html?p=tampons&t=${i}"><span class="pcard__img"><img src="${stampImg(z)}" alt="Tampon Trodat ${esc(z.label)}" loading="lazy"></span>${z.star ? '<em class="pcard__star">Le plus commandé</em>' : ""}<b>${esc(z.label)}</b><small>${esc(dim)}<br>${esc(nb || "")}</small><strong>${eur(z.price)} <i>HT</i></strong></a>`; }).join("");
