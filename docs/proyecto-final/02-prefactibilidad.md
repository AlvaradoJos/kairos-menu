# Semana 2 · Prefactibilidad y planificación

Proyecto de Ingeniería del Software II · Prof. Erick Chaves
Peso: 15 % · Entrega: lunes 16 de noviembre de 2026
Equipo: Grupo 1 · Versión del documento: 1 (2026-11-07)

> Precios tomados de menu.json el 2026-11-22; si cambian, menu.json manda.

Este documento parte de la propuesta (`01-propuesta.md`). Los códigos A1…A12 son las funcionalidades del alcance de la versión 1 definido allí.

---

## 1. Prefactibilidad técnica

### 1.1 Tecnologías

| Tecnología | Versión en el repo | Para qué | Por qué es factible |
|---|---|---|---|
| Node.js / npm | Node 22 o más reciente (probado con Node 24.15.0 y npm 11.12.1) | Instalar dependencias y correr los comandos | Gratis, multiplataforma (Windows, macOS, Linux). |
| Vite | 8.3.5 | Servidor de desarrollo y build del sitio estático | Arranca en segundos y genera `dist/` listo para publicar. Tiene guía oficial para GitHub Pages. |
| React | 19.3.1 | Interfaz por componentes | Biblioteca muy documentada; el equipo trabaja componente por componente. |
| TypeScript | 7.0.2 | Tipos para el menú, el carrito y el pedido | Detecta errores antes de correr (`npm run typecheck`). |
| Vitest + Testing Library + jsdom | Vitest 5.0.5 | Pruebas unitarias, de integración y de componentes | Usa la misma configuración de Vite; hoy hay 109 pruebas en 12 archivos, todas en verde. |
| GitHub Actions | Workflow `.github/workflows/deploy.yml` | Correr pruebas, tipos y build en cada push y pull request; publicar | Gratis para repos públicos; las actions están fijadas por SHA. |
| GitHub Pages | — | Hosting del sitio estático | Gratis en repos públicos. Límites: sitio publicado de 1 GB y ancho de banda "suave" de 100 GB al mes; el build de `dist/` pesa mucho menos. |
| `@fontsource` (Poppins, Kaushan Script) | 5.3.0 | Fuentes servidas desde el propio sitio | Evita depender de Google Fonts y permite una CSP estricta (ADR 5). |

### 1.2 Infraestructura

- **Sin servidor ni base de datos.** El sitio es HTML, CSS, JS e imágenes estáticos (ADR 1).
- **Datos del menú:** `menu.json` en el repo, leído en el build (ADR 2).
- **Carrito:** `localStorage` del celular del cliente, con la clave `kairos.cart.v1`.
- **Envío del pedido:** un enlace `https://api.whatsapp.com/send?phone=<número>&text=<mensaje>` que abre WhatsApp en el celular del cliente.
- **Integración continua y despliegue:** GitHub Actions con dos trabajos. `check` corre pruebas, tipos y build; `deploy` publica solo desde `main` y solo si la variable del repo `PUBLICAR` vale `true` (ADR 4).
- **Costo mensual:** ₡0 mientras el repo sea público y se use GitHub Pages.

### 1.3 Experiencia del equipo

| Integrante | HTML/CSS | JavaScript/TypeScript | React | Pruebas | Git/GitHub |
|---|---|---|---|---|---|
| Isaac Ramírez González | Básico | Básico | Básico | Básico | Básico |
| José Alvarado Montero | Básico | Básico | Básico | Básico | Básico |
| Sebastián Leiva Aguilar | Básico | Básico | Básico | Básico | Básico |
| Víctor Zúñiga Villalobos | Básico | Básico | Básico | Básico | Básico |

Escala sugerida: 0 = nunca lo ha usado, 1 = lo ha usado en clase, 2 = lo ha usado en un proyecto, 3 = lo domina.

**Plan para nivelar:** cada integrante hace un recorrido guiado del código (sección 3.3) y escribe o modifica al menos una prueba en la semana 4, para poder explicar cualquier parte en la defensa.

### 1.4 Riesgos de integración

| Riesgo | Mitigación |
|---|---|
| El enlace de WhatsApp cambia de comportamiento o muestra mal caracteres especiales (ya pasó con los emojis en `wa.me`, D-01). | Mensaje sin emojis (ADR 3), prueba automática que lo verifica y prueba manual en un celular real antes de publicar. |
| Ruta base distinta en GitHub Pages (`/<repo>/`) rompe enlaces a JS, logo o fuentes. | El workflow pasa `BASE_PATH` desde `actions/configure-pages`; ya se verificó un build con ruta base (`docs/lanzamiento.md`). |
| `localStorage` bloqueado (modo privado) o con datos viejos. | `loadCart` devuelve un carrito vacío ante cualquier error y descarta líneas de platillos que ya no existen (pruebas en `storage.test.ts`). |
| Diferencias de versión de Node entre computadoras del equipo. | Versión mínima documentada (Node 22) y `package-lock.json` en el repo; instalar con `npm ci`. |
| Un cambio en `menu.json` rompe el sitio. | Prueba que compara el sitio contra `menu.json` y valida precios e ids; el workflow no publica si falla. |
| GitHub Pages no publica porque el repo es privado. | Decisión pendiente (sección 3.4): repo público, plan pago u otro hosting. Respaldo para la defensa: `npm run preview` en local. |

