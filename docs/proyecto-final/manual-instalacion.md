# Manual de instalación, configuración y uso

Proyecto de Ingeniería del Software II · Prof. Erick Chaves
Menú digital y pedidos por WhatsApp de Kairos Foods · Versión del documento: 3 (2026-12-07: se agrega el pie de página y se aclara lo de las fotos)

Este manual sirve para que cualquier persona corra el proyecto en su computadora, corra las pruebas y vea el sitio como quedaría publicado. No hace falta cuenta en ningún servicio: el sitio es estático y no tiene servidor ni base de datos.

## 1. Requisitos

- Node.js (incluye npm)
  - Versión: 22.22.2 o más reciente dentro de la 22, o 24.15.0 o más reciente (también 26+)
  - Cómo revisarla: `node -v`
  - Dónde se consigue: https://nodejs.org (versión LTS)
- npm
  - Versión: la que trae Node (probado con 11.12.1)
  - Cómo revisarla: `npm -v`
  - Dónde se consigue: viene con Node.js
- Git
  - Versión: cualquiera reciente (probado con 2.53)
  - Cómo revisarla: `git --version`
  - Dónde se consigue: https://git-scm.com
- Navegador
  - Chrome, Edge, Firefox o Safari recientes

Por qué esa versión de Node: las pruebas usan jsdom 30, que exige `^22.22.2 || ^24.15.0 || >=26.0.0`. `package.json` declara ese rango en `engines`. Con una versión más vieja, `npm ci` muestra un aviso `EBADENGINE` (lo dispara jsdom) pero sigue: es la señal para actualizar Node antes de seguir.

Probado en Windows 10 con Node 24.15.0, npm 11.12.1 y Git 2.53. La revisión automática de GitHub Actions corre en Ubuntu con la versión LTS de Node.

Espacio: unos 200 MB, casi todo de `node_modules`.

## 2. Obtener el código

El repositorio es privado: hace falta que el dueño te agregue como colaborador (`README.md` → "Agregar al profesor al repositorio"; los compañeros, igual).

```bash
git clone https://github.com/AlvaradoJos/kairos-menu.git
cd kairos-menu
```

Sin acceso a GitHub (por ejemplo, el día de la defensa sin internet): copiar la carpeta del proyecto en una llave USB sin `node_modules` ni `dist`, y llevar también una copia de `node_modules` ya instalada en una computadora con el mismo sistema operativo, por si no hay red para `npm ci`.

## 3. Instalar dependencias

```bash
npm ci
```

`npm ci` instala exactamente las versiones de `package-lock.json`. Tarda uno o dos minutos la primera vez y necesita internet.

## 4. Configurar el número de WhatsApp (opcional)

Sin este paso el sitio funciona igual, pero el botón de enviar dice "Número pendiente" y no abre WhatsApp.

```bash
cp .env.example .env            # Linux, macOS o Git Bash
Copy-Item .env.example .env     # PowerShell
```

Abrir `.env` y escribir un número de pruebas, con código de país y solo dígitos:

```
VITE_WHATSAPP_NUMBER=506XXXXXXXX
```

Reglas:
- Nunca el número real del negocio: los pedidos de prueba le llegarían a Kairos.
- `.env` no se sube al repositorio (`.gitignore` lo excluye).
- Después de cambiar `.env`, detener y volver a correr `npm run dev`.

## 5. Correr el sitio

```bash
npm run dev
```

Abrir http://localhost:5173. Para verlo en un celular conectado a la misma red wifi:

```bash
npm run dev -- --host
```

y abrir en el celular la dirección "Network" que muestra la terminal. Compartir la ubicación (pedidos express) solo funciona en `localhost` o en HTTPS: desde el celular por la red local el navegador la bloquea y el sitio muestra el aviso; el pedido se envía igual.

## 6. Correr las pruebas y las revisiones

```bash
npm test           # 184 pruebas con Vitest
npm run typecheck  # chequeo de tipos de TypeScript
npm run build      # genera el sitio publicable en dist/
```

Resultado esperado de `npm test`:

```
 Test Files  20 passed (20)
      Tests  184 passed (184)
```

Para ver el detalle de cada prueba: `npx vitest run --reporter=verbose`.

## 7. Ver la versión de producción

```bash
npm run build
npm run preview
```

Abrir http://localhost:4173. Es exactamente lo que se publicaría en GitHub Pages.

## 8. Uso para el cliente

Recorrido completo del sitio, con las capturas de `docs/proyecto-final/capturas/`.

1. Menú y categorías (captura 01 y 02). El cliente entra al sitio y ve el menú completo, agrupado en las 11 categorías de `menu.json`. La barra de arriba lleva directo a cualquier sección.
2. Platillo con opciones (captura 03). Al tocar un platillo que tiene tamaño, proteína o adicionales, se abre una ventana para elegir. El botón de agregar ya muestra el precio calculado con lo elegido.
3. Carrito (captura 04). Después de agregar algo, aparece abajo una barra fija con la cantidad de platillos y el total. Se guarda en el celular, así que si el cliente cierra el sitio y vuelve a entrar, el carrito sigue ahí.
4. "Ver pedido" (captura 05). Desde esa barra se abre el detalle del pedido: cada línea con su cantidad, nota y botón para quitarla.
5. Datos del pedido. Más abajo, el cliente llena el nombre, elige si va a recoger o si quiere entrega Express, y el método de pago. Si falta algo, el sitio marca el campo en rojo y no deja enviar (captura 06). Con todo lleno, se ve así (captura 07).
6. Ubicación opcional, solo en Express. Si el cliente toca "Compartir mi ubicación", el navegador le pide permiso para usar el GPS. Esto solo funciona si el sitio está en HTTPS (GitHub Pages lo es) o en `localhost`; desde la red local con `--host` el navegador la bloquea y el sitio avisa, pero el pedido se puede enviar igual con la dirección escrita.
7. Envío por WhatsApp. Al tocar "Enviar por WhatsApp" se abre WhatsApp con el mensaje ya armado: platillos, opciones, total y los datos del pedido.
8. "¿Ya enviaste tu pedido?" (captura 08). Al volver al sitio, se pregunta esto antes de vaciar el carrito, porque el sitio no tiene forma de saber si el mensaje se mandó de verdad.
9. Cambio de idioma. El botón ES/EN de arriba cambia toda la interfaz y el menú. El mensaje que llega al negocio siempre se arma en español, para que el negocio no tenga que leer en otro idioma.
10. Pie de página. Al final del sitio el cliente ve el horario de atención, la dirección del local, las redes sociales del negocio y el enlace "Ver en Google Maps" (en inglés, "View on Google Maps").

