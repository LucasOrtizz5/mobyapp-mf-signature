module.exports = {
  content: [
    './src/**/*.{html,ts}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0f1723',
      },
    },
  },
  plugins: [],
  presets: [
    require('tailwindcss-primeui')
  ]
}
