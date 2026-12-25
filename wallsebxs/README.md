# Wallsebxs — primera versión móvil

Este paquete es una **primera versión web/PWA instalable** de la interfaz Wallsebxs. No es todavía un APK nativo firmado.

## Incluye
- Intro blanca con nieve animada y estética Liquid Glass azul/blanco.
- Lobby adaptable a móvil.
- Galería inicial con las 7 imágenes enviadas.
- Búsqueda, categorías y favoritos locales.
- Vista previa del wallpaper.
- Botón DESCARGAR (descarga el archivo al dispositivo; Android puede colocarlo en Descargas, no necesariamente en Fotos/Galería).
- Botón APOYARME que abre el TikTok configurado.
- Estructura inicial del acceso de administrador.

## Importante: panel privado
El acceso de administrador NO está activado en esta versión. No es seguro protegerlo solo ocultando un botón o comparando un correo en JavaScript.

Para activarlo antes de publicar:
1. Crear un proyecto Firebase.
2. Activar Authentication > Google.
3. Configurar Firebase Web SDK en `firebase-config.js`.
4. Añadir una función de servidor/Cloud Function que valide el usuario autenticado y permita operaciones de administrador solo a `isaisebastianvazquezlopez5@gmail.com`.
5. Aplicar reglas de Firestore y Storage que bloqueen escrituras para cualquier otra cuenta.
6. Conectar la galería a Firestore/Storage para que los wallpapers que subas desde el panel se publiquen para todos.

No añadas contraseñas a archivos del proyecto. La contraseña compartida en el chat debe cambiarse.

## Probar
Sirve esta carpeta desde un hosting HTTPS (por ejemplo Firebase Hosting o GitHub Pages). Abre la URL en Android y usa el menú del navegador > Añadir a pantalla de inicio / Instalar aplicación.

## Convertir a APK
Para una APK Android real se debe envolver esta PWA con Capacitor o crear un proyecto Android. Para guardar directamente en la galería de Android con fiabilidad y permisos nativos, se recomienda un plugin nativo de guardado de medios; el botón web actual descarga el archivo.
