import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0e0f12',
        sand: '#f2ede4',
        ember: '#c04b2a',
        slate: '#4c525c'
      },
      fontFamily: {
        display: ['var(--font-display)', 'ui-sans-serif', 'system-ui']
      },
      boxShadow: {
        soft: '0 20px 60px -40px rgba(0,0,0,0.6)'
      }
    }
  },
  plugins: []
};

export default config;
