/* =========================================================
   PORTFOLIO CYBERSÉCURITÉ — script
   Toutes vos informations sont dans la partie « DONNÉES ».
   Une valeur laissée vide ("") n'est pas affichée.
   ========================================================= */
{

/* ======================= DONNÉES ======================= */

const MOI = {
  prenom: "Zakaria",
  nom: "Bousihmad",
  statut: "Stage dès le 5 avril 2027",
  email: "zakaria.bousihmad1@gmail.com",
};

// Fiche d'identité (section Profil) — une ligne vide ("") n'est pas affichée
const IDENTITE = [
  ["Formation", "BUT Informatique, 2e année (2025 - 2028)"],
  ["Établissement", "IUT de Montpellier-Sète"],
  ["Parcours", "DACS (spécialité cybersécurité)"],
  ["Stage recherché", "Systèmes, cybersécurité et réseaux, 8 à 10 semaines à partir du 5 avril 2027"],
  ["Ville", "Montpellier"],
  ["Mobilité", "Permis B, véhiculé"],
  ["Langues", "Français, anglais (B2)"],
  ["Objectif", "École d'ingénieur, spécialisation cybersécurité"],
];

// Qualités (savoir-être du CV)
const TRAITS = ["Rigoureux", "Curieux", "Esprit d'équipe"];

const INTERETS = ["Cybersécurité", "CTF (IUT et Root Me)", "Durcissement Linux", "Tests d'intrusion", "Détection du phishing", "Veille cybersécurité"];

// Compétences techniques : [titre, icône, éléments]
const OUTILS = [
  ["Systèmes", "server", ["Linux (Ubuntu)", "Kali Linux", "Machines virtuelles (VirtualBox)"]],
  ["Réseau", "network", ["Adressage IP et sous-réseaux", "DHCP", "DNS", "Wi-Fi WPA2"]],
  ["Sécurité", "shield", ["SSH par clé", "Pare-feu UFW", "Fail2ban", "Nmap", "Wireshark", "Analyse de logs", "CTF"]],
  ["Développement", "code", ["Java (POO, JavaFX, tests)", "C", "HTML / CSS", "PHP"]],
  ["Bases de données", "badge", ["SQL (Oracle)", "Modélisation", "Contraintes d'intégrité"]],
  ["Outils et équipe", "team", ["Git", "GitLab", "GitHub", "IntelliJ", "Trello"]],
];

// Frise du parcours
const PARCOURS = [
  { quand: "2025 · Lycée Jean Mermoz", titre: "Bac général, mention Bien", texte: "Spécialités mathématiques et NSI : premiers programmes en Python, algorithmes et bases de SQL." },
  { quand: "2025 - 2026 · BUT 1", titre: "IUT de Montpellier-Sète", texte: "Développer en Java, concevoir une base de données Oracle, installer un poste Linux, concevoir le réseau d'un espace de coworking." },
  { quand: "2026 - 2027 · BUT 2 en cours", titre: "Parcours DACS", texte: "Spécialité cybersécurité : sécuriser des systèmes, déployer des services réseau, protéger les données d'une application." },
];

// Réalisations — type : "perso" (projet personnel) ou "academique" (projet IUT)
const PROJETS = [
  { type: "academique", icone: "lock", titre: "SAE 3.01 : déchiffrement ElGamal", cadre: "BUT 2 · équipe", statut: "En cours",
    role: "Je réalise le déchiffrement ElGamal et la gestion des mots de passe selon la méthode exigée par le client.",
    outils: "Java, cryptographie, GitHub, Trello, tests",
    preuves: "Tableau Trello, commits sur ma branche GitHub, jeu de tests." },
  { type: "academique", icone: "network", titre: "SAE 2.03 : réseau d'un espace de coworking", cadre: "BUT 1 · équipe de 4", statut: "Terminé",
    role: "Conception du réseau de 20 postes : schéma, choix des switchs et du routeur, plan d'adressage en quatre sous-réseaux, services (DHCP, DNS, HTTP/HTTPS, SMTP/IMAP, Wi-Fi WPA2) et onduleur.",
    outils: "Schéma réseau, sous-réseaux, DHCP, DNS, Wi-Fi WPA2, comparatifs Nginx / Apache / Caddy et PostgreSQL / MySQL / MariaDB",
    preuves: "Dossier technique livré en 3 jalons, schéma réseau, plan d'adressage, soutenance. Projet de conception, sans déploiement réel." },
  { type: "academique", icone: "badge", titre: "SAE 2.04 : base de données Oracle", cadre: "BUT 1 · équipe", statut: "Terminé",
    role: "Modélisation d'une base de 19 tables à partir de fichiers CSV incohérents (683 étudiants, 42 653 notes) et mise en place des contraintes d'intégrité.",
    outils: "Oracle SQL, modèle entité-association, clés primaires et étrangères, contraintes CHECK",
    preuves: "Schéma relationnel, scripts d'insertion et requêtes de vérification." },
  { type: "academique", icone: "server", titre: "SAE 1.03 : poste de travail Linux", cadre: "BUT 1", statut: "Terminé",
    role: "Comparaison dual-boot et machine virtuelle, installation d'Ubuntu sous VirtualBox et configuration de l'environnement de développement en ligne de commande.",
    outils: "Ubuntu, VirtualBox, terminal, JDK, IntelliJ",
    preuves: "Rapport de comparaison et captures de l'installation." },
  { type: "academique", icone: "code", titre: "Jeu Dominion en Java", cadre: "BUT 1 · équipe", statut: "Terminé",
    role: "Développement du jeu de cartes en équipe, avec une interface JavaFX et des tests unitaires.",
    outils: "Java, POO, JavaFX, tests unitaires, GitLab",
    preuves: "Dépôt GitLab, historique des commits, captures du jeu." },
  { type: "academique", icone: "code", titre: "Blackjack en Java", cadre: "BUT 1", statut: "Terminé",
    role: "Jeu de Blackjack avec les règles complètes et un croupier qui joue seul.",
    outils: "Java, POO",
    preuves: "Code source et captures d'une partie." },
  { type: "perso", icone: "server", titre: "Home lab cybersécurité", cadre: "Projet personnel", statut: "En cours",
    role: "Un serveur Ubuntu en machine virtuelle que je durcis moi-même, puis que j'attaque depuis Kali pour vérifier sa sécurité.",
    outils: "Ubuntu (VM), SSH par clé, pare-feu UFW, Fail2ban, Kali, Nmap, Wireshark, analyse de logs",
    preuves: "Configurations, rapports Nmap, extraits de logs et captures Wireshark anonymisés." },
  { type: "perso", icone: "hook", titre: "Analyseur anti-phishing", cadre: "Projet personnel", statut: "En cours",
    role: "Conception et développement en Java d'un analyseur de liens et d'e-mails suspects.",
    outils: "Java, règles de détection, score de risque, tests",
    preuves: "Dépôt GitHub, captures des tests, tableau des résultats." },
  { type: "perso", icone: "shield", titre: "Challenges CTF", cadre: "IUT et Root Me", statut: "Plusieurs participations",
    role: "Participation à plusieurs CTF, à l'IUT et sur Root Me, pour m'entraîner à trouver et exploiter des failles dans un cadre légal.",
    outils: "Kali Linux, Wireshark, analyse de fichiers et de trafic",
    preuves: "Profil Root Me." },
];

// Portfolio d'apprentissage : les 3 compétences
const COMPETENCES = [
  { nom: "Administrer", niveau: "Niveau 2 · Déployer des services dans une architecture réseau",
    ac: ["AC3 Sécuriser les services et données d'un système", "CE3.01 Sécuriser le SI", "CE3.03 Normes et bonnes pratiques"],
    projet: "Home lab",
    phrase: "je suis capable de <strong>sécuriser</strong> un serveur Linux et ses services réseau, en appliquant les bonnes pratiques de durcissement sur Ubuntu.",
    etapes: [
      ["Contexte", "Projet personnel sur un serveur Ubuntu en machine virtuelle, mené pour préparer mes entretiens de stage."],
      ["Méthode", "Authentification SSH par clé uniquement, pare-feu UFW n'ouvrant que les ports nécessaires, Fail2ban contre les tentatives répétées."],
      ["Vérification", "Tests d'intrusion sur mon serveur depuis Kali avec Nmap, puis analyse des logs et du trafic avec Wireshark."],
      ["Base acquise en BUT 1", "La SAE 2.03 m'a appris à penser un réseau entier : sous-réseaux, DHCP, DNS et Wi-Fi WPA2."] ] },
  { nom: "Gérer", niveau: "Niveau 2 · Optimiser une base de données et mettre en œuvre la sécurité",
    ac: ["AC2 Assurer la confidentialité des données", "CE4.01 Protection des données personnelles", "CE4.02 Cohérence et qualité"],
    projet: "SAE 3.01",
    phrase: "je suis capable de <strong>protéger</strong> la confidentialité des données d'une application, en mettant en œuvre le déchiffrement ElGamal et la gestion sécurisée des mots de passe, dans un projet d'équipe avec un client.",
    etapes: [
      ["Contexte", "Projet d'équipe suivi sur Trello ; le client impose pour les mots de passe la méthode vue en TD."],
      ["Méthode", "Je prends en charge le déchiffrement, sur ma propre branche GitHub, vérifié par un jeu de tests."],
      ["Contribution personnelle", "J'ai écrit la partie déchiffrement ElGamal ; le chiffrement est réalisé par un autre membre de l'équipe."],
      ["Cohérence des données", "En SAE 2.04, j'ai garanti l'intégrité d'une base Oracle de 19 tables avec des clés et des contraintes CHECK."] ] },
  { nom: "Optimiser", niveau: "Niveau 2 · Sélectionner les algorithmes adéquats",
    ac: ["AC2 Techniques algorithmiques adaptées", "AC3 Sécurisation des données et du code", "CE2.02 · CE2.03 · CE2.04"],
    projet: "Analyseur anti-phishing",
    phrase: "je suis capable de <strong>concevoir</strong> un analyseur de liens suspects en Java, en <strong>justifiant</strong> chaque règle de détection et en <strong>validant</strong> les résultats sur un jeu d'exemples.",
    etapes: [
      ["Choix algorithmiques", "Recenser les indices (domaine trompeur, IP, lien raccourci, urgence), un ensemble de domaines de confiance pour une recherche rapide, un score par indice."],
      ["Sécurisation du code", "Valider les entrées, ne jamais suivre les liens analysés, gérer les exceptions sans exposer de données."],
      ["Validation", "Tester chaque règle sur des exemples de liens légitimes et frauduleux avant de l'ajouter."],
      ["Limites", "Les règles sont statiques : par sécurité, l'analyseur ne visite jamais la page ciblée."] ] },
];

// Liens de contact : [nom, texte affiché, adresse du lien]
const LIENS = [
  ["E-mail", MOI.email, "mailto:" + MOI.email],
  ["LinkedIn", "linkedin.com/in/zakaria-b-7323ab3aa", "https://www.linkedin.com/in/zakaria-b-7323ab3aa"],
  ["GitHub", "github.com/kira9170", "https://github.com/kira9170"],
  ["Root Me", "Participation à plusieurs CTF", ""],
  ["Ville", "Montpellier · permis B, véhiculé", ""],
];

/* ===================== FIN DES DONNÉES ===================== */


const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const val = (v, txt = "à compléter") => v ? esc(v) : `<span class="todo">${txt}</span>`;
const calme = matchMedia("(prefers-reduced-motion: reduce)").matches;

const ICONES = {
  code: '<path d="M16 14l-8 10 8 10M32 14l8 10-8 10M27 10l-6 28"/>',
  server: '<rect x="8" y="7" width="32" height="13" rx="3"/><rect x="8" y="27" width="32" height="13" rx="3"/><path d="M22 13.5h12M22 33.5h12"/><circle cx="15" cy="13.5" r="1.5"/><circle cx="15" cy="33.5" r="1.5"/>',
  shield: '<path d="M24 5l16 6v11c0 10-7 18-16 21C15 40 8 32 8 22V11z"/><path d="M17 24l5 5 9-10"/>',
  team: '<circle cx="17" cy="17" r="6"/><circle cx="33" cy="19" r="5"/><path d="M6 39c1-7 6-11 11-11s10 4 11 11M28 38c1-5 4-8 8-8s7 3 7 8"/>',
  badge: '<circle cx="24" cy="19" r="11"/><path d="M17 28l-3 14 10-5 10 5-3-14"/>',
  book: '<path d="M8 10h13a4 4 0 0 1 3 3v27a4 4 0 0 0-3-3H8zM40 10H27a4 4 0 0 0-3 3v27a4 4 0 0 1 3-3h13z"/>',
  network: '<rect x="19" y="5" width="10" height="9" rx="2"/><rect x="5" y="34" width="10" height="9" rx="2"/><rect x="19" y="34" width="10" height="9" rx="2"/><rect x="33" y="34" width="10" height="9" rx="2"/><path d="M24 14v20M10 34v-8h28v8"/>',
  lock: '<rect x="10" y="21" width="28" height="20" rx="4"/><path d="M16 21v-6a8 8 0 0 1 16 0v6M24 28v6"/>',
  hook: '<rect x="6" y="11" width="36" height="25" rx="3"/><path d="M6 13l18 13 18-13"/><path d="M34 26v10a5 5 0 0 1-10 0" stroke="#ff4d6d"/>',
  game: '<rect x="5" y="15" width="38" height="20" rx="10"/><path d="M14 21v8M10 25h8"/><circle cx="31" cy="23" r="1.8"/><circle cx="36" cy="27" r="1.8"/>',
};
const icone = n => `<svg viewBox="0 0 48 48" fill="none" stroke="#1f5eff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${ICONES[n]}</svg>`;

/* --- Identité --- */
const nomComplet = `${MOI.prenom} ${MOI.nom}`;
["nav-nom", "hero-nom", "pied-nom"].forEach(id => $(id).textContent = nomComplet);
$("initiales").textContent = (MOI.prenom[0] || "") + (MOI.nom[0] || "");
$("statut").textContent = MOI.statut;
$("annee").textContent = new Date().getFullYear();

$("identite").innerHTML =
  `<dt>Nom</dt><dd>${esc(nomComplet)}</dd>` +
  IDENTITE.filter(([, v]) => v).map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join("");
$("traits").innerHTML = TRAITS.filter(Boolean).map(t => `<span class="chip">${esc(t)}</span>`).join("");
$("interets").innerHTML = INTERETS.filter(Boolean).map(t => `<span class="chip c">${esc(t)}</span>`).join("");

/* --- Compétences techniques --- */
$("outils-grille").innerHTML = OUTILS.map(([titre, ic, items]) => `
  <div class="card">
    <h3>${icone(ic)}${esc(titre)}</h3>
    <div class="chips">${items.filter(Boolean).map(i => `<span class="chip">${esc(i)}</span>`).join("")}</div>
  </div>`).join("");

/* --- Parcours --- */
$("frise").innerHTML = PARCOURS.map(p => `
  <li><small>${esc(p.quand)}</small>
    <h3>${esc(p.titre)}</h3>
    <p>${esc(p.texte)}</p></li>`).join("");

/* --- Réalisations --- */
const carteProjet = p => `
  <article class="card proj">
    <div class="head"><div class="ico">${icone(p.icone)}</div><h3>${esc(p.titre)}</h3></div>
    <div class="meta"><span class="tag">${esc(p.cadre)}</span><span class="tag w">${esc(p.statut)}</span></div>
    <dl>
      <dt>Mon rôle</dt><dd>${esc(p.role)}</dd>
      <dt>Outils</dt><dd>${esc(p.outils)}</dd>
      <dt>Preuves</dt><dd>${esc(p.preuves)}</dd>
    </dl>
    ${p.lien ? `<a href="${esc(p.lien)}" target="_blank" rel="noopener">Voir le projet</a>` : ""}
  </article>`;
$("projets-academiques").innerHTML = PROJETS.filter(p => p.type === "academique").map(carteProjet).join("");
$("projets-perso").innerHTML = PROJETS.filter(p => p.type === "perso").map(carteProjet).join("");

/* --- Portfolio d'apprentissage (onglets) --- */
function afficherCompetence(i) {
  const c = COMPETENCES[i];
  document.querySelectorAll("#onglets button").forEach((b, j) => b.setAttribute("aria-selected", j === i));
  $("competence").innerHTML = `
    <article class="skill" role="tabpanel">
      <div>
        <div class="lvl">${esc(c.niveau)}</div>
        <h3>${esc(c.nom)}</h3>
        <div class="ac">${c.ac.map(a => `<span class="tag">${esc(a)}</span>`).join("")}</div>
        <div class="quote">Grâce à mon projet <em>${esc(c.projet)}</em>, ${c.phrase}</div>
      </div>
      <ol class="steps">${c.etapes.filter(([, d]) => d).map(([t, d]) => `<li><b>${esc(t)}</b>${esc(d)}</li>`).join("")}</ol>
    </article>`;
}
$("onglets").innerHTML = COMPETENCES.map(c => `<button type="button" role="tab">${esc(c.nom)}</button>`).join("");
document.querySelectorAll("#onglets button").forEach((b, i) => b.addEventListener("click", () => afficherCompetence(i)));
afficherCompetence(0);

/* --- Contact --- */
$("liens").innerHTML = LIENS.map(([k, v, h]) => {
  if (!v) return "";
  const contenu = h ? `<a href="${esc(h)}" target="_blank" rel="noopener">${esc(v)}</a>` : `<em>${esc(v)}</em>`;
  return `<li><span>${esc(k)}</span>${contenu}</li>`;
}).join("");
$("copier").addEventListener("click", async () => {
  try { await navigator.clipboard.writeText(MOI.email); $("copier").textContent = "E-mail copié"; }
  catch (e) { $("copier").textContent = MOI.email; }
});

/* --- Terminal « whoami » animé --- */
const LIGNES = [
  ["p", "$ whoami"],
  ["v", nomComplet + " · étudiant en BUT Informatique"],
  ["p", "$ cat objectif.txt"],
  ["v", "Stage en cybersécurité dès le 5 avril 2027 (8 à 10 semaines)"],
  ["p", "$ ls projets/"],
  ["v", "academique/  sae-3.01  sae-2.03  sae-2.04  sae-1.03  dominion  blackjack"],
  ["v", "perso/       homelab  anti-phishing  ctf"],
  ["p", "$ sudo ufw status"],
  ["ok", "Status: active · SSH par clé · Fail2ban en service"],
  ["p", "$ ./competences --niveau 2"],
  ["v", "[ok] Administrer  [ok] Gérer  [ok] Optimiser"],
];
const term = $("terminal");
if (calme) {
  term.innerHTML = LIGNES.map(([c, t]) => `<span class="${c}">${esc(t)}</span>`).join("\n");
} else {
  let l = 0, ch = 0, html = "";
  const taper = () => {
    if (l >= LIGNES.length) { term.innerHTML = html + '<span class="caret"></span>'; return; }
    const [c, t] = LIGNES[l];
    const vitesse = c === "p" ? 45 : 12;
    ch++;
    term.innerHTML = html + `<span class="${c}">${esc(t.slice(0, ch))}</span><span class="caret"></span>`;
    if (ch >= t.length) { html += `<span class="${c}">${esc(t)}</span>\n`; l++; ch = 0; setTimeout(taper, c === "p" ? 250 : 450); }
    else setTimeout(taper, vitesse);
  };
  taper();
}

/* --- Labo anti-phishing --- */
const CONFIANCE = new Set(["iut-montpellier-sete.fr", "umontpellier.fr", "github.com", "linkedin.com", "root-me.org", "google.com", "paypal.com"]);
const MARQUES = ["paypal", "amazon", "apple", "microsoft", "netflix", "ameli", "impots", "laposte", "banque", "colissimo"];
const URGENCE = ["urgent", "bloque", "suspendu", "verif", "securite", "login", "connexion", "password", "gagnant", "colis"];
const RACCOURCIS = ["bit.ly", "tinyurl.com", "t.co", "goo.gl", "ow.ly", "is.gd", "cutt.ly"];

function analyser(brut) {
  const raisons = []; let score = 0;
  const ajout = (pts, txt) => { score += pts; raisons.push(txt); };
  let s = brut.trim(); if (!s) return null;
  if (!/^[a-z]+:\/\//i.test(s)) s = "http://" + s;
  let u; try { u = new URL(s); } catch (e) { return { score: 60, raisons: ["Adresse mal formée : impossible de l'analyser proprement."] }; }
  const hote = u.hostname.toLowerCase(), tout = s.toLowerCase();
  const base = hote.split(".").slice(-2).join(".");
  const sur = CONFIANCE.has(base);
  if (sur) raisons.push("Domaine présent dans la liste de confiance.");
  if (u.protocol === "http:") ajout(15, "Connexion non chiffrée (http au lieu de https).");
  if (/^\d{1,3}(\.\d{1,3}){3}$/.test(hote)) ajout(35, "Une adresse IP remplace le nom de domaine.");
  if (RACCOURCIS.includes(hote)) ajout(25, "Lien raccourci : la vraie destination est masquée.");
  if (brut.includes("@")) ajout(20, "Le caractère @ peut masquer la vraie destination.");
  if (hote.split(".").length > 4) ajout(10, "Nombre inhabituel de sous-domaines.");
  if (hote.includes("xn--")) ajout(25, "Domaine encodé (punycode) : risque d'imitation de caractères.");
  const lisible = hote.replace(/1/g, "l").replace(/0/g, "o").replace(/3/g, "e");
  const marque = MARQUES.find(m => lisible.includes(m));
  if (marque && !sur) ajout(30, `Imite la marque « ${marque} » sans être son domaine officiel.`);
  if (marque && lisible !== hote) ajout(10, "Chiffres utilisés à la place de lettres pour tromper l'œil.");
  const mots = URGENCE.filter(m => tout.includes(m));
  if (mots.length) ajout(Math.min(20, mots.length * 7), "Vocabulaire d'urgence ou de connexion : " + mots.join(", ") + ".");
  if (hote.split("-").length > 3) ajout(8, "Beaucoup de tirets dans le domaine.");
  if (sur) score = Math.max(0, score - 30);
  if (!raisons.length) raisons.push("Aucun indice suspect détecté par ces règles simples.");
  return { score: Math.min(100, score), raisons };
}

function montrer() {
  const r = analyser($("url").value); if (!r) return;
  const [txt, coul] = r.score >= 55 ? ["Probable phishing", "#ff4d6d"] : r.score >= 25 ? ["Suspect", "#f59e0b"] : ["Plutôt sûr", "#10b981"];
  $("verdict").textContent = txt; $("verdict").style.color = coul;
  $("jauge").style.width = Math.max(4, r.score) + "%"; $("jauge").style.background = coul;
  $("score").textContent = r.score + " / 100";
  $("raisons").innerHTML = r.raisons.map(x => `<li>${esc(x)}</li>`).join("");
}
$("scan").addEventListener("submit", e => { e.preventDefault(); montrer(); });
document.querySelectorAll(".ex button").forEach(b => b.addEventListener("click", () => { $("url").value = b.dataset.u; montrer(); }));
montrer();

}
