# Lanzamiento

## Antes de publicar (bloquea)

- [x] Número de WhatsApp para pedidos en la variable del repo `WHATSAPP_NUMBER` (formato `506XXXXXXXX`; ADR 6). Para la demo del curso, un número de pruebas.
- [x] Probar un pedido real de punta a punta desde un celular a ese número y revisar que el mensaje llegue completo (tildes, ₡, —).
- [ ] Jose aprueba la vista previa.
- [x] *Settings → Pages → Source: GitHub Actions* y variable del repo `PUBLICAR` = `true` (sin ella el workflow no publica).
- [x] El repo `kairos-menu` se hizo público, para que GitHub Pages gratis lo pudiera publicar.

## Demo del curso (con número de pruebas)

Para que los compañeros y el profesor puedan pedir sin escribirle al negocio. Lo hace el dueño del repo en GitHub; nada de esto se hace desde la computadora sin su OK.

1. **Historial (D-02), ya decidido.** Los commits `1840854` y `547d116` tienen el número real del negocio. El equipo decidió no reescribir el historial (opción a) ni mover el código a un repo nuevo (opción b): se publicó el mismo repo `kairos-menu`, haciéndolo público, y el número real queda en esos dos commits viejos como defecto conocido y mitigado (D-02 en `docs/proyecto-final/05-informe-final.md`). El número que de verdad recibe los pedidos de la demo sale solo de la variable `WHATSAPP_NUMBER`, nunca del código.
2. ✅ Rama unida a `main` con pull request revisado, GitHub Actions en verde.
3. ✅ *Settings → Pages → Build and deployment → Source:* **GitHub Actions**.
4. ✅ *Settings → Secrets and variables → Actions → Variables*: `WHATSAPP_NUMBER` y `PUBLICAR` = `true`, ya configuradas.
5. ✅ *Settings → General → Danger Zone → Change visibility* → **Public**, ya hecho.
6. ✅ Workflow corrido sobre `main`, publicado.
7. ✅ Probado desde un celular real en `https://alvaradojos.github.io/kairos-menu/`.
8. Para el lanzamiento real con el negocio: cambiar `WHATSAPP_NUMBER` por el número del negocio, con el OK de Jose, y volver a correr el workflow.

## Conviene antes de publicar

- [x] Horario, dirección y redes en `src/config.ts`.
- [x] Costo de envío: no se fija en `src/config.ts` por decisión del negocio, no por falta de dato. El cliente y el negocio lo acuerdan por WhatsApp al confirmar el pedido (el sitio no interviene en eso).
- [ ] Adicionales de desayuno en `menu.json` (el precio de La Rascacielos y de las papas fritas grandes ya quedaron confirmados).

## Ya verificado (2026-12-07)

- 184 pruebas, chequeo de tipos y build en verde.
- Lighthouse móvil: 100 / 100 / 100 / 100.
- Flujo completo en Chrome con un número de prueba: agregar, opciones, carrito guardado, formulario, mensaje y apertura de WhatsApp.
- A 390 px no hay scroll horizontal y todos los controles miden 44 px o más.
- El build con ruta base `/<repo>/` deja bien HTML, JS, logo y fuentes.

## Después de publicar

- [x] Abrir la URL de GitHub Pages en un celular: que cargue, agregar un platillo y enviar un pedido de prueba.
- [x] Revisar en *Actions* que el despliegue quedó en verde.

## Volver atrás

El sitio no guarda datos en un servidor, así que volver atrás no pierde nada: el carrito vive en cada celular.

1. **Normal:** `git revert <commit malo>` y push a `main`. El workflow publica la versión anterior.
2. **Rápido:** en GitHub, *Actions → Revisar y publicar en GitHub Pages*, abrir el último despliegue que funcionaba y usar *Re-run all jobs*. Vuelve a construir desde ese commit.
3. **Apagar el sitio:** *Settings → Pages → Unpublish site*.
