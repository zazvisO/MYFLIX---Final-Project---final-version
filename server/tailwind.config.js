    /** @type {import('tailwindcss').Config} */
    module.exports = {
      content: [
        "./src/**/*.{js,jsx,ts,tsx}", // Důležité: Skenuje JS/JSX/TS/TSX soubory v 'src'
        "./public/index.html",       // Skenuje také hlavní HTML soubor
      ],
      theme: {
        extend: {},
      },
      plugins: [],
    };
