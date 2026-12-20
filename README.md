# Medipedia

Moteur de recherche en français dans le **Livre II du Canon de la médecine d'Avicenne** (*al-Qānūn fī al-ṭibb*, XIᵉ siècle), consacré aux remèdes simples : plantes, épices, fruits, minéraux.

On cherche un remède (« miel », « زنجبيل ») ou un trouble (« toux », « maux de tête »), et l'on obtient des fiches avec :
- le nom français et arabe ;
- la nature selon la théorie des humeurs (chaud/froid, sec/humide, degré) ;
- les usages décrits par Avicenne, classés par partie du corps ;
- les précautions mentionnées dans le texte ;
- la référence dans le livre.

**Texte historique, pas un avis médical.** Ne remplacez jamais un traitement ni l'avis d'un médecin ou d'un pharmacien par ces informations.

## Source

Texte arabe : édition numérique du corpus [OpenITI](https://github.com/OpenITI/0450AH) (version Shamela 10706). Les fiches sont des résumés rédigés en français à partir du texte arabe, non des traductions littérales.

## Fonctionnement

Site statique, sans serveur :
- `index.html` : l'application ;
- `data/simples.json` : les fiches (une par remède) ;
- `fonts/` : les polices (Literata, Inter, Amiri), hébergées sur le site plutôt que chez Google ;
- `og.png` : l'image d'aperçu pour les partages sur les réseaux.

Chaque fiche a sa propre adresse, à partager : par exemple `https://ayohsan.github.io/medipedia/#gingembre`.

Publication automatique sur GitHub Pages à chaque mise à jour de `main` (`.github/workflows/static.yml`), après vérification des fiches.

Pour tester en local : `python3 -m http.server` puis ouvrir http://localhost:8000.

## Ajouter ou corriger une fiche

Chaque fiche de `data/simples.json` contient :

| Champ | Contenu |
|---|---|
| `id` | identifiant unique en minuscules avec tirets (`gingembre`), utilisé dans l'adresse de la fiche |
| `fr` | nom français, unique (ajouter une précision entre parenthèses en cas d'homonyme) |
| `ar` | nom arabe tel qu'il figure dans le texte |
| `alias` | autres noms (translittération, nom latin) |
| `lettre` | lettre de l'article dans le Livre II |
| `nature` | nature selon les humeurs |
| `resume` | résumé en une ou deux phrases |
| `usages` | liste de `[partie du corps, usage]` ; parties possibles : `tete`, `yeux`, `poitrine`, `digestion`, `bas`, `peau`, `plaies`, `articulations`, `fievres`, `poisons` |
| `prec` | précautions mentionnées (`""` s'il n'y en a pas) |
| `voir` | facultatif : liste d'`id` de fiches liées (renvois du texte) |

Avant d'envoyer une modification, vérifier les fiches avec `node scripts/verifier-fiches.mjs`. La même vérification tourne sur chaque pull request et bloque la publication en cas d'erreur.
