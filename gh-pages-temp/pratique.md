---
title: Pratique Git
---

# Pratique Git

## Commandes utiles

- `git init` : crée un dépôt local.
- `git add .` : ajoute les fichiers au commit.
- `git commit -m "message"` : enregistre les modifications.
- `git branch` : affiche/crée des branches.
- `git push` : envoie les modifications sur GitHub.
- `git clone` : récupère un dépôt distant.

## Exemple complet

```bash
git init
git add .
git commit -m "Premier commit"
git branch -M main
git remote add origin https://github.com/nom-utilisateur/nom-depot.git
git push -u origin main
```

[Retour au sommaire](index.md)
