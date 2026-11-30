# Guía fácil del código de Kairos

**En una frase:** el cliente ve el menú, arma su pedido y la página le deja escrito el mensaje de WhatsApp, listo para enviar. No hay servidor ni base de datos: todo pasa en el celular del cliente.

## El viaje de un pedido (6 pasos)

1. **El menú sale de `menu.json`.** Ahí están los platillos y los precios. `src/data/menu.ts` lo lee.
2. **El cliente toca +** en un platillo (`ItemCard`). Si el platillo tiene opciones, se abre una ventana para escogerlas (`ItemSheet`).
3. **El carrito lo guarda** (`features/cart`). Se queda en el celular aunque se recargue la página.
4. **El cliente abre "Tu pedido"** (`components/order/OrderView`) y llena nombre, tipo de pedido y forma de pago. Si es express, también la dirección y, si quiere, su ubicación.
5. **La página revisa que no falte nada** (`validateOrderForm`). Si falta algo, lo marca.
6. **Se arma el mensaje y se abre WhatsApp** (`features/whatsapp`). Si el cliente dice que ya lo envió, el carrito se vacía.

```mermaid
flowchart LR
  A[menu.json] --> B[Menú en pantalla] --> C[Carrito] --> D[Tu pedido] --> E[Mensaje] --> F[WhatsApp]
```

## Dónde está cada cosa

| Carpeta | Para qué sirve |
|---|---|
| `menu.json` | El menú. Si cambia un precio, se cambia solo aquí. |
| `src/components/` | Lo que se ve: botones, tarjetas y ventanas. |
| `src/features/` | Lo que se calcula: precios, carrito, revisión del formulario, mensaje y ubicación. |
| `src/i18n/` | Los textos en español (`es.ts`) y en inglés (`en.ts`). |
| `src/styles/` | Colores (`tokens.css`) y estilos. |
| `__tests__/` | Las pruebas. Se corren con `npm test`. |

## 5 ideas para explicarlo

- **La pantalla no calcula.** Los componentes solo muestran las cosas. Los cálculos están en `features/` y tienen pruebas.
- **Un solo lugar para los precios.** Todo sale de `menu.json`, así nunca hay dos precios distintos para el mismo platillo.
- **Dos idiomas y un solo mensaje.** La página puede estar en inglés, pero el mensaje al negocio siempre va en español, para que la cocina lo lea igual.
- **La ubicación es opcional.** Solo se pide si el cliente toca el botón, solo en express, y no se guarda en ningún lado.
- **El número de WhatsApp no está en el código.** Sale de la variable `WHATSAPP_NUMBER` del repositorio. Si falta, el sitio no se publica.

## Para ver más

- Cómo correr el proyecto y cambiar precios: `README.md`.
- Por qué se tomó cada decisión: `docs/adr/`.
