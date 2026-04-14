# Script para generar archivos MP3 de prueba (silenciosos)
# Requiere: ffmpeg instalado
# Uso: .\generate-test-audio.ps1

Write-Host "🎵 Generando archivos de audio de prueba..." -ForegroundColor Cyan

$audioDir = "public\audio"

# Crear audio silencioso de 3 minutos (Imagine)
Write-Host "Generando: imagine.mp3 (3:00)..." -ForegroundColor Yellow
ffmpeg -f lavfi -i anullsrc=r=44100:cl=mono -t 180 -q:a 9 -acodec libmp3lame "$audioDir\imagine.mp3" -y 2>$null
Write-Host "✓ imagine.mp3 creado" -ForegroundColor Green

# 5:54 (Bohemian Rhapsody)
Write-Host "Generando: bohemian.mp3 (5:54)..." -ForegroundColor Yellow
ffmpeg -f lavfi -i anullsrc=r=44100:cl=mono -t 354 -q:a 9 -acodec libmp3lame "$audioDir\bohemian.mp3" -y 2>$null
Write-Host "✓ bohemian.mp3 creado" -ForegroundColor Green

# 8:02 (Stairway to Heaven)
Write-Host "Generando: stairway.mp3 (8:02)..." -ForegroundColor Yellow
ffmpeg -f lavfi -i anullsrc=r=44100:cl=mono -t 482 -q:a 9 -acodec libmp3lame "$audioDir\stairway.mp3" -y 2>$null
Write-Host "✓ stairway.mp3 creado" -ForegroundColor Green

# 6:31 (Hotel California)
Write-Host "Generando: hotel.mp3 (6:31)..." -ForegroundColor Yellow
ffmpeg -f lavfi -i anullsrc=r=44100:cl=mono -t 391 -q:a 9 -acodec libmp3lame "$audioDir\hotel.mp3" -y 2>$null
Write-Host "✓ hotel.mp3 creado" -ForegroundColor Green

Write-Host ""
Write-Host "✅ Archivos de prueba generados en public/audio/" -ForegroundColor Green
Write-Host "📁 Archivos:" -ForegroundColor Cyan
Get-ChildItem "$audioDir" -Filter "*.mp3" | ForEach-Object {
    $mb = [math]::Round($_.Length / 1MB, 2)
    Write-Host "  - $($_.Name) ($mb MB)" -ForegroundColor Gray
}
