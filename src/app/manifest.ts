// Web app manifest (Next built-in metadata route → /manifest.webmanifest)
import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'STARK Renewable Energy',
    short_name: 'STARK',
    description: 'Pilotez vos installations solaires en toute clarté.',
    id: '/login',
    start_url: '/login',
    scope: '/',
    display: 'standalone',
    orientation: 'portrait',
    lang: 'fr',
    dir: 'auto',
    background_color: '#e9effb', // design page background
    theme_color: '#15264a',      // design navy (sidebar / hero)
    icons: [
      { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: '/icons/icon-512-maskable.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };
}