**Conclusión técnica:** factible. Todo el stack es gratuito, ya está montado y probado, y no requiere servicios que el equipo deba administrar.

## 2. Prefactibilidad operativa

### 2.1 Usuarios

- **Cliente:** pide desde su celular, para recoger o express. Solo necesita un navegador y WhatsApp.
- **Personal del negocio:** recibe el mensaje en el WhatsApp del negocio y responde para confirmar el pedido, el envío y el pago. No tiene que aprender un sistema nuevo.
- **Equipo de desarrollo:** cambia precios en `menu.json` y publica con un push a `main`.

### 2.2 Proceso de pedido

```mermaid
sequenceDiagram
    actor C as Cliente
    participant S as Sitio (celular)
    participant W as WhatsApp del cliente
    actor N as Negocio
    C->>S: Abre el enlace o el QR
    C->>S: Elige platillos y opciones
    S->>S: Calcula totales y guarda el carrito
    C->>S: Llena nombre, tipo, dirección y pago
    S->>S: Valida el formulario
    S->>W: Abre WhatsApp con el mensaje escrito
    C->>W: Revisa y toca Enviar
    W->>N: Llega el pedido completo
    N->>C: Confirma pedido, envío y pago
```

**Proceso actual del negocio:** Hoy los pedidos le llegan al negocio por su número de WhatsApp, y el negocio tarda aproximadamente 15 minutos en contestar. La página busca facilitar ese proceso: el cliente arma el pedido completo y lo envía por ese mismo canal.

### 2.3 Acceso desde el celular

- Diseño mobile-first, probado a 390 px de ancho sin scroll horizontal.
- Sin instalar nada ni crear cuenta.
- Lighthouse móvil (2026-10-22): rendimiento 96, accesibilidad 100, buenas prácticas 100, SEO 100.
- Logo en WebP de 35 KB y fuentes servidas desde el sitio para cargar rápido con datos móviles.

### 2.4 Accesibilidad

- Controles de 44 px o más.
- Las ventanas (opciones del platillo, pedido) mueven el foco adentro y lo devuelven al cerrar.
- Avisos para lector de pantalla al agregar un platillo (`role="status"`).
- Movimiento corto, con alternativa para `prefers-reduced-motion`.
- Colores de la marca con contraste legible: texto blanco y amarillo sobre negro, sin texto sobre el humo.

### 2.5 Condiciones de uso

- El cliente necesita conexión a internet y WhatsApp instalado (o WhatsApp Web en computadora).
- El pedido no queda confirmado al enviarlo: el negocio lo confirma por WhatsApp.
- Según la conversación con el dueño, el negocio acepta efectivo, tarjeta y SINPE Móvil.
- El costo de envío lo acuerdan el cliente y el negocio por WhatsApp al confirmar el pedido.

**Conclusión operativa:** factible, siempre que el negocio acepte confirmar cada pedido a mano por WhatsApp.

## 3. Tiempo y recursos

### 3.1 Tareas

| # | Tarea | Semana | Rol responsable | Depende de |
|---|---|---|---|---|
| T1 | Entrevista con el negocio y resumen | 1–2 | Coordinación | Disponibilidad del negocio |
| T2 | Propuesta y acta (01) | 1 | Todos | — |
| T3 | Prefactibilidad y planificación (02) | 2 | Documentación | T2 |
| T4 | Cada integrante instala y corre el proyecto | 2 | Todos | Manual de instalación |
| T5 | Sacar el número de WhatsApp del código a una variable de entorno | 3 | Repositorio y despliegue | — |
| T6 | Revisar el flujo de punta a punta y completar lo que falte | 3 | Programación | — |
| T7 | Capturas de pantallas, diseño y modelo de datos (03) | 3 | Interfaz | T6 |
| T8 | README, convención de ramas y commits, `.env.example` | 3 | Repositorio y despliegue | T5 |
| T9 | Plan de pruebas, matriz y pruebas nuevas (04) | 4 | Calidad | T6 |
| T10 | Registro y corrección de defectos, regresión | 4 | Programación + Calidad | T9 |
| T11 | Revisión de código | 4 | Todos (en pares) | T10 |
| T12 | Datos pendientes del negocio en `menu.json` y `config.ts` | 2–5 | Coordinación | Respuestas del negocio |
| T13 | Despliegue con número de pruebas (con OK) | 5 | Repositorio y despliegue | T5, decisión del repo |
| T14 | Manual de instalación, informe final, guion de defensa | 5 | Documentación + todos | T13 |
| T15 | Ensayo de la defensa | 5 | Todos | T14 |

