# LootShelf

App móvil en React Native para organizar una colección de videojuegos.

## Funciones

- Registro, inicio y cierre de sesión
- CRUD de plataformas, juegos, partidas y préstamos
- Préstamos actualizados en tiempo real
- Foto de la carátula con la cámara
- Código QR por juego y escáner
- Desbloqueo de la sesión con huella
- Agitar el móvil para elegir un juego pendiente
- Español e inglés, tema claro y oscuro

## Tecnologías

Expo (SDK 58) con TypeScript, Expo Router (stack, tabs, drawer y modales), Supabase (Auth, PostgreSQL, Storage y Realtime), React Native Paper, Zustand, AsyncStorage, Reanimated e i18next.

## Puesta en marcha

1. Instala las dependencias con `npm install`.
2. Crea un proyecto en Supabase y ejecuta una vez `supabase/schema.sql` en el SQL Editor.
3. En Authentication → Sign In / Providers, desactiva «Confirm email».
4. Copia `.env.example` como `.env` y rellena la URL y la clave publicable.
5. Ejecuta `npx expo start -c` y abre la app con Expo Go (SDK 58).

## Estructura

| Carpeta | Contenido |
| --- | --- |
| `app/` | Pantallas y navegación |
| `src/components/` | Componentes reutilizables |
| `src/hooks/` | Hooks propios |
| `src/services/` | Supabase, errores y biometría |
| `src/store/` | Estado de la sesión |
| `src/i18n/` | Traducciones |
| `supabase/` | SQL de la base de datos y prueba de seguridad |

## Seguridad

Todas las tablas y el almacenamiento tienen políticas RLS: cada usuario solo accede a sus datos. `supabase/prueba_rls.sql` lo comprueba. La app usa únicamente la clave publicable, y `.env` no se sube al repositorio.
