# Mes 20 minutes

Une appli web de séances guidées : un programme de 8 semaines (renforcement, étirement, endurance) ou une séance au choix.
Elle s'installe sur le téléphone et fonctionne sans réseau.

## Installer

- **Android (Chrome)** : ouvrir le lien de l'appli, menu ⋮, puis « Installer l'application » ou « Ajouter à l'écran d'accueil ».
- **iPhone (Safari)** : ouvrir le lien, bouton Partager, puis « Sur l'écran d'accueil ».

## Données

Le suivi et les exercices modifiés restent dans le navigateur de chaque personne. Rien n'est envoyé, et ce dépôt n'en contient pas.
L'onglet Suivi permet de les sauvegarder dans un fichier et de les restaurer.

## Fichiers

- `index.html` : l'appli
- `seances.js` : les exercices de départ et le programme de 8 semaines. Après une modification, changer le numéro `?v=` dans `index.html` et `sw.js`
- `sw.js` : le fonctionnement hors ligne
- `manifest.webmanifest` et les icônes : l'installation
- `outfit.woff2` : la police Outfit (licence dans `outfit-LICENSE.txt`)

En cas de douleur ou de problème de santé, demander l'avis d'un professionnel avant de s'entraîner.