### 3.2 Disponibilidad del equipo

| Integrante | Horas por semana | Días y horas disponibles |
|---|---|---|
| Los cuatro integrantes | 4 | Se coordina todos los días por el grupo de WhatsApp |

### 3.3 Herramientas

- Editor: el que prefiera cada integrante (por ejemplo VS Code).
- Git y GitHub (repositorio `kairos-menu`, pull requests, Actions y Pages).
- Navegador con herramientas de desarrollo (Chrome) y un celular real para probar el enlace de WhatsApp.

### 3.4 Dependencias

- **Negocio:** datos pendientes, entrevista y permiso para el número de pruebas y para hacer público el repo.
- **Número de WhatsApp de pruebas:** un número de pruebas distinto al del negocio, que se guarda solo en el archivo `.env` de cada computadora y no en el repositorio.
- **Decisión del repo:** repositorio público, porque GitHub Pages es gratis.
- **Profesor:** acceso al repo. Correo institucional: erick.chaves2@ulatina.net.

### 3.5 Respaldo para la defensa

Si falla internet durante la defensa, usamos el sitio corriendo en una computadora del equipo con `npm run preview`, y como respaldo una copia de `dist/` en una memoria USB. Antes de la defensa corremos la lista de revisión del manual (sección 13) en la computadora principal y en una de respaldo.

## 4. Soluciones similares

| Solución | Qué hace | Costo para el negocio | En qué se diferencia Kairos |
|---|---|---|---|
| **Apps de delivery** (Uber Eats, Rappi y otras) | Catálogo, pedido, pago en línea y repartidor propio de la plataforma. | Comisión por pedido; los restaurantes de Costa Rica han pedido bajarla a la mitad. | Kairos no cobra comisión ni da repartidor; el negocio maneja su propio express y su relación con el cliente. |
| **Biko.cr** (app costarricense) | App de delivery local. | Mensualidad fija (USD 80 al mes según La República) en vez de comisión. | Kairos no tiene mensualidad. |
| **Catálogo y carrito de WhatsApp Business** | El negocio sube productos a su catálogo y el cliente arma un carrito dentro del chat. | Gratis. | No maneja bien tamaños con precio propio, elección de proteína ni adicionales; no pide dirección ni método de pago con validación; el menú hay que cargarlo a mano en la app. |
| **Menús QR genéricos** (Meniu, MENU TIGER y similares) | Menú digital por QR, algunos con pedidos por WhatsApp. | Planes de pago mensuales en la mayoría. | Kairos está hecho a la medida del menú (51 platillos con sus reglas), con la marca propia, sin mensualidad y con el código y los datos del negocio bajo su control. |
| **Foto del menú por WhatsApp o Instagram** (lo que hay hoy) | El cliente lee la imagen y escribe el pedido. | Gratis. | Kairos calcula el total, pide los datos que faltan y deja el mensaje listo. |

**Aporte de Kairos:** un menú digital a la medida, sin costo mensual ni comisión, que envía el pedido completo y con el total calculado por el canal que el negocio ya usa, y que el negocio puede cambiar editando un solo archivo.

El equipo abrió cada fuente y confirmó los datos el lunes 30 de noviembre de 2026.

## 5. Requisitos funcionales priorizados

### Requisitos del informe de investigación

Estos son los requisitos oficiales del informe de investigación. Los RT y RNT de más abajo son el detalle técnico de cómo el repo los implementa.

