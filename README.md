# Listado de precios — El Trece

Página web para llevar el listado de precios de la cafetería: entrar, cambiar precios y descargar el PDF para imprimir, con el mismo diseño del cartel original.

Los precios se guardan de forma centralizada (en `data/precios.json`, dentro de este mismo repositorio) a través de una pequeña función en Vercel. Así, da igual desde qué ordenador o móvil se edite: siempre se ve y se guarda lo mismo. Quien pone los precios no tiene que hacer nada especial — ni descargar archivos, ni iniciar sesión en ningún sitio, ni introducir ningún código.

## Cómo la usa quien pone los precios

1. Abre la web (la URL de GitHub Pages).
2. Hace clic en cualquier nombre o precio y escribe el nuevo valor. Al hacer clic fuera, se guarda solo (abajo aparece "Guardando…" y luego "Guardado ✓"). No hay que pulsar nada más.
3. Cuando quiere el PDF para imprimir: botón **Imprimir / Descargar PDF**, y en el diálogo del navegador elige "Guardar como PDF".
4. El botón **↺ Precios originales** borra los cambios y vuelve a los precios con los que se creó la página.

Si en algún momento no hay conexión a internet, los cambios se quedan guardados en ese dispositivo y se suben solos en cuanto vuelva la conexión (al recargar la página).

## Puesta en marcha (lo haces tú, una sola vez)

### 1. Crear un token de GitHub

GitHub → foto de perfil → **Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token**.

- Repository access: **Only select repositories** → elige `el-trece-precios`.
- Permissions → **Contents: Read and write**.
- Genera el token y cópialo (empieza por `github_pat_...`). Es solo para ti: no lo compartas ni lo pegues en ningún sitio público.

### 2. Subir este proyecto a GitHub

```bash
git init
git add index.html logo.png README.md api data
git commit -m "listado de precios editable"
git branch -M main
git remote add origin https://github.com/<tu-usuario>/el-trece-precios.git
git push -u origin main
```

### 3. Desplegar la función en Vercel

1. En [vercel.com](https://vercel.com) → **Add New → Project** → importa este mismo repositorio de GitHub.
2. Despliega con la configuración por defecto (no hace falta tocar nada del build).
3. Ve a **Settings → Environment Variables** del proyecto y añade:

   | Nombre | Valor |
   |---|---|
   | `GITHUB_TOKEN` | el token que creaste en el paso 1 |
   | `GITHUB_OWNER` | tu usuario de GitHub |
   | `GITHUB_REPO` | `el-trece-precios` |

4. Vuelve a **Deployments** y haz **Redeploy** para que tome las variables nuevas.
5. Copia la URL que te da Vercel (algo como `https://el-trece-precios.vercel.app`).

### 4. Conectar la web con la función

Edita `index.html`, busca la línea:

```js
const API_URL = "https://TU-PROYECTO.vercel.app/api/precios";
```

y cambia `TU-PROYECTO` por tu dominio real de Vercel. Guarda, y vuelve a subir el cambio:

```bash
git add index.html
git commit -m "conectar con la API de precios"
git push
```

### 5. Activar GitHub Pages

GitHub → repositorio → **Settings → Pages → Source: Deploy from a branch → Branch: main / (root)**. En un par de minutos la web queda en `https://<tu-usuario>.github.io/el-trece-precios/`.

### (Opcional) Añadir un candado extra

Por defecto, cualquiera que encuentre la URL de la función de Vercel podría, en teoría, enviarle datos (es una limitación de no pedirle nada a quien edita). Si quieres cerrarlo un poco más:

1. En Vercel, añade la variable de entorno `EDIT_PIN` con un código que tú elijas (ej. `1313`).
2. En `index.html`, pon ese mismo valor en `const EDIT_PIN = "";`.
3. Redeploy en Vercel y vuelve a subir `index.html`.

Esto no le pide nada a quien usa la web — el código va ya escrito en la página — pero hace falta conocer ese valor (viendo el código fuente) para poder guardar cambios desde fuera.

## Archivos

- `index.html` — la página (diseño + edición + impresión).
- `logo.png` — el logo de El Trece.
- `data/precios.json` — los precios actuales (la función de Vercel lee y escribe aquí).
- `api/precios.js` — función serverless de Vercel: `GET` para leer los precios, `POST` para guardarlos.
