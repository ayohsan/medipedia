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
- `data/simples.json` : les fiches (une par remède).

Publication automatique sur GitHub Pages à chaque mise à jour de `main` (`.github/workflows/static.yml`).

Pour tester en local : `python3 -m http.server` puis ouvrir http://localhost:8000.