RF-01 Menú por categorías. La página muestra los productos agrupados por categoría, cada uno con su nombre, descripción y precio.
RF-02 Carrito. El cliente puede agregar productos y cambiar las cantidades.
RF-03 Notas por producto. El cliente puede escribir indicaciones o notas para los productos del carrito.
RF-04 Tipo de pedido. El cliente elige si el pedido es Express (a domicilio) o para recoger en el local.
RF-05 Dirección para Express. Si elige Express, el cliente escribe su dirección y una referencia para ubicar la casa.
RF-06 Ubicación exacta en pedidos Express. El pedido incluye la ubicación exacta del cliente, enviada como enlaces de Google Maps y Waze dentro del mensaje. Si el celular no comparte la ubicación, el cliente puede escribir la dirección a mano. La ubicación solo se comparte con su permiso. Este requerimiento lo pidió el dueño de la soda.
RF-07 Resumen del pedido. La página presenta un resumen con los productos, cantidades, notas, total y los datos del tipo de pedido.
RF-08 Datos adicionales del pedido. El resumen incluye obligatoriamente el nombre del cliente y el método de pago elegido. Elegir el método de pago no significa que el sistema procese pagos en línea.
RF-09 Pedido por WhatsApp. Al terminar, el pedido se arma como un mensaje listo para enviar al WhatsApp de la soda. El cliente lo envía él mismo.
RF-10 Español e inglés. El menú y el pedido están disponibles en los dos idiomas.
RF-11 Información del local. La página muestra el horario y la ubicación de la soda.
RF-12 Hora para recoger. Si el cliente elige recoger en el local, indica la hora en que pasará por su pedido.
RF-13 Opciones del platillo. Cuando un platillo tiene tamaños, opciones o adicionales, el cliente los elige antes de agregarlo al carrito y el precio se actualiza según lo elegido.

RNF-01 Facilidad de uso en celular. La página debe poder usarse con comodidad desde un teléfono.
RNF-02 Menú actualizable. Los productos y precios cambian, así que debe acordarse con el negocio cómo mantener el menú al día.
RNF-03 Acceso desde el navegador. Se usa desde el navegador del celular, sin instalar ninguna aplicación.
RNF-04 Sin costos adicionales de mensajería. El envío de pedidos por WhatsApp no debe generar cobros para el negocio.
RNF-05 Privacidad de la ubicación. La ubicación solo se comparte si el cliente da su permiso.

Prioridades del informe: imprescindible RF-01, 02, 04, 05, 06, 07, 08, 09, 13 y RNF-01, 03, 04, 05. Deseable RF-03, 10, 12 y RNF-02. Opcional RF-11.

RNF-03 y RNF-04 del informe son decisiones de arquitectura (sitio estático y pedido por un enlace de WhatsApp) y no funcionalidades con pantalla propia: [ADR 1: Sitio estático con pedidos por WhatsApp](../adr/0001-sitio-estatico-con-pedidos-por-whatsapp.md) explica por qué el sitio no necesita instalarse (RNF-03) y por qué el enlace de WhatsApp no genera costo por conversación al negocio (RNF-04); el detalle de esa segunda razón también está en `01-propuesta.md` §4.2.

**Equivalencias** (requisito del informe → requisitos técnicos del repo que lo implementan)

| Requisito del informe | Requisitos técnicos (RT / RNT) |
|---|---|
| RF-01 | RT-01, RT-02 |
| RF-02 | RT-04, RT-05, RT-06, RT-07 |
| RF-03 | RT-03, RT-07 |
| RF-04 | RT-08 |
| RF-05 | RT-08 |
| RF-06 | RT-16 |
| RF-07 | RT-07, RT-09 |
| RF-08 | RT-08 |
| RF-09 | RT-09, RT-12, RT-13 |
| RF-10 | RT-17 |
| RF-11 | RT-14 |
| RF-12 | RT-18 |
| RF-13 | RT-03 |
| RNF-01 | RNT-01, RNT-02 |
| RNF-02 | RNT-04 |
| RNF-03 | Decisión de arquitectura, ADR 1 |
| RNF-04 | Decisión de arquitectura, ADR 1, `01-propuesta.md` §4.2 |
| RNF-05 | RT-16 |

### Requisitos técnicos del repo

Prioridad: **I** = imprescindible, **D** = deseable, **O** = opcional.