## 9. Uso para el negocio

El pedido le llega al negocio como un mensaje normal de WhatsApp, con todo lo que el cliente escogió, el total y el tipo de entrega. No hay ninguna pantalla ni aplicación aparte que revisar: el negocio contesta el mensaje como contestaría cualquier otro chat.

El costo del envío no lo calcula el sitio. Si el cliente compartió su ubicación, el mensaje trae el enlace para verla en el mapa, y el negocio da el precio del envío respondiendo en el mismo chat.

Cambiar un precio o un platillo se hace editando `menu.json`, sin tocar nada del código (`README.md`, sección "Cambiar precios, platillos o descripciones"). En resumen: se busca el platillo por nombre, se cambia el número del precio y se corre `npm test` antes de subir el cambio, para confirmar que nada quedó mal escrito.

## 10. Datos de prueba

Para probar el sitio sin usar datos reales de ningún cliente:

- Nombre: `Ana`
- Dirección: `Barrio X, 200 m sur de la iglesia`
- Número de WhatsApp: cualquier número sintético con código de país, por ejemplo `50600000000` (nunca el número real del negocio)
- Platillos: Bacon & Chesse (con pechuga de pollo y papas fritas de adicional) y Típico

Estos son los mismos datos que usan las pruebas automáticas (`04-pruebas.md`, sección 1.4), así que lo que se ve en una demo en vivo es exactamente lo que ya está probado.

## 11. Limitaciones conocidas

- El cliente tiene que tocar "Enviar" en WhatsApp para que el pedido salga de verdad. El sitio abre WhatsApp con el mensaje listo, pero no puede mandarlo por su cuenta.
- El sitio no sabe si el pedido se envió. Por eso pregunta "¿Ya enviaste tu pedido?" antes de vaciar el carrito.
- Compartir la ubicación necesita HTTPS y que el cliente dé el permiso. Si alguna de las dos falta, el sitio avisa y deja seguir con la dirección escrita.
- No hay fotos de los platillos, porque el negocio no tiene fotos propias de sus platillos. No se usan fotos de stock ni generadas.
- El costo de envío se acuerda por el chat de WhatsApp; el sitio no lo calcula.
- No hay pagos en línea, cuentas de cliente, panel de administración ni seguimiento del estado del pedido. El método de pago que el cliente elige es solo una preferencia que viaja en el mensaje; el cobro se hace al entregar o recoger.

## 12. Problemas comunes

| Síntoma | Causa | Solución |
|---|---|---|
| `npm ci` muestra `EBADENGINE` o `npm test` falla con errores de jsdom | Node más viejo que 22.22.2 / 24.15.0 | Instalar la versión LTS de https://nodejs.org y repetir desde el paso 3 |
| `npm ci` dice que falta `package-lock.json` | Se copió el proyecto sin ese archivo | Copiarlo del repositorio; no usar `npm install` en su lugar |
| El botón dice "Número pendiente" | Falta `.env`, el número está vacío o tiene otro formato | Revisar el paso 4 y reiniciar `npm run dev` |
| El puerto 5173 está ocupado | Otro programa lo usa | Vite usa el siguiente puerto libre y lo dice en la terminal |
| "Compartir mi ubicación" muestra un aviso | Se abrió desde la red local (sin HTTPS) o se negó el permiso | Normal; probarla en `localhost` o en el sitio publicado |
| Una prueba falla por tiempo (`Test timed out`) en una computadora lenta | La computadora está muy cargada | Cerrar programas y repetir; si sigue, `npx vitest run --no-file-parallelism` |

## 13. Preparación para la defensa

Antes de la defensa, la computadora principal y una de respaldo deben tener el proyecto corriendo. Lista de revisión para cada una, el día antes:

- [ ] `node -v` muestra 22.22.2+ o 24.15.0+.
- [ ] `git pull` en la rama que se va a presentar.
- [ ] `npm ci` sin errores.
- [ ] `.env` con el número de pruebas.
- [ ] `npm test`, `npm run typecheck` y `npm run build` en verde.
- [ ] `npm run dev` abre el sitio y se puede armar un pedido completo.
- [ ] Celular con WhatsApp para recibir el pedido de prueba en vivo.

| Integrante | Sistema operativo | Node | Lista completa |
|---|---|---|---|
| Computadora usada para el cierre de la documentación | Windows 11 Pro | v24.13.1 | `npm ci`: 97 paquetes instalados, 0 vulnerabilidades (avisos `EBADENGINE`: esta Node es 24.13.1, un poco por debajo del rango pedido). `npm test`: 182 de 182 pruebas en 20 archivos. `npm run typecheck`: sin errores. `npm run build`: build generado sin errores. |

Los demás integrantes pueden agregar su fila al correr la lista.
