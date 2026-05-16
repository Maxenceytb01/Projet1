---
title: Exercice GitHub Actions
---

# Exercice GitHub Actions

Ce module montre comment un workflow CI peut valider un exercice.

## Ce que fait le workflow

Le workflow `validate.yml` vérifie :

- la présence de `docs/quiz-data.json`
- que le JSON est bien formé
- que les pages Markdown principales existent

## Activité proposée

1. Lis le fichier `.github/workflows/validate.yml`.
2. Propose un nouveau test, par exemple :
   - vérifier que `docs/project.md` existe,
   - vérifier que `docs/quiz.html` contient un titre.
3. Ajoute le test dans le workflow.
4. Crée une PR pour valider ton amélioration.

## Pourquoi c'est utile

- Tu vois comment GitHub Actions aide à la qualité.
- Tu apprends à automatiser des validations.
- Tu prépares un dépôt prêt pour la collaboration.

[Retour au sommaire](index.md)