| ID | Requisito | Prioridad | Alcance (01) | Estado |
|---|---|---|---|---|
| RT-01 | Mostrar el menú completo por categorías, leído de `menu.json`, con precios en formato ₡3.800. | I | A1 | Hecho |
| RT-02 | Navegar entre categorías con una barra fija que marca la sección visible. | D | A2 | Hecho |
| RT-03 | Elegir tamaño, proteína, adicionales, notas y cantidad de un platillo, con el precio calculado. | I | A3 | Hecho |
| RT-04 | Agregar platillos sin opciones con un solo toque. | D | A3 | Hecho |
| RT-05 | Calcular el total del carrito y combinar líneas iguales. | I | A4 | Hecho |
| RT-06 | Guardar el carrito en el celular y descartar líneas inválidas al cargarlo. | D | A4 | Hecho |
| RT-07 | Cambiar cantidades, quitar platillos y editar notas en "Tu pedido". | I | A5 | Hecho |
| RT-08 | Validar el formulario: nombre, tipo, método de pago y dirección si es express. | I | A6 | Hecho |
| RT-09 | Armar el mensaje del pedido y abrir WhatsApp con el texto listo. | I | A7 | Hecho |
| RT-10 | Marcar precios y costos por confirmar en la tarjeta, la barra del carrito y el mensaje. | I | A8 | Hecho |
| RT-11 | Preguntar "¿Ya enviaste tu pedido?" al volver, sin vaciar el carrito solo. | D | A9 | Hecho |
| RT-12 | Desactivar el envío si no hay número de WhatsApp configurado. | I | A7 | Hecho |
| RT-13 | Tomar el número de WhatsApp de una variable de entorno, para usar uno de pruebas en la demo. | I | A12 | Hecho (semana 3) |
| RT-14 | Mostrar horario, dirección y redes en el pie de página cuando estén definidos. | O | — | Hecho (sin datos aún) |
| RT-15 | Sumar el costo de envío al total cuando esté definido. | O | — | Hecho (sin dato aún) |
| RT-16 | En pedidos express, permitir compartir la ubicación del GPS (opcional) y agregar un enlace de Google Maps al mensaje; si no hay permiso o GPS, avisar y dejar enviar igual. | D | A13 | Hecho (cambio de alcance 2026-11-18) |
| RT-17 | Textos del menú y del pedido en español e inglés. El mensaje de WhatsApp se envía siempre en español por diseño, para que quien atiende lo lea igual; si el cliente usa inglés, se agrega la línea "Idioma del cliente: inglés". | D | A14 | Hecho |
| RT-18 | Hora para recoger en pedidos para recoger. Campo opcional; solo aparece en el mensaje si el pedido es para recoger y el cliente la llenó. | D | A6 | Hecho |

**Requisitos no funcionales**

| ID | Requisito | Prioridad |
|---|---|---|
| RNT-01 | Funciona en un celular de 360–390 px de ancho sin scroll horizontal. | I |
| RNT-02 | Controles de 44 px o más, foco manejado en ventanas y textos con contraste legible. | I |
| RNT-03 | Lighthouse móvil de 90 o más en rendimiento y accesibilidad. | D |
| RNT-04 | Ningún precio fuera de `menu.json`; ningún dato del negocio inventado. | I |
| RNT-05 | Sin recursos de terceros; CSP que solo permite el propio sitio. | D |
| RNT-06 | No se publica si fallan pruebas, tipos o build. | I |

## 6. Historias de usuario

**HU-01 · Ver el menú** (RT-01, RT-02)
Como cliente, quiero ver el menú ordenado por categorías en mi celular, para encontrar rápido lo que se me antoja.
- Dado que abro el sitio, entonces veo las 11 categorías y los 51 platillos con nombre, descripción (si tiene) y precio con formato ₡3.800.
- Dado un platillo con tamaños, entonces su precio dice "desde" el precio más bajo.
- Dado que toco una categoría en la barra, entonces la página baja hasta esa sección y la categoría queda marcada.
- Dado un platillo con `por_confirmar` en `menu.json`, entonces se muestra "Precio por confirmar".

**HU-02 · Armar un platillo** (RT-03, RT-04)
Como cliente, quiero elegir tamaño, proteína y adicionales, para que el pedido salga como lo quiero.
- Dado un platillo con opciones, cuando toco **+**, entonces se abre una ventana con tamaño, proteína, adicionales, notas y cantidad.
- Dado que elijo tamaño Grande y marco "Papas fritas", entonces el botón muestra (precio Grande + ₡1.200) × cantidad.
- Dado un platillo sin opciones, cuando toco **+**, entonces se agrega directo con cantidad 1 y se anuncia "Agregado: <nombre>".
- Dado un platillo con elección de proteína, entonces la primera opción viene marcada, así que el platillo nunca se agrega sin proteína, y la elegida aparece en el carrito y en el mensaje.

**HU-03 · Revisar el carrito** (RT-05, RT-06, RT-07)
Como cliente, quiero ver cuánto llevo y corregir mi pedido, para no equivocarme antes de enviarlo.
- Dado que agrego un platillo, entonces aparece una barra con "N platillos · ₡total · Ver pedido".
- Dado que agrego dos veces el mismo platillo con las mismas opciones, entonces queda una sola línea con cantidad 2.
- Dado que cambio la cantidad o quito una línea, entonces el total se recalcula.
- Dado que cierro y vuelvo a abrir el sitio en el mismo celular, entonces el carrito sigue ahí.
- Dado un carrito guardado con un platillo que ya no existe en el menú, entonces esa línea se descarta y las demás se conservan.

