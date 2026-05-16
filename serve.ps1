$port = 8000
$root = Get-Location

Write-Host "Démarrage du serveur local dans : $root"
Write-Host "Ouvre http://localhost:$port/ dans ton navigateur"

$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:$port/")
$listener.Start()

while ($true) {
    $context = $listener.GetContext()
    $request = $context.Request
    $response = $context.Response

    $urlPath = $request.Url.LocalPath.TrimStart('/')
    if ([string]::IsNullOrEmpty($urlPath)) {
        $urlPath = 'index.html'
    }

    $filePath = Join-Path $root $urlPath
    if (-not (Test-Path $filePath)) {
        $response.StatusCode = 404
        $response.ContentType = 'text/plain'
        $buffer = [Text.Encoding]::UTF8.GetBytes('404 Not Found')
        $response.OutputStream.Write($buffer, 0, $buffer.Length)
        $response.Close()
        continue
    }

    $mime = switch ([IO.Path]::GetExtension($filePath).ToLower()) {
        '.html' { 'text/html' }
        '.css' { 'text/css' }
        '.js' { 'application/javascript' }
        '.json' { 'application/json' }
        '.png' { 'image/png' }
        '.jpg' { 'image/jpeg' }
        '.jpeg' { 'image/jpeg' }
        '.gif' { 'image/gif' }
        '.svg' { 'image/svg+xml' }
        default { 'application/octet-stream' }
    }

    $bytes = [IO.File]::ReadAllBytes($filePath)
    $response.ContentType = $mime
    $response.ContentLength64 = $bytes.Length
    $response.OutputStream.Write($bytes, 0, $bytes.Length)
    $response.Close()
}
