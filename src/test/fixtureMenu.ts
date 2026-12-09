// Menú pequeño de mentira para las pruebas de la lógica: un platillo simple, uno con opción y adicionales
// y uno con tamaños. Así las pruebas no dependen de los precios reales de menu.json.

import type { MenuSection } from '../features/menu/types';

export const FIXTURE_MENU: MenuSection[] = [
  {
    id: 'desayunos',
    title: 'Desayunos',
    hasUnpricedExtras: true,
    items: [{ id: 'tipico', name: 'Típico', price: 1800 }],
  },
  {
    id: 'tacos',
    title: 'Tacos',
    items: [
      {
        id: 'taco',
        name: 'Taco',
        price: 1000,
        choice: { label: 'Proteína', options: ['Carne', 'Pollo'] },
        extras: [
          { id: 'papas', label: 'Papas fritas', price: 1200 },
          { id: 'aros', label: 'Aros de cebolla', price: 1200 },
        ],
      },
    ],
  },
  {
    id: 'papas',
    title: 'Papas',
    items: [
      {
        id: 'salchipapas',
        name: 'Salchipapas',
        sizes: [
          { id: 'regular', label: 'Regular', price: 2000 },
          { id: 'grande', label: 'Grande', price: 3500 },
        ],
      },
    ],
  },
  {
    id: 'postres',
    title: 'Postres',
    items: [
      {
        id: 'postre-prueba-1',
        name: 'Postre de prueba 1',
        price: 1500,
        pending: 'Platillo de mentira, solo para las pruebas automáticas.',
      },
      {
        id: 'postre-prueba-2',
        name: 'Postre de prueba 2',
        price: 3800,
        pending: 'Platillo de mentira, solo para las pruebas automáticas.',
      },
    ],
  },
];