**HU-04 · Enviar el pedido** (RT-08, RT-09, RT-12)
Como cliente, quiero mandar el pedido ya escrito por WhatsApp, para no tener que redactarlo.
- Dado que falta el nombre, el tipo o el método de pago, cuando toco "Enviar por WhatsApp", entonces veo un mensaje debajo de cada campo que falta y no se abre WhatsApp.
- Dado que elijo express sin dirección, entonces veo "Falta la dirección".
- Dado un formulario válido, cuando toco "Enviar por WhatsApp", entonces se abre WhatsApp con un mensaje que trae cada platillo, sus opciones, sus adicionales, el total, el nombre, el tipo, la dirección (si es express) y el método de pago.
- Dado que el total del mensaje se compara con el del carrito, entonces son iguales.
- Dado que no hay número configurado, entonces el botón dice "Número pendiente" y está desactivado.

**HU-05 · Saber qué falta confirmar** (RT-10, RT-15)
Como negocio, quiero que el pedido diga qué precios están por confirmar, para no comprometerme con un precio que no he aprobado.
- Dado un pedido express sin costo de envío configurado, entonces el mensaje termina con "Costo de envío por confirmar".
- Dado un desayuno con nota (adicionales sin precio), entonces el mensaje dice que los adicionales están por confirmar.
- Dado un platillo con precio por confirmar, entonces la barra del carrito muestra el total como aproximado y el mensaje lo avisa.
- Dado un costo de envío configurado, entonces aparece una línea "Envío" y se suma al total.

**HU-06 · No perder el pedido** (RT-11)
Como cliente, quiero decidir cuándo se vacía mi carrito, para no perderlo si WhatsApp no se abrió.
- Dado que envié el pedido y vuelvo al sitio, entonces se me pregunta "¿Ya enviaste tu pedido?".
- Cuando elijo "Sí, vaciar carrito", entonces el carrito queda vacío.
- Cuando elijo "No, volver al pedido", entonces el carrito se conserva.

**HU-07 · Cambiar un precio** (RNT-04, RNT-06)
Como equipo de desarrollo, quiero cambiar un precio en un solo archivo, para no dejar precios distintos en el sitio.
- Dado que cambio un precio en `menu.json`, entonces el sitio muestra el nuevo precio sin tocar otro archivo.
- Dado que dejo un platillo sin precio ni tamaños, o con un `id` repetido, entonces `npm test` falla y el workflow no publica.

**HU-08 · Probar sin molestar al negocio** (RT-13)
Como integrante del equipo, quiero que la demo use un número de WhatsApp de pruebas, para que los compañeros puedan pedir sin escribirle al negocio.
- Dado que defino el número en una variable de entorno, entonces el sitio lo usa al armar el enlace de WhatsApp.
- Dado que no defino la variable, entonces el botón dice "Número pendiente".
- Dado el repo, entonces el número real del negocio no aparece en el código, en las pruebas, en los ejemplos ni en las capturas.

**HU-09 · Mandar mi ubicación** (RT-16)
Como cliente que pide express, quiero mandar mi ubicación del celular, para que el negocio encuentre la casa y calcule el envío.
- Dado que elijo express, entonces veo el botón "Compartir mi ubicación"; si elijo recoger, no lo veo.
- Dado que doy permiso y el GPS responde, entonces el mensaje trae una línea `Ubicación:` con un enlace de Google Maps, debajo de la dirección.
- Dado que compartí la ubicación, cuando toco "Quitar ubicación", entonces el mensaje ya no la trae.
- Dado que no doy permiso, o el navegador no tiene GPS, entonces veo un aviso corto y puedo enviar el pedido sin ubicación.
- Dado que compartí la ubicación, entonces la dirección sigue siendo obligatoria.

## 7. Arquitectura inicial

### 7.1 Componentes y flujo de datos

```mermaid
flowchart LR
    subgraph Repo["Repositorio (build)"]
        MJ[menu.json]
        CFG[src/config.ts<br/>y variables de entorno]
    end

    subgraph Datos["src/data"]
        MT[menu.ts<br/>convierte menu.json a tipos]
    end

    subgraph Logica["src/features (lógica pura con pruebas)"]
        PR[menu/price<br/>formato ₡ y precios]
        CA[cart<br/>líneas, totales, combinar]
        ST[cart/storage<br/>guardar y cargar]
        VA[order-form<br/>validación y totales]
        WA[whatsapp/message<br/>mensaje y enlace de WhatsApp]
    end

    subgraph UI["src/components (solo interfaz)"]
        APP[App]
    end

    LS[(localStorage<br/>del celular)]
    WME[api.whatsapp.com → WhatsApp<br/>del cliente]
    NEG[WhatsApp del negocio]

    MJ --> MT --> APP
    CFG --> APP
    APP --> PR
    APP --> CA
    CA <--> ST <--> LS
    APP --> VA
    APP --> WA --> WME --> NEG
```

Regla de diseño: los componentes no calculan precios ni arman el texto del pedido; todo eso está en `src/features/*` y tiene pruebas.

