(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var BC = window.BC, liste = $("liste"), etat = $("etat"), achat = $("achat"), choix = null;
  var el = function (tag, css, text) { var e = document.createElement(tag); if (css) e.style.cssText = css; if (text != null) e.textContent = text; return e; };
  var DATE = function (iso) { try { return new Date(iso + "T12:00:00").toLocaleDateString("fr-FR"); } catch (e) { return iso; } };
  var TAG = "padding: 4px 12px; border-radius: 999px; font-size: 14px; font-weight: 600; background: ";

  function distText(d) { return d.distance === null || d.distance === undefined ? "Distance : indiquez votre ville" : (d.distance < 3 ? "À moins de 3 km" : "À " + d.distance + " km"); }

  function carte(d) {
    var c = el("article", "padding: 28px; border-radius: 24px; background: #FFFFFF; box-shadow: 0 8px 28px rgba(18,33,29,0.07); display: flex; flex-wrap: wrap; gap: 20px; align-items: center; justify-content: space-between");
    var g = el("div", "flex: 1 1 420px; min-width: 0");
    var tags = el("div", "display: flex; flex-wrap: wrap; gap: 8px; align-items: center");
    [[d.domaine, "#DCEBE4; color: #0B5D4B"], ["Département " + d.departement, "#F6F3EC; color: #3C4B46"], [distText(d), "#FFF1C2; color: #12211D"], [d.budget, "#F6F3EC; color: #3C4B46"], [d.quand, "#F6F3EC; color: #3C4B46"]]
      .forEach(function (t) { tags.appendChild(el("span", TAG + t[1], t[0])); });
    g.appendChild(tags);
    g.appendChild(el("p", "margin: 12px 0 0; font-size: 17px", d.resume));
    g.appendChild(el("p", "margin: 8px 0 0; font-size: 14px; color: #4B5A55", "Demande du " + DATE(d.date) + " · " + d.places + " place" + (d.places > 1 ? "s" : "") + " restante" + (d.places > 1 ? "s" : "") + " sur 2 · coordonnées masquées"));
    var a = el("div", "flex: 0 0 auto");
    var b = el("button", "min-height: 52px; padding: 0 24px; border: 0; border-radius: 999px; background: #0B5D4B; color: #FFFFFF; font: inherit; font-weight: 700; font-size: 16px; cursor: pointer", "Obtenir les coordonnées · " + d.prix + " €");
    b.type = "button";
    b.addEventListener("click", function () {
      choix = d;
      $("achat-resume").textContent = d.domaine + " · département " + d.departement + " · " + d.budget + " · " + d.prix + " €";
      $("achat-erreur").textContent = ""; $("payer").disabled = false;
      achat.hidden = false; $("a-email").focus();
    });
    a.appendChild(b); c.appendChild(g); c.appendChild(a);
    return c;
  }

  function archivee(d) {
    var c = el("article", "padding: 20px 24px; border-radius: 20px; background: #EEEAE0; color: #4B5A55; display: flex; flex-wrap: wrap; gap: 12px; align-items: center; justify-content: space-between");
    var g = el("div", "flex: 1 1 360px; min-width: 0");
    var s = el("strong", null, d.domaine); g.appendChild(s);
    g.appendChild(document.createTextNode(" · Département " + d.departement + " · demande du " + DATE(d.date)));
    g.appendChild(el("p", "margin: 6px 0 0; font-size: 15px", d.resume));
    c.appendChild(g); c.appendChild(el("span", "padding: 6px 14px; border-radius: 999px; background: #D9D3C5; color: #3C4B46; font-weight: 600; font-size: 14px", "Archivée · 2 paiements reçus"));
    return c;
  }

  /* Domaine saisi : libellé exact de la liste, sinon domaine repéré dans le texte */
  function domaine() {
    var raw = $("flt-domaine").value.trim(), pill = $("domain-pill");
    var l = !raw ? "" : (BC.labels.indexOf(raw) >= 0 ? raw : (BC.detect(raw) || ""));
    pill.hidden = !l; $("domain-label").textContent = l;
    return { raw: raw, label: l };
  }

  function charger() {
    var d = domaine();
    liste.textContent = ""; $("archives").hidden = true; $("archives-liste").textContent = "";
    if (d.raw && !d.label) { etat.textContent = "Domaine non reconnu : précisez votre activité pour voir les demandes."; return; }
    var q = new URLSearchParams();
    if (d.label) q.set("domaine", d.label);
    if ($("flt-ville").value.trim()) { q.set("ville", $("flt-ville").value.trim()); q.set("km", $("flt-km").value); }
    etat.textContent = "Recherche en cours…";
    fetch("/api/demandes?" + q.toString()).then(function (r) { return r.json(); }).then(function (j) {
      if (j.error) { etat.textContent = j.error; return; }
      var n = j.demandes.length;
      etat.textContent = n === 0
        ? "Aucune demande qualifiée disponible pour le moment avec ces critères. Élargissez la distance ou revenez bientôt."
        : n + " demande" + (n > 1 ? "s" : "") + (n > 1 ? " qualifiées disponibles" : " qualifiée disponible") + " : vous payez en sachant " + (n > 1 ? "qu’elles existent." : "qu’elle existe.");
      j.demandes.forEach(function (x) { liste.appendChild(carte(x)); });
      if (j.archivees && j.archivees.length) { $("archives").hidden = false; j.archivees.forEach(function (x) { $("archives-liste").appendChild(archivee(x)); }); }
    }).catch(function () { etat.textContent = "Impossible de charger les demandes pour le moment. Réessayez dans un instant."; });
  }

  $("filtres").addEventListener("submit", function (e) { e.preventDefault(); charger(); });
  $("flt-domaine").addEventListener("input", domaine);
  $("annuler").addEventListener("click", function () { achat.hidden = true; choix = null; });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !achat.hidden) { achat.hidden = true; choix = null; } });
  $("achat-form").addEventListener("submit", function (e) {
    e.preventDefault();
    if (!choix) return;
    var btn = $("payer"); btn.disabled = true; $("achat-erreur").textContent = "";
    fetch("/api/acheter", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({
      leadId: choix.id, email: $("a-email").value.trim(), telephone: $("a-tel").value.trim(), siret: $("a-siret").value.replace(/\s/g, ""),
      entreprise: $("a-entreprise").value.trim(), accept: $("a-accept").checked }) })
      .then(function (r) { return r.json().then(function (j) { return { ok: r.ok, j: j }; }); })
      .then(function (x) {
        if (x.ok && x.j.url) { window.location.href = x.j.url; return; }
        $("achat-erreur").textContent = x.j.error || "Une erreur est survenue.";
        btn.disabled = false; if (x.j.error && /plus disponible/.test(x.j.error)) { achat.hidden = true; charger(); }
      })
      .catch(function () { $("achat-erreur").textContent = "Connexion impossible. Réessayez."; btn.disabled = false; });
  });
  if (new URLSearchParams(location.search).get("annule")) etat.textContent = "Paiement annulé : aucune somme n’a été débitée.";
  else charger();
})();
