# Exercice GitHub Actions

Ce module explique comment utiliser un workflow GitHub Actions pour valider un exercice.

## Objectif

- Comprendre ce qu'est un workflow.
- Lire un fichier YAML d'action.
- Tester un exercice en branchant un workflow CI simple.

## Exemple de workflow

Le projet contient un workflow dans `.github/workflows/validate.yml` qui vérifie :

- la présence de `docs/quiz-data.json`
- la validité des données JSON du quiz
- l'existence des pages `docs/*.md`

## Activité

1. Ouvre `.github/workflows/validate.yml`.
2. Lis les étapes et les conditions.
3. Propose une amélioration (nouvelle validation ou test).
4. Crée une branche et modifie le workflow ou la documentation.

## Rendu

- Un workflow compréhensible.
- Une documentation de validation claire.
- Une Pull Request guidée par le template PR.
