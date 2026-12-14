# Listado de precios — El Trece

Página web para llevar el listado de precios de la cafetería: entrar, cambiar precios y descargar el PDF para imprimir, con el diseño del cartel original (barras negras, logo, tipografía de la carta).

Se guarda sola mientras se edita — no hay que pulsar nada para guardar. El mismo listado se ve igual desde cualquier ordenador o móvil.

## Cómo se usa

1. Abrir la web.
2. Hacer clic en cualquier nombre o precio para editarlo. Al hacer clic fuera, se guarda solo (abajo aparece "Guardando…" y luego "Guardado ✓").
3. **✕** junto a una línea la borra; **+ añadir línea** añade un producto nuevo a esa sección.
4. **✕** junto al título de una sección (ej. "VINOS") borra toda la sección; **+ añadir sección** crea una nueva.
5. **Imprimir / Descargar PDF**: abre el diálogo de impresión del navegador; eligiendo "Guardar como PDF" se obtiene el PDF listo para imprimir.
6. **↺ Precios originales**: borra los cambios y vuelve a los precios con los que se creó la página.

Si no hay conexión a internet en el momento de guardar, el cambio se queda en ese dispositivo y se sincroniza en cuanto vuelva la conexión.

### Edición protegida con contraseña (opcional)

Si está configurada, la web se abre en modo "solo lectura" y aparece un botón **🔓 Desbloquear edición**. Quien conozca la contraseña la introduce una vez por dispositivo — queda recordada en ese navegador hasta que se pulse **🔒 Bloquear edición**.

## Estructura del proyecto

```
index.html       la página (estructura)
css/style.css    todos los estilos, incluida la vista de impresión y la de móvil
js/app.js        los datos de partida y la lógica (editar, guardar, imprimir, candado)
logo.png         logo de El Trece
api/precios.js   función que guarda los precios de forma centralizada
data/precios.json  los precios actuales
```
