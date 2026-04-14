#!/bin/bash
# Script para generar archivos MP3 de prueba (silenciosos)
# Requiere: ffmpeg

echo "🎵 Generando archivos de audio de prueba..."

# Crear audio silencioso de 3 minutos
ffmpeg -f lavfi -i anullsrc=r=44100:cl=mono -t 180 -q:a 9 -acodec libmp3lame public/audio/imagine.mp3 -y
echo "✓ imagine.mp3 creado (3:00)"

# 5:54
ffmpeg -f lavfi -i anullsrc=r=44100:cl=mono -t 354 -q:a 9 -acodec libmp3lame public/audio/bohemian.mp3 -y
echo "✓ bohemian.mp3 creado (5:54)"

# 8:02
ffmpeg -f lavfi -i anullsrc=r=44100:cl=mono -t 482 -q:a 9 -acodec libmp3lame public/audio/stairway.mp3 -y
echo "✓ stairway.mp3 creado (8:02)"

# 6:31
ffmpeg -f lavfi -i anullsrc=r=44100:cl=mono -t 391 -q:a 9 -acodec libmp3lame public/audio/hotel.mp3 -y
echo "✓ hotel.mp3 creado (6:31)"

echo "✅ Archivos de prueba generados en public/audio/"
