(function () {
  "use strict";
  /* Détection de domaine : mots-clés saisis -> domaine repéré (côté navigateur, rien n'est envoyé). */
  var rules = [
{ label: "Paysagisme & jardin", kw: ["paysagiste", "paysager", "jardin", "jardinier", "jardinage", "pelouse", "gazon", "tonte", "haie", "taille de haie", "élagage", "élagueur", "abattage", "arbre", "plantation", "clôture", "arrosage automatique", "potager", "engazonnement", "aménagement extérieur", "espaces verts", "massif", "tailler"] },
{ label: "Piscine & spa", kw: ["piscine", "piscinier", "construction de piscine", "construire une piscine", "spa", "jacuzzi", "bain nordique", "sauna", "hammam", "bassin", "liner", "margelle", "couverture de piscine", "abri de piscine", "pool house"] },
{ label: "Chauffage, poêle & climatisation", kw: ["poêle", "poêle à bois", "poêle à granulés", "cheminée", "insert", "chaudière", "chauffage", "chauffagiste", "radiateur", "pompe à chaleur", "climatisation", "clim", "ramonage", "conduit de fumée", "tubage", "chauffe-eau", "plancher chauffant", "ventilation", "vmc"] },
{ label: "Plomberie", kw: ["plombier", "plomberie", "fuite", "canalisation", "débouchage", "robinet", "wc", "évier", "ballon d’eau chaude", "tuyauterie", "évacuation", "fuite d’eau", "adoucisseur"] },
{ label: "Électricité & énergie solaire", kw: ["électricien", "électricité", "tableau électrique", "prise", "interrupteur", "luminaire", "panne de courant", "mise aux normes électriques", "borne de recharge", "domotique", "éclairage", "câblage", "photovoltaïque", "panneaux solaires", "solaire", "autoconsommation", "onduleur"] },
{ label: "Toiture & charpente", kw: ["toiture", "toit", "couvreur", "tuile", "ardoise", "charpente", "charpentier", "zinguerie", "gouttière", "velux", "fenêtre de toit", "démoussage", "étanchéité", "combles", "isolation des combles"] },
{ label: "Menuiserie & ouvertures", kw: ["menuiserie", "menuisier", "fenêtre", "porte", "porte d’entrée", "volet", "volet roulant", "store", "véranda", "pergola", "portail", "garde-corps", "escalier", "dressing", "placard", "bardage"] },
{ label: "Rénovation & travaux", kw: ["rénovation", "rénover", "travaux", "peinture", "peintre", "plâtre", "plâtrier", "carrelage", "carreleur", "parquet", "salle de bain", "cuisine", "isolation", "placo", "cloison", "maçon", "maçonnerie", "extension", "agrandissement", "surélévation", "démolition", "ravalement", "façade", "dalle", "béton", "fondations"] },
{ label: "Construction & architecture", kw: ["construction", "construire", "maison neuve", "architecte", "maître d’œuvre", "plan de maison", "permis de construire", "constructeur", "ossature bois", "géomètre", "terrassement", "bureau d’études"] },
{ label: "Informatique & réseaux", kw: ["informatique", "it", "réseau", "serveur", "cybersécurité", "sécurité informatique", "cloud", "hébergement", "infogérance", "maintenance informatique", "dépannage informatique", "ordinateur", "parc informatique", "wifi", "logiciel", "erp", "crm", "sauvegarde", "dsi", "vpn", "messagerie", "microsoft 365", "téléphonie", "prestataire it", "helpdesk", "pc", "postes de travail"] },
{ label: "Création digitale & IA", kw: ["site", "site web", "site internet", "web", "application", "application mobile", "appli", "app", "ia", "intelligence artificielle", "automatisation", "automatiser", "chatbot", "seo", "référencement", "logo", "graphisme", "design", "landing page", "e-commerce", "boutique en ligne", "wordpress", "shopify", "réseaux sociaux", "community manager", "vidéo", "montage vidéo", "no-code", "zapier", "n8n", "marketing digital", "branding", "identité visuelle", "newsletter"] },
{ label: "Automobile & moto", kw: ["voiture", "auto", "automobile", "covering", "wrap", "detailing", "polish", "lavage voiture", "vitrage", "pare-brise", "carrosserie", "jante", "vitres teintées", "film teinté", "moto", "véhicule", "utilitaire", "camion", "traitement céramique", "rayure", "lustrage", "vidange", "pneu", "garagiste", "mécanique", "contrôle technique", "dépannage auto", "remorquage"] },
{ label: "Nettoyage & entretien", kw: ["nettoyage", "ménage", "entretien des locaux", "bureaux", "locaux", "vitres", "vitrerie", "désinfection", "moquette", "propreté", "conciergerie", "fin de chantier", "remise en état", "shampoing", "agent d’entretien", "nettoyer", "commerces", "entrepôt", "sanitaires", "poubelles", "haute pression"] },
{ label: "Juridique, comptabilité & administratif", kw: ["avocat", "notaire", "juriste", "divorce", "succession", "contrat", "litige", "prud’hommes", "bail", "huissier", "testament", "droit", "recours", "contentieux", "médiation", "création d’entreprise", "statuts", "expert-comptable", "comptabilité", "comptable", "bilan", "impôts", "déclaration", "fiscal", "démarches administratives"] },
{ label: "Finance & assurance", kw: ["courtier", "prêt", "crédit", "assurance", "mutuelle", "gestion de patrimoine", "placement", "retraite", "investissement", "rachat de crédit", "conseiller financier", "épargne"] },
{ label: "Immobilier", kw: ["agent immobilier", "vendre ma maison", "estimation", "location", "syndic", "chasseur immobilier", "diagnostic immobilier", "gestion locative", "achat immobilier", "immobilier", "appartement", "vente"] },
{ label: "Événementiel & restauration", kw: ["traiteur", "mariage", "photographe", "dj", "animation", "location de salle", "fête", "anniversaire", "décoration", "wedding planner", "food truck", "buffet", "cocktail", "séminaire", "vidéaste", "événement", "réception"] },
{ label: "Santé & bien-être", kw: ["coiffeur", "coiffure", "esthéticienne", "massage", "coach", "coaching", "naturopathe", "ostéopathe", "kiné", "kinésithérapeute", "diététicien", "psychologue", "yoga", "sophrologue", "maquillage", "manucure", "tatouage", "thérapeute", "bien-être", "relaxation"] },
{ label: "Cours & formation", kw: ["cours particuliers", "soutien scolaire", "formation", "tuteur", "professeur", "cours de langue", "anglais", "espagnol", "musique", "cours de guitare", "piano", "permis", "auto-école", "révisions", "cours"] },
{ label: "Déménagement & transport", kw: ["déménagement", "déménageur", "transport", "livraison", "garde-meuble", "monte-meuble", "débarras", "encombrants", "convoyage", "coursier"] },
{ label: "Animaux", kw: ["vétérinaire", "toilettage", "dressage", "pension canine", "éducateur canin", "garde d’animaux", "chien", "chat", "cheval", "animal"] },
{ label: "Sécurité & serrurerie", kw: ["serrurier", "serrurerie", "serrure", "alarme", "vidéosurveillance", "caméra", "porte blindée", "télésurveillance", "clés perdues", "coffre-fort", "sécurité"] },
{ label: "Garde d’enfants & aide à domicile", kw: ["baby-sitting", "babysitter", "nounou", "garde d’enfants", "aide à domicile", "aide à la personne", "auxiliaire de vie", "aide aux seniors", "assistante maternelle", "aide ménagère"] },
{ label: "Bricolage & réparations", kw: ["bricolage", "bricoleur", "réparation", "réparer", "montage de meubles", "petits travaux", "homme à tout faire", "ébéniste", "tapissier", "soudure", "soudeur", "ferronnier", "couturière", "retouche", "cordonnier"] },
{ label: "Communication & impression", kw: ["impression", "flyers", "communication", "publicité", "marketing", "rédacteur", "rédaction", "traduction", "traducteur", "affiche", "carte de visite", "imprimeur"] },
{ label: "Nuisibles & dératisation", kw: ["dératisation", "désinsectisation", "punaises de lit", "frelons", "nid de guêpes", "cafards", "souris", "rats", "termites", "nuisibles"] }
];
  var norm = function (s) {
    return String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, " ").trim();
  };
  var compiled = rules.map(function (r) {
    return { label: r.label, kws: r.kw.map(function (k) {
      var nk = norm(k);
      return { nk: nk, single: nk.indexOf(" ") === -1, re: new RegExp("\\b" + nk + "(s|x)?\\b") };
    }) };
  });
  function detect(text) {
    var t = norm(text);
    var toks = t ? t.split(" ") : [];
    var last = toks.length ? toks[toks.length - 1] : "";
    var typing = last.length >= 3 && !/\s$/.test(String(text || ""));
    var label = null, top = 0;
    compiled.forEach(function (r) {
      var n = 0;
      r.kws.forEach(function (k) {
        if (k.re.test(t) || (typing && k.single && k.nk.length > last.length && k.nk.indexOf(last) === 0)) n++;
      });
      if (n > top) { top = n; label = r.label; }
    });
    return label;
  }
  var $ = function (id) { return document.getElementById(id); };

  function setPill(label) {
    var pill = $("domain-pill"), out = $("domain-label");
    if (pill && out) { pill.hidden = !label; out.textContent = label || ""; }
  }

  /* Accueil + formulaire de demande : domaine repéré dès les premières lettres */
  var need = $("service") || $("f-service");
  if (need) {
    var params = new URLSearchParams(window.location.search);
    if ($("f-service") && params.get("besoin")) need.value = params.get("besoin");
    var upd = function () {
      var l = detect(need.value);
      setPill(l);
      var h = $("f-domaine"); if (h) h.value = l || "";
    };
    need.addEventListener("input", upd);
    upd();
  }
  Array.prototype.forEach.call(document.querySelectorAll("[data-fill]"), function (b) {
    b.addEventListener("click", function () {
      var t = $("f-service"); if (!t) return;
      t.value = b.getAttribute("data-fill");
      t.dispatchEvent(new Event("input", { bubbles: true }));
      t.focus();
    });
  });

  /* Expose la détection de domaine aux autres scripts (page Demandes) */
  window.BC = { detect: detect, labels: rules.map(function (r) { return r.label; }) };

  /* Autocomplétion des villes (API publique geo.api.gouv.fr : seul le texte tapé dans le champ ville est envoyé) */
  var GEO = "https://geo.api.gouv.fr/communes";
  function villeAuto(input, list, keep, onPick) {
    var timer = null, last = "";
    input.addEventListener("input", function () {
      var m = /^(.+?)\s\((\d{5})\)$/.exec(input.value.trim());
      if (m) { if (!keep) input.value = m[1]; if (onPick) onPick(m[2]); return; }
      var q = input.value.trim();
      if (q.length < 2 || q === last) return;
      last = q; clearTimeout(timer);
      timer = setTimeout(function () {
        var url = GEO + "?fields=nom,codesPostaux&limit=8&" + (/^\d{5}$/.test(q) ? "codePostal=" + q : "boost=population&nom=" + encodeURIComponent(q));
        fetch(url).then(function (r) { return r.json(); }).then(function (arr) {
          list.textContent = "";
          (arr || []).forEach(function (c) {
            (c.codesPostaux || []).slice(0, 6).forEach(function (cp) {
              var o = document.createElement("option"); o.value = c.nom + " (" + cp + ")"; list.appendChild(o);
            });
          });
        }).catch(function () {});
      }, 200);
    });
  }
  window.BC.villeAuto = villeAuto;
  if ($("f-ville") && $("villes-fr")) villeAuto($("f-ville"), $("villes-fr"), false, function (cp) { $("f-cp").value = cp; });
  if ($("flt-ville") && $("villes")) villeAuto($("flt-ville"), $("villes"), true);

  /* En savoir plus : simulateur de prix d'un lead (mêmes règles que le serveur : base x coefficient, dizaine, minimum 20 €) */
  var PRICES = {"Paysagisme & jardin": 30, "Piscine & spa": 60, "Chauffage, poêle & climatisation": 50, "Plomberie": 40, "Électricité & énergie solaire": 50, "Toiture & charpente": 50, "Menuiserie & ouvertures": 40, "Rénovation & travaux": 50, "Construction & architecture": 50, "Informatique & réseaux": 30, "Création digitale & IA": 30, "Automobile & moto": 30, "Nettoyage & entretien": 20, "Juridique, comptabilité & administratif": 40, "Finance & assurance": 30, "Immobilier": 40, "Événementiel & restauration": 30, "Santé & bien-être": 20, "Cours & formation": 20, "Déménagement & transport": 30, "Animaux": 20, "Sécurité & serrurerie": 40, "Garde d’enfants & aide à domicile": 20, "Bricolage & réparations": 20, "Communication & impression": 30, "Nuisibles & dératisation": 30};
  var COEF = { "Moins de 500 €": 0.6, "500 € – 2 000 €": 1, "2 000 € – 5 000 €": 1.5, "5 000 € – 10 000 €": 2, "Plus de 10 000 €": 3 };
  var simD = $("sim-domaine");
  if (simD) {
    var simB = $("sim-budget");
    var updS = function () {
      var raw = simD.value.trim();
      var l = !raw ? null : (PRICES[raw] !== undefined ? raw : detect(raw));
      $("sim-label").textContent = l || "Domaine non reconnu";
      $("sim-prix").textContent = l ? Math.max(20, Math.round(PRICES[l] * (COEF[simB.value] || 1) / 10) * 10) + " €" : "–";
    };
    simD.addEventListener("input", updS); simB.addEventListener("change", updS); updS();
  }

  /* Accueil : onglets "comment ça marche" */
  var tabs = document.querySelectorAll("[data-tab]");
  Array.prototype.forEach.call(tabs, function (b) {
    b.addEventListener("click", function () {
      var k = b.getAttribute("data-tab");
      Array.prototype.forEach.call(tabs, function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
      Array.prototype.forEach.call(document.querySelectorAll("[data-steps]"), function (s) { s.hidden = s.getAttribute("data-steps") !== k; });
    });
  });

  /* En savoir plus : particulier / entreprise (lien direct : en-savoir-plus.html#entreprise) */
  var whoBtns = document.querySelectorAll("[data-who]");
  if (whoBtns.length) {
    var show = function (k) {
      Array.prototype.forEach.call(whoBtns, function (x) { x.setAttribute("aria-pressed", x.getAttribute("data-who") === k ? "true" : "false"); });
      $("who-part").hidden = k !== "part"; $("who-ent").hidden = k !== "ent";
    };
    Array.prototype.forEach.call(whoBtns, function (b) {
      b.addEventListener("click", function () {
        var k = b.getAttribute("data-who"); show(k);
        try { history.replaceState(null, "", k === "ent" ? "#entreprise" : window.location.pathname); } catch (e) {}
      });
    });
    var fromHash = function () { show(window.location.hash === "#entreprise" ? "ent" : "part"); };
    window.addEventListener("hashchange", fromHash);
    fromHash();
  }
})();
