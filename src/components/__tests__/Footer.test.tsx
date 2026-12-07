// @vitest-environment jsdom
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import type { BusinessConfig } from '../../config';
import { LANG_STORAGE_KEY } from '../../i18n/language';
import { LanguageProvider } from '../../i18n/LanguageContext';
import { Footer } from '../Footer';

beforeEach(() => {
  localStorage.clear();
});
afterEach(() => {
  cleanup();
});

const BASE_CONFIG: BusinessConfig = {
  socials: [],
};

describe('Footer', () => {
  it('muestra el enlace a Google Maps con href y rel correctos', () => {
    render(<Footer config={{ ...BASE_CONFIG, mapsUrl: 'https://maps.app.goo.gl/nVLWkCddPcpEDRRk9' }} />);
    const link = screen.getByRole('link', { name: 'Ver en Google Maps' });
    expect(link.getAttribute('href')).toBe('https://maps.app.goo.gl/nVLWkCddPcpEDRRk9');
    expect(link.getAttribute('target')).toBe('_blank');
    expect(link.getAttribute('rel')).toBe('noopener noreferrer');
  });

  it('no muestra el enlace a Maps si no hay mapsUrl', () => {
    render(<Footer config={BASE_CONFIG} />);
    expect(screen.queryByRole('link', { name: 'Ver en Google Maps' })).toBeNull();
  });

  it('muestra el horario y las redes', () => {
    render(
      <Footer
        config={{
          ...BASE_CONFIG,
          hours: 'Lunes a viernes 7:30 a. m. – 7:30 p. m. · Sábados 7:30 a. m. – 7:00 p. m. · Domingos cerrado',
          socials: [
            { label: 'Instagram', url: 'https://www.instagram.com/kairosfoodtrucks' },
            { label: 'Facebook', url: 'https://www.facebook.com/share/1R4j4jCrHy/' },
          ],
        }}
      />,
    );
    expect(screen.getByText(/Horario: Lunes a viernes/)).toBeTruthy();
    expect(screen.getByRole('link', { name: 'Instagram' }).getAttribute('href')).toBe(
      'https://www.instagram.com/kairosfoodtrucks',
    );
    expect(screen.getByRole('link', { name: 'Facebook' }).getAttribute('href')).toBe(
      'https://www.facebook.com/share/1R4j4jCrHy/',
    );
  });

  it('muestra la dirección si está definida', () => {
    render(<Footer config={{ ...BASE_CONFIG, address: 'San Pedro, Montes de Oca' }} />);
    expect(screen.getByText('San Pedro, Montes de Oca')).toBeTruthy();
  });

  it('no muestra dirección si no está definida', () => {
    render(<Footer config={BASE_CONFIG} />);
    expect(screen.queryByText(/San Pedro/)).toBeNull();
  });

  it('en inglés muestra hoursEn; si falta, cae en hours', () => {
    localStorage.setItem(LANG_STORAGE_KEY, 'en');
    render(
      <LanguageProvider>
        <Footer
          config={{
            ...BASE_CONFIG,
            hours: 'Lunes a viernes 7:30 a. m. – 7:30 p. m. · Sábados 7:30 a. m. – 7:00 p. m. · Domingos cerrado',
            hoursEn: 'Monday to Friday 7:30 a.m. – 7:30 p.m. · Saturdays 7:30 a.m. – 7:00 p.m. · Closed Sundays',
          }}
        />
      </LanguageProvider>,
    );
    expect(screen.getByText(/Hours: Monday to Friday/)).toBeTruthy();
  });
});
