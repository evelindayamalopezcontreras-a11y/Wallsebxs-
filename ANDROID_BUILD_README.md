# Wallsebxs Android

Este paquete conserva la web original en `web-source/` y la incluye dentro de una app Android WebView en `app/src/main/assets/www/`.

## Compilar en GitHub Actions
1. Sube el contenido de este ZIP a la raíz del repositorio (incluida la carpeta oculta `.github`).
2. En GitHub abre Actions.
3. Ejecuta **Construir APK Wallsebxs** con **Run workflow**.
4. Al terminar, abre el resultado y descarga el artefacto `Wallsebxs-APK`.

La APK de prueba se genera como `app-debug.apk`. Esta es una compilación debug, no una versión firmada para publicación.

El panel de administrador sigue sin activarse hasta configurar Firebase y reglas seguras.
