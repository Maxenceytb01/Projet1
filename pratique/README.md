# Pratique Git

Ce module passe en revue les commandes essentielles de Git.

## Commandes utiles

- `git init` : initialise un dépôt Git local.
- `git add .` : ajoute les fichiers au prochain commit.
- `git commit -m "message"` : enregistre les modifications.
- `git branch` : affiche ou crée des branches.
- `git status` : montre l'état du dépôt.
- `git push` : envoie les modifications vers GitHub.
- `git clone <url>` : récupère un dépôt distant.

## Exemple complet

```bash
git init
git add .
git commit -m "Premier commit"
git branch -M main
git remote add origin https://github.com/nom-utilisateur/nom-depot.git
git push -u origin main
```

## Conseils

- Utilise `git status` souvent.
- Rédige des messages de commit clairs.
- Crée des branches pour tester des idées sans casser le projet principal.

## Point d'entrée

- Consulte [Exercice](../exercice/README.md) pour passer à l'étape suivante.
