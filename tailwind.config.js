/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: { extend: {
    colors: { primary: '#4B6142', sage: '#E7EDDF', accent: '#E58E61', paper: '#FFFFFF', ink: '#293527' },
    fontFamily: { display: ['Barlow Condensed', 'sans-serif'], body: ['Be Vietnam Pro', 'sans-serif'] },
  } },
  plugins: [],
};
