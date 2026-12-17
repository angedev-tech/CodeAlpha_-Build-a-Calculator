# CodeAlpha – Calculatrice

Cette calculatrice web en français permet d’additionner, de soustraire, de multiplier et de diviser des nombres entiers ou décimaux. Elle affiche le calcul en cours au-dessus du résultat.

## Démarrage

Gardez les trois fichiers du projet dans le même dossier et ouvrez [index.html](index.html) dans un navigateur. Aucune installation ni aucun serveur ne sont nécessaires.

Pour essayer la calculatrice, tapez `12,5 * 2` puis appuyez sur **Entrée**. Le résultat affiché est `25`.

## Utilisation

Cliquez sur les boutons à l’écran ou utilisez le clavier.

| Action | Touches |
| --- | --- |
| Saisir un nombre | `0` à `9` |
| Insérer un séparateur décimal | `,` ou `.` |
| Additionner ou soustraire | `+` ou `-` |
| Multiplier ou diviser | `*` ou `/` |
| Afficher le résultat | `Entrée` ou `=` |
| Effacer le dernier caractère saisi | `Retour arrière` |
| Tout effacer | `Échap` ou `C` |

**Ordre des opérations** — La calculatrice effectue les opérations de gauche à droite. Pour `2 + 3 × 4`, elle calcule d’abord `2 + 3`, puis multiplie `5` par `4`. Le résultat est donc `20`.

En cas de division par zéro ou de dépassement des limites numériques, un message d’erreur apparaît. Saisissez un chiffre pour commencer un nouveau calcul.

## Fichiers du projet

- [index.html](index.html) définit l’écran et les boutons de la calculatrice.
- [style.css](style.css) gère la mise en page et l’apparence.
- [script.js](script.js) traite les clics et les raccourcis clavier, effectue les calculs et actualise l’affichage.
