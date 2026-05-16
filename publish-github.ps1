Write-Host "Publication du site GitHub Pages"
$repoUrl = Read-Host "Entrez l'URL du dépôt GitHub (ex: https://github.com/votre-nom/nom-du-repo.git)"
if (-not $repoUrl) {
  Write-Host "Aucune URL fournie. Annulation." -ForegroundColor Red
  exit 1
}

Write-Host "Initialisation du dépôt Git si nécessaire..."
if (-not (Test-Path '.git')) {
  git init
}

Write-Host "Ajout des fichiers..."
git add .

Write-Host "Création du commit..."
git commit -m "Initial site GitHub Pages" -q

Write-Host "Configuration du remote origin..."
$remoteExists = git remote | Select-String -Pattern '^origin$' -Quiet
if ($remoteExists) {
  Write-Host "Remote origin déjà présent, mise à jour de l'URL..."
  git remote set-url origin $repoUrl
} else {
  git remote add origin $repoUrl
}

Write-Host "Publication sur GitHub..."
git branch -M main
ngit push -u origin main
