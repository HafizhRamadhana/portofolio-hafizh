import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'warm-white': '#F4F1EA',
        'dark-black': '#111111',
        'accent-orange': '#FF4D00',
        'accent-orange-hover': '#E04400',
        'muted-grey': '#666666',
      },
      fontFamily: {
        display: ['Anton', 'Barlow Condensed', 'Impact', 'sans-serif'],
        body: ['Manrope', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
export default config;
