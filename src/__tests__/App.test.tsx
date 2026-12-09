// @vitest-environment jsdom
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { FIXTURE_MENU } from '../test/fixtureMenu';
import App from '../App';

// El platillo "Postre de prueba 2" de FIXTURE_MENU tiene precio por confirmar (₡3.800),
// así esta prueba no depende de qué platillos reales estén pendientes en menu.json.
vi.mock('../data/menu', () => ({ MENU: FIXTURE_MENU }));

beforeEach(() => localStorage.clear());
afterEach(cleanup);

describe('App', () => {
  it('anuncia el platillo agregado con el botón +', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole('button', { name: 'Agregar Típico' }));
    expect(screen.getByRole('status').textContent?.trim()).toBe('Agregado: Típico');
  });

  it('vuelve a anunciar si se agrega el mismo platillo otra vez', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole('button', { name: 'Agregar Típico' }));
    const first = screen.getByRole('status').textContent;
    await user.click(screen.getByRole('button', { name: 'Agregar Típico' }));
    const second = screen.getByRole('status').textContent;
    expect(second).not.toBe(first);
    expect(second?.trim()).toBe('Agregado: Típico');
  });

  it('marca el total del carrito como aproximado con un precio por confirmar', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole('button', { name: 'Agregar Postre de prueba 2' }));
    expect(screen.getByRole('button', { name: /Ver pedido/ }).textContent).toContain('aprox. ₡3.800');
    expect(screen.getByRole('status').textContent?.trim()).toBe('Agregado: Postre de prueba 2');
  });
});
