/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: { extend: {
    colors: { mint: '#BBDEA4', olive: '#9BBA74', terracotta: '#E58E61', red: '#A20409', ink: '#283022' },
    fontFamily: { display: ['Barlow Condensed', 'sans-serif'], body: ['Be Vietnam Pro', 'sans-serif'] },
  } },
  plugins: [],
};