### 7.2 Pantallas

La aplicación es una sola página con vistas que se superponen.

```mermaid
flowchart TD
    H[Encabezado<br/>logo, Pedir por WhatsApp, Ver menú] --> M
    N[Barra de categorías fija] --> M
    M[Menú<br/>tarjetas por categoría] -->|toca + con opciones| IS[Ventana de opciones<br/>tamaño, proteína, adicionales,<br/>notas, cantidad]
    M -->|toca + sin opciones| CB
    IS -->|Agregar| CB[Barra del carrito<br/>N platillos · ₡total · Ver pedido]
    CB --> OV[Tu pedido<br/>líneas + formulario]
    OV -->|Enviar por WhatsApp| WA[WhatsApp]
    WA -->|vuelve al sitio| SD[¿Ya enviaste tu pedido?]
    SD -->|Sí| M
    SD -->|No| OV
    M --> F[Pie de página<br/>horario, dirección, redes]
```

Componentes en el código: `Header`, `SectionNav`, `MenuSectionView` + `ItemCard`, `ItemSheet`, `CartBar`, `OrderView` (incluye la pregunta de envío) y `Footer`.

## 8. Datos sensibles y cómo se protegen

| Dato | Dónde vive | Riesgo | Protección |
|---|---|---|---|
| Número de WhatsApp del negocio | Hoy en `src/config.ts` y en el historial de git | Si el repo se hace público, queda expuesto; los compañeros que prueben la demo le escribirían al negocio. | Moverlo a una variable de entorno (`.env`, excluido por `.gitignore`), usar un número de pruebas en la demo (semana 3) y decidir qué hacer con el historial antes de hacer público el repo. No aparece en ejemplos, pruebas ni capturas. |
| Nombre, dirección y comentario del cliente | Solo en la memoria de la página mientras se llena el formulario; no se guardan en `localStorage` | Que se filtren o se guarden sin permiso. | No hay servidor, base de datos ni analítica: el sitio nunca recibe estos datos. Viajan solo en el mensaje que el cliente envía desde su propio WhatsApp. |
| Ubicación del GPS del cliente (opcional) | Solo en la memoria de la página; no se guarda en `localStorage` | Es un dato personal preciso (la casa del cliente). | Solo se pide si el cliente toca "Compartir mi ubicación" y el navegador pide permiso. Viaja únicamente en el mensaje que el cliente envía; puede quitarla antes de enviar. El sitio no la manda a ningún servidor. |
| Notas del carrito | `localStorage` del celular del cliente | Otra persona con el mismo celular puede verlas. | Solo contienen lo que el cliente escribe sobre su pedido; el cliente puede vaciar el carrito. Se recomienda no escribir datos personales en las notas. |
| Datos de prueba | Pruebas automáticas y capturas | Usar datos reales de personas. | Solo datos sintéticos (por ejemplo "Ana", "Barrio X") y números de ejemplo. |
| Secretos (tokens, contraseñas) | No hay | — | El despliegue usa el token temporal de GitHub Actions; ningún secreto va en el repo. |

Además: la CSP solo permite recursos del propio sitio (ADR 5), los enlaces externos usan `noopener` y el sitio se sirve por HTTPS en GitHub Pages.

Marco legal de referencia: Ley N.° 8968 de Protección de la Persona frente al Tratamiento de sus Datos Personales (Costa Rica). Como el sitio no recolecta ni almacena datos personales en un servidor, no forma una base de datos de clientes.

## 9. Cronograma y control de cambios

### 9.1 Cronograma de 5 semanas

| Semana | Entrega | Tareas | Responsable (rol) | Integrante |
|---|---|---|---|---|
| 1 | Lunes 9 nov 2026 | T1, T2 | Coordinación / todos | Todo el equipo |
| 2 | Lunes 16 de noviembre de 2026 | T1, T3, T4, T12 | Documentación / todos | Todo el equipo |
| 3 | Lunes 23 de noviembre de 2026 | T5, T6, T7, T8, T12 | Repositorio, Programación, Interfaz | Todo el equipo |
| 4 | Lunes 7 de diciembre de 2026 | T9, T10, T11, T12 | Calidad, Programación, todos | Todo el equipo |
| 5 | Lunes 7 de diciembre de 2026 | T13, T14, T15 | Repositorio, Documentación, todos | Todo el equipo |

### 9.2 Estrategia de control de cambios

