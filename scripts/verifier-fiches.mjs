// Vérifie data/simples.json avant chaque publication : node scripts/verifier-fiches.mjs
// S'arrête avec une erreur si une fiche casserait le site ; affiche de simples avertissements sinon.
import { readFileSync } from 'node:fs';

// Doit correspondre à la liste DOM de index.html.
const DOMAINES = ['tete', 'yeux', 'poitrine', 'digestion', 'bas', 'peau', 'plaies', 'articulations', 'fievres', 'poisons'];
const OBLIGATOIRES = ['id', 'fr', 'nature', 'resume', 'lettre'];

const erreurs = [];
const avertissements = [];

let fiches;
try {
  fiches = JSON.parse(readFileSync(new URL('../data/simples.json', import.meta.url), 'utf8'));
} catch (e) {
  console.error(`data/simples.json illisible : ${e.message}`);
  process.exit(1);
}
if (!Array.isArray(fiches) || fiches.length === 0) {
  console.error('data/simples.json doit contenir une liste de fiches non vide.');
  process.exit(1);
}

const ids = new Set();
const noms = new Map();
for (const [i, d] of fiches.entries()) {
  const ou = `fiche ${i + 1} (${d && d.id ? d.id : 'sans id'})`;
  if (!d || typeof d !== 'object') { erreurs.push(`${ou} : ce n'est pas un objet`); continue; }
  for (const k of OBLIGATOIRES) {
    if (typeof d[k] !== 'string' || !d[k].trim()) erreurs.push(`${ou} : champ « ${k} » manquant ou vide`);
  }
  if (typeof d.ar !== 'string') erreurs.push(`${ou} : champ « ar » manquant`);
  else if (!d.ar.trim()) avertissements.push(`${ou} : pas de nom arabe`);
  if (typeof d.prec !== 'string') erreurs.push(`${ou} : champ « prec » manquant (mettre "" si aucune précaution)`);
  if (!Array.isArray(d.alias) || d.alias.some(a => typeof a !== 'string')) erreurs.push(`${ou} : « alias » doit être une liste de textes`);
  if (typeof d.id === 'string') {
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(d.id)) erreurs.push(`${ou} : id invalide (minuscules, chiffres et tirets seulement)`);
    if (ids.has(d.id)) erreurs.push(`${ou} : id en double`);
    ids.add(d.id);
  }
  if (typeof d.fr === 'string') {
    const n = d.fr.trim().toLowerCase();
    if (noms.has(n)) erreurs.push(`${ou} : même nom français que ${noms.get(n)} (ajouter une précision entre parenthèses)`);
    else noms.set(n, d.id);
  }
  if (!Array.isArray(d.usages)) erreurs.push(`${ou} : « usages » doit être une liste`);
  else {
    const vus = new Set();
    for (const u of d.usages) {
      if (!Array.isArray(u) || u.length !== 2 || typeof u[1] !== 'string' || !u[1].trim()) { erreurs.push(`${ou} : usage mal formé ${JSON.stringify(u)}`); continue; }
      if (!DOMAINES.includes(u[0])) erreurs.push(`${ou} : partie du corps inconnue « ${u[0]} »`);
      if (vus.has(u[0])) avertissements.push(`${ou} : partie du corps « ${u[0]} » répétée`);
      vus.add(u[0]);
    }
    if (d.usages.length === 0 && !(Array.isArray(d.voir) && d.voir.length)) avertissements.push(`${ou} : aucun usage décrit`);
  }
  if (d.voir !== undefined && !(Array.isArray(d.voir) && d.voir.every(v => typeof v === 'string'))) erreurs.push(`${ou} : « voir » doit être une liste d'id`);
}
for (const d of fiches) {
  for (const v of (Array.isArray(d.voir) ? d.voir : [])) {
    if (!ids.has(v)) erreurs.push(`fiche ${d.id} : renvoi vers « ${v} », qui n'existe pas`);
  }
}

for (const a of avertissements) console.warn(`avertissement : ${a}`);
if (erreurs.length) {
  for (const e of erreurs) console.error(`erreur : ${e}`);
  console.error(`\n${erreurs.length} erreur(s) dans data/simples.json : publication bloquée.`);
  process.exit(1);
}
console.log(`${fiches.length} fiches vérifiées, aucune erreur (${avertissements.length} avertissement(s)).`);
