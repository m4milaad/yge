import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Yuva Global Enterprises',
    short_name: 'YGE',
    description: 'Facility services and office supplies in Srinagar, Jammu and Kashmir.',
    start_url: '/',
    display: 'standalone',
    background_color: '#0B2C27',
    theme_color: '#0B2C27',
    icons: [
      { src: '/icon.svg', sizes: 'any', type: 'image/svg+xml' },
      { src: '/brand/yge-primary.png', sizes: '1024x1024', type: 'image/png' },
    ],
  };
}
