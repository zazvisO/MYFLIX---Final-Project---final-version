import React from 'react';
import MovieList from './components/MovieList'; // Import komponenty MovieList

// Hlavní komponenta aplikace
function App() {
  return (
    // Flexbox kontejner, který roztáhne aplikaci na celou výšku obrazovky
    // a zajistí základní tmavé pozadí.
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header s názvem aplikace */}
      <header className="bg-gray-800 py-4 shadow-md">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold text-red-600 text-center">MyFlix</h1>
        </div>
      </header>

      {/* Hlavní obsah - zde se zobrazí seznam filmů */}
      <main className="py-8">
        <MovieList /> {/* Renderujeme komponentu seznamu filmů */}
      </main>
    </div>
  );
}

export default App;