# Antigravity Music Player 🎵

**Antigravity** es un reproductor de música de escritorio profesional construido con una arquitectura de software robusta, centrada en el dominio y diseñada para ser mantenible, escalable y eficiente.

Utiliza **Electron** para la experiencia nativa, **React + Tailwind** para una interfaz premium, y una arquitectura basada en **Domain-Driven Design (DDD)** con una estructura de datos de **Lista Doblemente Enlazada** en su núcleo.

## 🚀 Tecnologías

- **Core**: Electron + TypeScript
- **UI/UX**: React + Tailwind CSS
- **Arquitectura**: DDD + Clean Architecture (SOLID)
- **Base de Datos**: SQLite (Better-SQLite3)
- **Testing**: Vitest
- **Estructura de Datos**: Lista Doblemente Enlazada (implementación manual)

## 🏗️ Arquitectura del Sistema

El proyecto sigue los principios de **Clean Architecture**, dividiendo las responsabilidades en capas concéntricas para asegurar que el negocio sea independiente de los detalles técnicos:

- **Domain**: Contiene las Entidades (Song), Agregados (Playlist) y el corazón de la lógica de negocio. Es código puro e independiente de cualquier librería.
- **Application**: Orquesta los Casos de Uso (AddSong, RemoveSong, PlayNext). No conoce la base de datos ni la UI.
- **Infrastructure**: Implementa la persistencia con SQLite y la comunicación IPC de Electron.
- **Presentation**: Interfaz de usuario reactiva dividida en componentes modulares y hooks.

## 🔗 Estructura de Carpetas

```text
src/
├── domain/            # Corazón del negocio (Entities, VOs, Domain Services)
├── application/       # Reglas de aplicación (Use Cases, DTOs)
├── infrastructure/    # Adaptadores técnicos (SQLite, IPC Handlers, Preload)
├── presentation/      # Capa visual (Renderer React, Components, Hooks)
├── shared/            # Interfaces y utilidades compartidas entre capas
└── main.ts            # Punto de entrada de Electron (Inyección de Dependencias)
```

## 📜 Características

### Core de Gestión de Playlist
- **Lista Doblemente Enlazada**: Implementación manual de alto rendimiento para permitir navegación instantánea `Forward/Backward`.
- **Persistencia Atómica**: Uso de transacciones de SQLite para asegurar que el orden de la lista nunca se corrompa.
- **Validación de Negocio**: Value Objects para asegurar que los datos de las canciones (ID, duración, rutas) sean válidos antes de entrar al sistema.

### Funcionalidades de Usuario
- ✅ Agregar canciones (inicio, fin o en una posición específica).
- ✅ Eliminar canciones manteniendo la integridad de la lista.
- ✅ Navegación fluida (Siguiente, Anterior).
- ✅ Persistencia automática del estado de la playlist.
- ✅ Interfaz "Dark Premium" con efectos visuales modernos.

## 🛠️ Instalación y Ejecución

1. **Clonar y descargar dependencias**:
   ```bash
   npm install
   ```

2. **Ejecutar Tests Unitarios (Dominio)**:
   ```bash
   npm test
   ```

3. **Ejecutar en Desarrollo**:
   ```bash
   npm run dev
   ```

## 🛠️ Decisiones Técnicas Senior

1.  **Aislamiento de Persistencia**: El dominio no sabe que SQLite existe; solo define una interfaz de repositorio que la infraestructura implementa.
2.  **Seguridad IPC**: Se utiliza `contextBridge` y `contextIsolation` para evitar que el renderer acceda a Node.js directamente.
3.  **Unit Testing Directo**: La lógica de la lista doble y las validaciones están 100% cubiertas por tests, lo que permite refactorizar con confianza.
4.  **Optimización SQLite**: Uso del modo `WAL` y transacciones para garantizar la rapidez en discos tradicionales y SSDs.

---

Desarrollado con ❤️ para demostrar ingeniería de software de alta calidad.
