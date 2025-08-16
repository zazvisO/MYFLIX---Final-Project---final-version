  /** @type {import('tailwindcss').Config} */
    module.exports = { // Použijte module.exports pro CRA
      content: [
        "./src/**/*.{js,jsx,ts,tsx}", // Důležité: skenuje všechny JS/JSX/TS/TSX soubory v src/
        "./public/index.html",       // Také skenujeme index.html pro třídy
      ],
      theme: {
        extend: {},
      },
      plugins: [],
    };