1. **Línea base:** el alcance de la versión 1 de `01-propuesta.md` (A1–A12) y los requisitos de este documento.
2. **Solicitud:** cualquier cambio de alcance (agregar, quitar o modificar un requisito) se abre como un *issue* en GitHub con la etiqueta `cambio-de-alcance`, explicando qué cambia, por qué y qué afecta (tiempo, pruebas, documentos).
3. **Evaluación:** el equipo lo revisa en la reunión semanal. Si toca datos del negocio (precios, platillos, número), también se necesita el OK del negocio.
4. **Aprobación:** se aprueba con la mayoría del equipo y se anota en la tabla de abajo. Si es una decisión técnica, se escribe un ADR en `docs/adr/`.
5. **Implementación:** en una rama propia, con pull request revisado por otro integrante, y con `npm test`, `npm run typecheck` y `npm run build` en verde (el workflow lo exige).
6. **Registro:** el cambio queda en el issue, en el pull request y en la tabla de cambios.

| Fecha | Cambio | Motivo | Aprobado por | Issue / PR |
|---|---|---|---|---|
| 2026-10-22 | El menú vive en `menu.json` y no en `menu.ts` | Reglas del cliente: un solo lugar para los precios | Equipo de desarrollo (ADR 2) | — |
| 2026-10-22 | Mensaje de WhatsApp sin emojis | `wa.me` los mostraba como "�" | Negocio (ADR 3) | — |
| 2026-10-22 | GitHub Pages en vez de Netlify o Cloudflare Pages | Gratis y sin cuentas fuera de GitHub | Propuesta (ADR 4) | — |
| 2026-11-07 | Número de WhatsApp en variable de entorno y número de pruebas para la demo | Proteger el número real y no molestar al negocio | Aprobado por el equipo | Commit `fbd6a6d` |
| 2026-11-07 | El enlace usa `api.whatsapp.com/send` en vez de `wa.me` (se aparta del spec, que decía `wa.me`) | Defecto D-01: `wa.me` cambia los emojis por "�" | Aprobado por el equipo | Semana 4 |
| 2026-11-18 | Agregar A13 / RT-16 / HU-09: ubicación opcional por GPS en pedidos express (spec actualizado) | Que el negocio encuentre la casa y calcule el envío; no cambia la regla de dirección obligatoria | Aprobado por el equipo y por el negocio | Commit `d4f9aac` |

## 10. Fuentes consultadas y decisiones técnicas iniciales

### 10.1 Decisiones técnicas (ADR del repo)

- [ADR 1: Sitio estático con pedidos por WhatsApp](../adr/0001-sitio-estatico-con-pedidos-por-whatsapp.md)
- [ADR 2: `menu.json` es la única fuente del menú](../adr/0002-menu-json-unica-fuente.md)
- [ADR 3: Precios con punto de miles, ortografía del menú impreso y mensaje sin emojis](../adr/0003-precios-y-ortografia.md)
- [ADR 4: Publicar en GitHub Pages con GitHub Actions](../adr/0004-github-pages-con-actions.md) (propuesta)
- [ADR 5: Todo servido desde el propio sitio, con CSP](../adr/0005-seguridad-y-rendimiento.md)

### 10.2 Fuentes

| Tema | Fuente |
|---|---|
| Despliegue de Vite en GitHub Pages | Vite, *Deploying a Static Site*. https://vite.dev/guide/static-deploy#github-pages |
| Límites de GitHub Pages | GitHub Docs, *GitHub Pages limits*. https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits |
| Uso de WhatsApp en Costa Rica | CICOM-UCR, *Nuestras apps de cada día 2025*. https://cicom.ucr.ac.cr/cicom_informe_apps-2025/ |
| Comisiones de apps de delivery | El Observador CR. https://observador.cr/noticia/restaurantes-piden-a-empresas-repartidoras-que-bajen-a-la-mitad-las-tarifas-de-comision/ |
| Apps de entrega y restaurantes | El Financiero CR. https://www.elfinancierocr.com/negocios/ef-explica-apps-de-entrega-y-restaurantes/TMWJMJSIFNHGVN57PUDDZ5EVFY/story/ |
| Biko.cr, mensualidad en vez de comisión | La República. https://www.larepublica.net/noticia/la-costarricense-bikocr-competira-con-uber-eats-glovo-y-rappi |
| Carrito de WhatsApp Business | Meta, anuncio de carritos en WhatsApp (dic. 2020). https://about.fb.com/es/news/2020/12/facilitamos-la-experiencia-de-compra-en-whatsapp-con-la-implementacion-de-carritos/ |
| Menús QR con pedidos por WhatsApp | Meniu. https://meniuapp.com/en · MENU TIGER. https://www.qrcode-tiger.com/es/menu-app |
| Protección de datos personales | Ley N.° 8968, Costa Rica. https://www.pgrweb.go.cr/scij/Busqueda/Normativa/Normas/nrm_texto_completo.aspx?param1=NRTC&nValor1=1&nValor2=70975 |

El equipo abrió cada fuente y confirmó los datos el lunes 30 de noviembre de 2026.
