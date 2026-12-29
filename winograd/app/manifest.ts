import type { MetadataRoute } from 'next'
export const dynamic = 'force-static'
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Winograd',
    short_name: 'Winograd',
    start_url: '/',
    display: 'standalone',
    background_color: '#0A0A0B',
    theme_color: '#0A0A0B',
    icons: [192, 512].map((n) => ({
      src: '/' + n + '.png',
      sizes: n + 'x' + n,
      type: 'image/png',
    })),
  }
}
