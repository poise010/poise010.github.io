import type { Config } from 'tailwindcss'
export default {
  content: ['./{components,app}/**/*.{tsx,ts}'],
  theme: {
    extend: {
      colors: {
        ink: '#0A0A0B',
        panel: '#141416',
        raised: '#1C1C1F',
        line: '#2A2A2E',
        primary: '#F5F5F7',
        secondary: '#A1A1AA',
        accent: 'var(--accent)',
      },
      spacing: { section: 'clamp(80px,11vw,160px)', unit: '8px' },
      borderRadius: { card: '16px' },
      maxWidth: { shell: '1200px' },
      fontSize: {
        hero: ['clamp(36px,5.3vw,72px)', '1.02'],
        copy: ['clamp(16px,1.3vw,18px)', '1.6'],
      },
      fontFamily: {
        display: ['var(--display)', 'sans-serif'],
        body: ['var(--body)', 'sans-serif'],
      },
    },
  },
} satisfies Config
