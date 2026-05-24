/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Primary colors
        primary: {
          DEFAULT: '#04122e',
          container: '#1a2744',
          fixed: '#d9e2ff',
          'fixed-dim': '#b9c6eb',
        },
        // Secondary (teal)
        secondary: {
          DEFAULT: '#096875',
          container: '#a3eefd',
          fixed: '#a3eefd',
          'fixed-dim': '#87d2e0',
        },
        // Tertiary (warm)
        tertiary: {
          DEFAULT: '#1e1100',
          container: '#382400',
          fixed: '#ffddaf',
          'fixed-dim': '#fdba49',
        },
        // Surface colors
        surface: {
          DEFAULT: '#f7f9fd',
          container: '#eceef2',
          'container-low': '#f2f4f8',
          'container-high': '#e6e8ec',
          'container-highest': '#e0e2e6',
          'container-lowest': '#ffffff',
          dim: '#d8dade',
          bright: '#f7f9fd',
          variant: '#e0e2e6',
          tint: '#515e7e',
        },
        // Background
        background: '#f7f9fd',
        'on-background': '#191c1f',
        // On colors
        'on-surface': '#191c1f',
        'on-surface-variant': '#45464d',
        'on-primary': '#ffffff',
        'on-primary-container': '#828eb1',
        'on-primary-fixed': '#0d1b37',
        'on-primary-fixed-variant': '#3a4665',
        'on-secondary': '#ffffff',
        'on-secondary-container': '#176e7b',
        'on-secondary-fixed': '#001f24',
        'on-secondary-fixed-variant': '#004e59',
        'on-tertiary': '#ffffff',
        'on-tertiary-container': '#be840f',
        'on-tertiary-fixed': '#281800',
        'on-tertiary-fixed-variant': '#614000',
        'on-error': '#ffffff',
        'on-error-container': '#93000a',
        // Outline
        outline: {
          DEFAULT: '#75777e',
          variant: '#c5c6ce',
        },
        // Inverse
        'inverse-surface': '#2d3134',
        'inverse-on-surface': '#eff1f5',
        'inverse-primary': '#b9c6eb',
        // Status
        error: {
          DEFAULT: '#ba1a1a',
          container: '#ffdad6',
        },
        // Accent (alias for tertiary-fixed-dim)
        accent: {
          DEFAULT: '#fdba49',
          dim: '#fdba49',
          container: '#382400',
        },
        // Legacy mappings
        navy: '#04122e',
        teal: {
          DEFAULT: '#096875',
          light: '#a3eefd',
        },
        amber: {
          DEFAULT: '#fdba49',
          hover: '#f5b03a',
        },
        card: '#ffffff',
        border: {
          DEFAULT: '#c5c6ce',
          hover: '#75777e',
        },
        success: '#096875',
        danger: '#ba1a1a',
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'sans-serif'],
        headline: ['Plus Jakarta Sans', 'sans-serif'],
        body: ['Plus Jakarta Sans', 'sans-serif'],
        label: ['Plus Jakarta Sans', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      borderRadius: {
        DEFAULT: '0.25rem',
        lg: '0.5rem',
        xl: '0.75rem',
        '2xl': '1.5rem',
        '3xl': '2rem',
        '4xl': '2.5rem',
      },
    },
  },
  plugins: [],
}
