# Apprendre GitHub

[![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-ready-blue)](https://pages.github.com/)
[![Workflow](https://img.shields.io/badge/GitHub%20Actions-validate-orange)](.github/workflows/validate.yml)

## Sommaire

- [Présentation du site](#présentation-du-site)
- [Utilisation locale](#utilisation-locale)
- [GitHub Pages](#github-pages)
- [Modules](#modules)
  - [Bases](#bases)
  - [Méthode](#méthode)
  - [Pratique](#pratique)
  - [Projet fil rouge](#projet-fil-rouge)
  - [Challenge branche](#challenge-branche)
  - [GitHub Actions](#github-actions)
  - [Issues](#issues)
  - [Exercice](#exercice)
  - [Quiz](#quiz)
- [Validation & progression](#validation--progression)
- [Contribuer](#contribuer)
- [Structure du projet](#structure-du-projet)

## Présentation du site

Ce dépôt propose un parcours d'apprentissage GitHub organisé en modules autonomes.

Le site est conçu pour être utilisé :

- en local, via `index.html` ou le serveur local inclus,
- comme dépôt GitHub avec des modules indépendants,
- avec GitHub Pages pour un site web navigable.

## Utilisation locale

1. Ouvre le dossier `Projet1`.
2. Double-clique sur `index.html` pour ouvrir le site dans le navigateur.
3. Pour un serveur local, lance `run-local-server.bat` et ouvre `http://localhost:8000/`.

## GitHub Pages

Le site GitHub Pages est disponible à partir du dossier `docs/`.

- `docs/index.md` : page d'accueil.
- `docs/bases.md` : module Bases.
- `docs/methode.md` : module Méthode.
- `docs/pratique.md` : module Pratique.
- `docs/project.md` : projet fil rouge.
- `docs/branch-challenge.md` : challenge branche.
- `docs/actions-exercise.md` : exercice GitHub Actions.
- `docs/issues.md` : guide GitHub Issues.
- `docs/claude-code.md` : formation Claude Code.
- `docs/exercice.md` : exercice pratique.
- `docs/quiz.html` : quiz interactif.
 - `interactive.html` : page interactive locale (checklist, mini-exercices)
 - `badges/` : SVG badges locaux
 - `exercises/` : exercices locaux (ex: `exercises/bugfix-sample`)

Pour activer GitHub Pages :

1. Pousse le dépôt vers GitHub.
2. Va dans `Settings` > `Pages`.
3. Choisis la branche `gh-pages` et le dossier `/` si tu utilises le workflow automatique.
4. Enregistre.

Le workflow automatique est défini dans `.github/workflows/pages.yml` et publie le contenu de `docs/` vers la branche `gh-pages`.

Ton site sera accessible à une URL du type :

`https://ton-nom-utilisateur.github.io/nom-du-repo/`

## Modules

### Bases

- [Bases GitHub](bases/README.md)

### Méthode

- [Méthode d'apprentissage](methode/README.md)

### Pratique

- [Pratique Git](pratique/README.md)

### Projet fil rouge

- [Projet fil rouge](project/README.md)

### Challenge branche

- [Exercice de branche à corriger](branch-exercise/README.md)

### GitHub Actions

- [Exercice GitHub Actions](actions/README.md)

### Issues

- [Utiliser GitHub Issues](issues/README.md)

### Claude Code

- [Formation Claude Code](claude-code/README.md)

### Exercice

- [Exercice interactif](exercice/README.md)

### Quiz

- [Quiz Git](quiz/README.md)

## Validation & progression

- GitHub Actions valide automatiquement le site et les fichiers `docs/` via `.github/workflows/validate.yml`.
- Un quiz interactif est généré à partir de `docs/quiz-data.json`.
- Un template de Pull Request guide les contributions.
- Des templates d'issue sont disponibles pour les bugs et propositions.

### Checklist de progression

- [ ] Lire le module Bases
- [ ] Suivre la méthode recommandée
- [ ] Exécuter les commandes de Pratique
- [ ] Réaliser le Projet fil rouge
- [ ] Terminer l'Exercice pratique
- [ ] Faire le Quiz interactif

## Contribuer

- [CONTRIBUTING.md](CONTRIBUTING.md)
- [Template PR](.github/pull_request_template.md)
- [Bug report](.github/ISSUE_TEMPLATE/bug_report.md)
- [Feature request](.github/ISSUE_TEMPLATE/feature_request.md)

## Structure du projet

- `index.html` : site local principal
- `styles.css` : styles du site local
- `script.js` : interaction quiz local
- `serve.ps1` / `run-local-server.bat` : serveur local
- `docs/` : site GitHub Pages
- `docs/quiz.html` : page interactive du quiz
- `docs/quiz-data.json` : données du quiz
- `bases/`, `methode/`, `pratique/`, `exercice/`, `quiz/`, `project/` : modules autonomes
- `.github/` : workflows, templates d'issues et PR
- `CONTRIBUTING.md` : guide de contribution
