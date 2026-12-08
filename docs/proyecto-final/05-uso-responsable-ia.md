# Semana 5 · Uso responsable de IA, créditos y fuentes

Proyecto de Ingeniería del Software II · Prof. Erick Chaves · Equipo: Grupo 1 · Versión del documento: 2 (2026-12-07)

Declaramos aquí qué herramientas de inteligencia artificial usamos, para qué y en qué partes del proyecto, y qué hicimos nosotros para revisar lo que produjeron.

## 1. Herramientas de IA que usamos

| Herramienta | Para qué |
|---|---|
| **Claude Code** (Anthropic) | Asistente de programación en la terminal. Escribió borradores del spec, el plan, el código, las pruebas y los documentos del repositorio, corrió los comandos y propuso cambios que nosotros revisamos. |
| Skills dentro de Claude Code | Método de trabajo y criterios de interfaz: escribir la especificación y el plan antes de programar, hacer primero la prueba y después el código, revisar entre tareas y cuidar contraste, tamaño de controles, foco visible y "menos movimiento". |
| Revisión de código con Claude | Revisión del código antes de la versión candidata (`04-pruebas.md` §5) y revisión final del MVP, que encontró 4 hallazgos importantes y 8 menores, sin críticos. Los importantes se corrigieron con una prueba que primero fallaba. |
| **Claude** (asistente de chat de Anthropic) | Apoyo para preparar los guiones de la demo y de la defensa, revisar los documentos y el informe de investigación, armar listas de revisión y redactar las instrucciones que le dimos a Claude Code. También corrió Lighthouse sobre una copia compilada de la versión final. |

No usamos IA para generar imágenes, fotos de platillos ni datos del negocio. El logo y el menú impreso son del negocio (`assets/`).

## 2. En qué partes

La mayor parte del código se escribió con asistencia de IA, y muchos commits del repositorio llevan la línea `Co-Authored-By: Claude`.

| Parte | Qué hizo la IA | Qué decidimos y aportamos nosotros |
|---|---|---|
| Spec y plan | Redactó a partir de la conversación con el negocio y del menú impreso. | Aprobamos el spec y el plan; decidimos el alcance y lo que queda afuera. |
| `menu.json` | Transcribió el menú impreso. | Verificamos contra el menú impreso; las dudas quedaron en `pendiente_confirmar_con_el_negocio`. |
| Lógica (`src/features/*`) y pruebas | Escribió primero la prueba y después el código, tarea por tarea. | Revisamos cada tarea antes de la siguiente y dimos el visto bueno a la dirección visual. |
| Interfaz (`src/components/*`, estilos) | Propuso y escribió los componentes y el CSS. | Aprobamos la dirección visual y los colores de la marca. |
| Defectos D-01 a D-05 | Encontró las causas y propuso las correcciones con su prueba de regresión. | Decidimos las prioridades y qué queda abierto. |
| Documentos del curso (`docs/proyecto-final/`) | Redactó borradores a partir del código, el spec y los ADR. | Completamos los datos, revisamos y aprobamos cada entrega. |
| Informe de investigación | Ayudó a revisar el documento y a detectar inconsistencias. | Los datos de la encuesta, la conversación con el dueño y la prueba de uso son del equipo. |

## 3. Qué revisamos nosotros

Los cuatro integrantes revisamos el código y los documentos, corrimos las pruebas, probamos el flujo completo desde un celular y revisamos los cambios de los demás antes de integrarlos. Ninguno dio por bueno algo que no entendiera.

**Compromiso:** cada integrante puede explicar cualquier parte del código en la defensa. Para prepararnos, cada uno:

1. Lee `src/features/cart/cart.ts` y `src/features/whatsapp/message.ts` y explica cómo se calcula un total con adicionales.
2. Rompe a propósito una línea (por ejemplo, quita `* quantity` en un adicional), corre `npm test`, ve qué prueba falla y por qué, y deshace el cambio.
3. Recorre el flujo en el navegador y lo sigue en el código: `ItemSheet`, `addLine`, `CartBar`, `OrderView`, `buildOrderMessage` y `buildWhatsAppUrl`.

## 4. Controles que aplicamos a lo que hizo la IA

- **Nada sin pruebas:** cada cambio de lógica entró con una prueba que primero fallaba, y antes de cerrar cada tarea se corrieron `npm test`, `npm run typecheck` y `npm run build`.
- **Revisión automática:** GitHub Actions no publica si falla una prueba, el chequeo de tipos o el build.
- **Pruebas de mutación:** rompimos el código a propósito 14 veces para comprobar que las pruebas detectan errores (`04-pruebas.md` §3.4).
- **Nada inventado:** platillos, precios, horario, dirección y número salen del negocio; lo que falta queda marcado como "por confirmar".
- **Nada sale sin nuestro visto bueno:** los push, las publicaciones y los envíos se hicieron con autorización del equipo.
- **Datos:** el número real del negocio no aparece en el código, las pruebas ni las capturas actuales; las pruebas usan datos sintéticos.

## 5. Créditos: bibliotecas, plantillas, imágenes y fuentes

### 5.1 Bibliotecas

| Biblioteca | Versión | Licencia | Uso |
|---|---|---|---|
| React y React DOM | 19.3.1 | MIT | Interfaz |
| Vite | 8.3.5 | MIT | Servidor de desarrollo y build |
| @vitejs/plugin-react | 6.1.2 | MIT | React en Vite |
| TypeScript | 7.0.2 | Apache-2.0 | Tipos |
| Vitest | 5.0.5 | MIT | Pruebas |
| @testing-library/react, dom y user-event | 16.3.3, 10.4.2, 14.6.8 | MIT | Pruebas de componentes |
| jsdom | 30.1.3 | MIT | Navegador simulado en las pruebas |
| Lighthouse | 13.7.0 | Apache-2.0 | Medición de calidad de la página |

### 5.2 Tipografías

| Fuente | Paquete | Licencia |
|---|---|---|
| Kaushan Script | `@fontsource/kaushan-script` 5.3.0 | SIL Open Font License 1.1 |
| Poppins | `@fontsource/poppins` 5.3.0 | SIL Open Font License 1.1 |

### 5.3 Plantillas y código de terceros

- Workflow de GitHub Actions basado en el workflow oficial de Vite para GitHub Pages: https://vite.dev/guide/static-deploy#github-pages (actions de GitHub fijadas por SHA; `.github/workflows/deploy.yml`).

### 5.4 Imágenes

- Logo de Kairos Foods y fotos del menú impreso: son del negocio, que los entregó para este proyecto (`assets/`).
- Íconos de la interfaz: SVG dibujados en el propio código (`src/components/Icon.tsx`).
- Sin fotos de stock ni imágenes generadas con IA.

### 5.5 Fuentes de información

Las fuentes citadas en la propuesta y la prefactibilidad están en `02-prefactibilidad.md` §10.2. Las abrimos y confirmamos el lunes 30 de noviembre de 2026.
