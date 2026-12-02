import type { I18nStrings, Language } from './types';

const translations: Record<Language, I18nStrings> = {
  en: {
    logoAlt: 'Arizona Family Connections',
    cta: 'Get Started',
    about: 'About',
    quickLinks: 'Quick Links',
    contact: 'Contact',
    language: 'Language',
    menuItems: [
      { label: 'Home', url: '/' },
      { label: 'About', url: '/about/' },
      { label: 'Services', url: '/services/' },
      {
        label: 'Locations',
        children: [
          { label: 'Phoenix Metro', url: '/locations/phoenix-metro/' },
          { label: 'Mohave County', url: '/locations/mohave-county/' },
          { label: 'Yavapai County', url: '/locations/yavapai-county/' },
          { label: 'Snowflake / Pinetop', url: '/locations/snowflake-pinetop/' },
        ],
      },
      { label: 'Resources', url: '/resources/' },
      { label: 'Contact', url: '/contact/' },
    ],
  },
  es: {
    logoAlt: 'Arizona Family Connections',
    cta: 'Comenzar',
    about: 'Acerca de',
    quickLinks: 'Enlaces Rápidos',
    contact: 'Contacto',
    language: 'Idioma',
    menuItems: [
      { label: 'Inicio', url: '/es/' },
      { label: 'Acerca de', url: '/es/about/' },
      { label: 'Servicios', url: '/es/services/' },
      {
        label: 'Ubicaciones',
        children: [
          { label: 'Phoenix Metro', url: '/es/locations/phoenix-metro/' },
          { label: 'Condado de Mohave', url: '/es/locations/mohave-county/' },
          { label: 'Condado de Yavapai', url: '/es/locations/yavapai-county/' },
          { label: 'Snowflake / Pinetop', url: '/es/locations/snowflake-pinetop/' },
        ],
      },
      { label: 'Recursos', url: '/es/resources/' },
      { label: 'Contacto', url: '/es/contact/' },
    ],
  },
};

export default translations;

