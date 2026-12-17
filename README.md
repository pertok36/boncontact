# Leboncontact — site statique

Site HTML/CSS/JS sans étape de build, prêt pour GitHub + Netlify.

## Mise en ligne
1. Créez un dépôt GitHub vide, puis envoyez le contenu de ce dossier à la racine du dépôt.
2. Netlify → *Add new site* → *Import an existing project* → choisissez le dépôt.
3. Réglages : *Build command* vide, *Publish directory* `.` (déjà dans `netlify.toml`). Déployez.
4. Après le premier déploiement : *Forms* doit lister `demande`.
5. *Forms → Settings & notifications → Form notifications* : ajoutez une notification e-mail (facultatif : vous recevez déjà un e-mail via `ADMIN_EMAIL`).
6. Domaine : *Domain management* → ajoutez votre domaine ; le HTTPS est activé automatiquement.

## Où voir les demandes
Netlify → *Forms* → `demande` (particuliers). Il n’y a plus de formulaire professionnel : les professionnels ne créent pas de profil, ils paient la demande qu’ils choisissent. Export CSV possible. Anti-spam : champ piège `bot-field` (honeypot) ; vous pouvez activer reCAPTCHA dans Netlify si besoin.

## À compléter avant la mise en ligne publique
Les passages surlignés `[entre crochets]` dans `mentions-legales.html`, `cgu.html`, `confidentialite.html` et sous le formulaire (raison sociale, adresse, e-mail/DPO, durées de conservation, médiateur, tribunal…). Faites relire l’ensemble par un avocat.
Cherchez `[` dans les fichiers HTML pour les retrouver.

## Achat automatique des demandes (page « Demandes »)
Fonctionnement : une demande de particulier arrive par le formulaire → elle est contrôlée automatiquement (besoin d’au moins 15 caractères, domaine reconnu, code postal valide, e-mail ET téléphone valides, budget parmi les 5 fourchettes, échéance parmi les 4 choix, consentement) et stockée → elle apparaît **sans coordonnées** sur `demandes.html` et `espace-pro.html` si elle est qualifiée (filtres : activité, ville, distance ; tri du plus proche au plus lointain) → le professionnel choisit sa demande, saisit e-mail, téléphone, SIRET et entreprise ; le SIRET est contrôlé (clé de Luhn + annuaire public des entreprises) ; il paie par carte (Stripe) → les coordonnées lui sont envoyées par e-mail. Deux professionnels maximum par demande ; si la demande n’est plus disponible au moment du paiement, le paiement est remboursé automatiquement.

À configurer une seule fois (Netlify → Project configuration → Environment variables) :
- `STRIPE_SECRET_KEY` : clé secrète Stripe (commencez par `sk_test_...` pour tester).
- `STRIPE_WEBHOOK_SECRET` : dans Stripe → Développeurs → Webhooks, ajoutez le point de terminaison `https://VOTRE-SITE/api/stripe-webhook` avec les événements `checkout.session.completed` et `checkout.session.expired`, puis copiez le « secret de signature » (`whsec_...`).
- `RESEND_API_KEY` et `MAIL_FROM` : compte Resend (envoi des e-mails) et adresse expéditrice vérifiée (ex. `Leboncontact <contact@votre-domaine.fr>`).
- `ADMIN_EMAIL` : votre adresse, pour être prévenu de chaque demande reçue et de chaque vente.
- `SITE_URL` (facultatif) : adresse du site si vous utilisez un domaine personnalisé.

**Prix** : calculé côté serveur (`netlify/lib/core.mjs`, fonction `priceFor`) = prix de base du domaine × coefficient du budget, arrondi à la dizaine, minimum 20 € ; le même calcul sert à l’affichage et au montant Stripe. Prix nets (TVA non applicable, art. 293 B du CGI) : à adapter si votre régime change.

**Archivage** : une demande qui a reçu 2 paiements disparaît de la liste et apparaît dans « Demandes archivées ».

**Suppression automatique** : une tâche quotidienne (`netlify/functions/purge.mjs`) efface les demandes 6 mois après leur date. Elle ne s’exécute que sur le site déployé sur Netlify. Le journal des ventes ne contient aucune donnée du client.

**Services publics utilisés (sans clé)** : `geo.api.gouv.fr` (villes, distance) et `recherche-entreprises.api.gouv.fr` (contrôle du SIRET). Si l’annuaire est injoignable, l’achat n’est pas bloqué et un contrôle manuel vous est signalé par e-mail. Ces appels n’ont pas pu être testés en conditions réelles depuis l’environnement de préparation : vérifiez-les après le premier déploiement.

Test : en mode test Stripe, carte `4242 4242 4242 4242`, date future, CVC quelconque. Les tests de la logique se lancent avec `node tests/test.mjs`.

## Fichiers
- `index.html`, `demande.html`, `en-savoir-plus.html`, `demandes.html`, `espace-pro.html` : les pages (Demandes et Espace pro affichent la même liste filtrable)
- `merci.html` : confirmation après envoi d’une demande
- `mentions-legales.html`, `cgu.html`, `confidentialite.html` : pages légales
- `site.css`, `site.js` : styles et scripts (détection du domaine, onglets, villes, simulateur de prix)
- `netlify.toml` : réglages Netlify et en-têtes de sécurité
- `demandes.html`, `demandes.js`, `achat-confirme.html` : page des demandes et achat
- `netlify/functions`, `netlify/lib` : fonctions serveur (stockage, liste, paiement Stripe, livraison par e-mail)
- `package.json` : dépendance des fonctions (installée par Netlify)

## Référencement (SEO)

Ce qui est déjà en place : titres et descriptions uniques, balise canonique, Open Graph / Twitter (image de partage `og-image.png`), données structurées (Organization, WebSite, BreadcrumbList, Service, FAQPage), `sitemap.xml`, `robots.txt`, un seul titre H1 par page, 26 pages « Trouver un pro » (une par domaine) reliées entre elles, une page « Tous les domaines », pages techniques en `noindex` (merci, paiement, 404) et page `demandes.html` pointant vers `espace-pro.html` (même contenu).

À faire une fois le site en ligne :
1. **Adresse du site** : les balises canoniques et le plan du site utilisent l’adresse définie dans `prod_src/build2.py` (variable `SITE`, par défaut `https://boncontact.netlify.app`). Si vous changez le nom du site Netlify ou prenez un nom de domaine, régénérez le site avec `BC_SITE=https://votre-adresse python3 prod_src/build2.py` (ou demandez-le), sinon les balises pointeront vers l’ancienne adresse.
2. **Google Search Console** (search.google.com/search-console) : ajoutez le site, puis « Sitemaps » → envoyez `sitemap.xml`. Faites de même sur Bing Webmaster Tools.
3. **Nom de domaine personnalisé** (Netlify → Domain management) : recommandé pour la crédibilité et le référencement.
4. Les résultats prennent des semaines. Ce qui compte ensuite : du contenu utile (guides, conseils par métier), des liens depuis d’autres sites (annuaires, partenaires, réseaux sociaux) et de vrais avis clients.
