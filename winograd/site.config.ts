export const site = {
  origin: process.env.NEXT_PUBLIC_SITE_URL || 'https://winograd.co',
  phone: process.env.NEXT_PUBLIC_PHONE || '(646) 678-9333',
  email: process.env.NEXT_PUBLIC_EMAIL || 'brady@winograd.co',
  location: process.env.NEXT_PUBLIC_LOCATION || 'New York, NY',
  copyright: process.env.NEXT_PUBLIC_LEGAL_NAME || 'Winograd',
  rate: 'Custom quote',
  guarantee: '15 qualified quote requests in 30 days. Guaranteed.',
  calendly: process.env.NEXT_PUBLIC_CALENDLY_URL || 'https://calendly.com/brady-winograd/30min',
  loom:
    process.env.NEXT_PUBLIC_LOOM_URL ||
    'https://www.loom.com/share/af514d7a6d3142378c1e84a4e2837ea0',
  pixel: process.env.NEXT_PUBLIC_META_PIXEL_ID,
  ga: process.env.NEXT_PUBLIC_GA_ID,
  endpoint: process.env.NEXT_PUBLIC_CONTACT_ENDPOINT || '/api/contact',
  title: 'Winograd | Meta ads and quote pages for premium auto shops',
  description:
    'Winograd builds quote pages and runs Facebook and Instagram ads for paint protection film, wrap and ceramic coating shops.',
}
export const services = ['Paint protection film', 'Vinyl wrap', 'Ceramic coating']
export const tel =
  'tel:' + (site.phone.startsWith('+') ? '' : '+1') + site.phone.replace(/[^+0-9]/g, '')
