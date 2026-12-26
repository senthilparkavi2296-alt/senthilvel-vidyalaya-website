export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        themeLightBlue: '#0284c7', // Sky / Light Blue 600
        themeSkySoft: '#e0f2fe',   // Sky 100 soft background
        themeSkyDeep: '#0369a1',   // Sky 700 deep contrast
        themeYellow: '#facc15',    // Vibrant Yellow 400
        themeYellowGold: '#eab308',// Rich Yellow 500
        themeYellowDark: '#ca8a04',// Deep Yellow Gold 600
      },
    },
  },
  plugins: [],
}
