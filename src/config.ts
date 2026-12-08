// Datos del negocio (WhatsApp, envío, horario, dirección y redes). Los usan App, Header y Footer.

import type { Colones } from './features/menu/types';
import { parseWhatsappNumber } from './features/whatsapp/number';

/** Datos del negocio que muestra la página. */
export interface BusinessConfig {
  /** Formato internacional, solo dígitos o con +, espacios o guiones. Ej.: "50688887777". */
  whatsappNumber?: string;
  /** Costo del envío express. Sin definir: el mensaje dice "por confirmar". */
  deliveryFee?: Colones;
  hours?: string;
  /** hours en inglés. Si falta, el pie de página muestra hours igual. */
  hoursEn?: string;
  address?: string;
  /** Enlace de Google Maps con la ubicación del local. */
  mapsUrl?: string;
  socials: { label: string; url: string }[];
}

// Datos pendientes del dueño. No inventar: dejar sin definir hasta tenerlos.
// El número de WhatsApp no va en el código: sale de VITE_WHATSAPP_NUMBER (archivo .env en local,
// variable del repo WHATSAPP_NUMBER al publicar). Ver .env.example.
export const config: BusinessConfig = {
  whatsappNumber: parseWhatsappNumber(import.meta.env.VITE_WHATSAPP_NUMBER),
  deliveryFee: undefined, // sin definir: el mensaje dice "Costo de envío por confirmar"
  hours: 'Lunes a viernes 7:30 a. m. – 7:30 p. m. · Sábados 7:30 a. m. – 7:00 p. m. · Domingos cerrado',
  hoursEn: 'Monday to Friday 7:30 a.m. – 7:30 p.m. · Saturdays 7:30 a.m. – 7:00 p.m. · Closed Sundays',
  address: 'San Pedro, Montes de Oca, 300 m este de la iglesia de Lourdes, contiguo al Pali de Lourdes, San José, Costa Rica',
  mapsUrl: 'https://maps.app.goo.gl/nVLWkCddPcpEDRRk9',
  socials: [
    { label: 'Instagram', url: 'https://www.instagram.com/kairosfoodtrucks' },
    { label: 'Facebook', url: 'https://www.facebook.com/share/1R4j4jCrHy/' },
  ],
};