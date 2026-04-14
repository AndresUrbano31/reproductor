# Archivos de Audio 🎵

Esta carpeta contiene los archivos de audio MP3 del reproductor.

## Cómo agregar tus archivos:

1. **Coloca tus archivos MP3 aquí:**
   ```
   public/audio/
   ├── imagine.mp3
   ├── bohemian.mp3
   ├── stairway.mp3
   └── hotel.mp3
   ```

2. **Los archivos deben tener exactamente estos nombres** (o modifica las rutas en `src/infrastructure/main/ipc/PlaylistIpcHandlers.ts`)

3. **El reproductor los servirá automáticamente** desde `http://localhost:5173/audio/imagine.mp3` en desarrollo

## Estructura de carpetas:

```
mi-app/
├── public/                    ← Carpeta de archivos estáticos
│   └── audio/                 ← AQUÍ van los MP3
│       ├── imagine.mp3
│       ├── bohemian.mp3
│       ├── stairway.mp3
│       └── hotel.mp3
├── src/
│   ├── presentation/
│   ├── infrastructure/
│   └── ...
└── vite.config.ts             ← Vite sirve automáticamente la carpeta public/
```

## Formatos soportados:

- `.mp3` ✅
- `.wav` ✅  
- `.ogg` ✅
- `.m4a` ✅

## Notas:

- Los archivos en `public/` se copian tal cual en `dist/` en producción
- En desarrollo, Vite los sirve en tiempo real desde `http://localhost:5173/audio/`
- No necesitas hacer nada especial, solo colocar los archivos aquí y recargar la app

## Para cambiar los nombres de las canciones:

Edita `src/infrastructure/main/ipc/PlaylistIpcHandlers.ts` línea ~77 y cambia las rutas en the `audioPath` del objeto de cada canción.
