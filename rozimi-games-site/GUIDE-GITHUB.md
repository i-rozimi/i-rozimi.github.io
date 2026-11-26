# Mettre le site Rozimi Games en ligne avec GitHub (gratuit)

Ce que tu vas obtenir :
- le site : `https://i-rozimi.github.io`
- la politique de confidentialité (à coller dans la Play Console) : `https://i-rozimi.github.io/confidentialite.html`
- les APK à télécharger, rangés par version dans les « Releases » de GitHub

> Si le nom `i-rozimi` est déjà pris sur GitHub, choisis un autre nom, puis remplace `i-rozimi` partout dans `versions.json` (3 endroits) et dans les adresses de ce guide.

## 1. Créer le compte et le dépôt (une seule fois)
1. Va sur github.com → **Sign up**. Nom d'utilisateur : `i-rozimi`. Adresse : issarozimahamt8@gmail.com.
2. En haut à droite, **+** → **New repository**.
3. **Repository name** : `i-rozimi.github.io` (exactement ton nom d'utilisateur suivi de `.github.io`).
4. Coche **Public**, puis **Create repository**.

## 2. Envoyer les fichiers du site
1. Dans le dépôt : **Add file** → **Upload files**.
2. Dépose tout le contenu du zip : `index.html`, `confidentialite.html`, `style.css`, `site.js`, `i18n.js`, `versions.json` et le dossier `img`. Ce guide peut rester aussi, il ne gêne pas.
3. En bas, **Commit changes**.

## 3. Allumer le site
1. **Settings** → **Pages** (menu de gauche).
2. **Source** : *Deploy from a branch*. **Branch** : `main`, dossier `/ (root)` → **Save**.
3. Attends 1 à 2 minutes, puis ouvre `https://i-rozimi.github.io`.

## 4. Mettre les APK en téléchargement
Pour chaque jeu :
1. Dans le dépôt : **Releases** (colonne de droite) → **Create a new release**.
2. **Choose a tag** : écris `3d-v1.0.0` → *Create new tag*. (Pour la 2D : `2d-v1.0.0`.)
3. **Release title** : `ROZIMI MULTI 3D 1.0.0`.
4. Glisse l'APK dans la zone des fichiers, **avec exactement ce nom** :
   - `rozimi-multi-3d-1.0.0.apk`
   - `rozimi-multi-2d-1.0.0.apk`
   (renomme le fichier avant de l'envoyer)
5. **Publish release**.

Les boutons « Télécharger » du site pointent déjà vers ces adresses.

**Important** : les APK du site doivent être signés avec ta clé de release `rozimi` (export **sans** « Exporter avec debug »). Sinon, une mise à jour refusera de s'installer par-dessus l'ancienne version, chez tous tes joueurs.

## 5. Ajouter la taille des fichiers (facultatif)
Dans `versions.json`, remplis `"size": "48 Mo"` (la taille affichée par GitHub dans la release). Pour modifier un fichier sur GitHub : ouvre-le → icône du crayon → modifie → **Commit changes**.

## 6. Publier une mise à jour
1. Dans Godot, augmente **Version → Code** (2, 3, 4…) et **Version → Name** (`1.0.1`…), puis exporte l'APK avec la clé `rozimi`.
2. Crée une nouvelle release : tag `3d-v1.0.1`, fichier `rozimi-multi-3d-1.0.1.apk`.
3. Dans `versions.json`, copie le bloc de la version actuelle et colle-le **au-dessus**, puis change `version`, `date`, `size`, `apk` (le nouveau tag et le nouveau nom de fichier) et les nouveautés dans les 3 langues.
4. **Commit changes**. Le site affiche aussitôt la nouvelle version et garde l'historique en dessous.

## 7. Réseaux sociaux (plus tard)
Dans `versions.json`, remplis la liste `social`, par exemple :
```json
"social": [
  {"name": "Facebook", "url": "https://facebook.com/..."},
  {"name": "TikTok", "url": "https://tiktok.com/@..."}
]
```
Les liens apparaissent tout seuls en bas du site (seules les adresses en `https://` sont acceptées).

## Bon à savoir
- Le site n'a ni publicité, ni mesure d'audience, ni formulaire envoyé à un serveur. Le bouton « Je veux être testeur » ouvre simplement l'application d'e-mail.
- GitHub Pages est gratuit pour un dépôt public ; les fichiers d'une release peuvent faire jusqu'à 2 Go.
