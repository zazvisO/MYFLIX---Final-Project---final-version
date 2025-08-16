import React, { useState, useEffect, useMemo } from 'react';
import MovieCard from './MovieCard';
import TrailerModal from './TrailerModal';

// Komponenta pro zobrazení seznamu filmů s vyhledáváním a filtrováním
function MovieList() {
  const [movies, setMovies] = useState([]); // Stav pro uložené filmy načtené ze serveru
  const [loading, setLoading] = useState(true); // Stav pro načítání dat
  const [error, setError] = useState(null); // Stav pro chyby při načítání

  const [selectedTrailerId, setSelectedTrailerId] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('Všechny');

  // Funkce pro načítání filmů z našeho Express serveru
  useEffect(() => {
    const getMovies = async () => {
      try {
        setLoading(true); // Začínáme načítání
        setError(null); // Resetujeme chyby
        // Zde je URL k vašemu Express serveru (musí běžet na portu 5000)
        const response = await fetch('http://localhost:5000/api/movies');
        if (!response.ok) { // Zkontrolujeme, zda odpověď je v pořádku (status 200)
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json(); // Převedeme odpověď na JSON
        setMovies(data); // Uložíme načtená data do stavu
      } catch (err) {
        console.error("Nepodařilo se načíst filmy z backendu:", err);
        setError("Nepodařilo se načíst filmy. Zkontrolujte, zda běží backend server."); // Nastavíme chybovou zprávu
      } finally {
        setLoading(false); // Načítání dokončeno (ať už s chybou, nebo bez)
      }
    };

    getMovies(); // Spustíme načítání
  }, []); // Prázdné pole závislostí znamená, že se useEffect spustí jen jednou (při mountu)

  // Funkce pro získání všech unikátních žánrů z dat filmů
  const uniqueGenres = useMemo(() => {
    const genres = new Set();
    movies.forEach(movie => {
      movie.genre.split(',').forEach(g => genres.add(g.trim()));
    });
    return ['Všechny', ...Array.from(genres).sort()];
  }, [movies]);

  // Filtrované filmy na základě vyhledávacího textu a vybraného žánru
  const filteredMovies = useMemo(() => {
    return movies.filter(movie => {
      const matchesSearch = movie.title.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesGenre = selectedGenre === 'Všechny' || movie.genre.includes(selectedGenre);
      return matchesSearch && matchesGenre;
    });
  }, [searchTerm, selectedGenre, movies]);

  // --- Funkce pro ovládání modálního okna s trailerem ---
  // TYTO FUNKCE MUSÍ BÝT DEFINOVÁNY UVNITŘ TĚLA MovieList KOMPONENTY
  const handleTrailerClick = (trailerId) => {
    setSelectedTrailerId(trailerId);
  };

  const handleCloseModal = () => {
    setSelectedTrailerId(null);
  };
  // --- Konec funkcí pro ovládání modálního okna s trailerem ---

  // Zobrazíme načítací stav
  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8 text-center text-white text-2xl">
        Načítání filmů ze serveru... 🍿
      </div>
    );
  }

  // Zobrazíme chybovou zprávu, pokud došlo k chybě
  if (error) {
    return (
      <div className="container mx-auto px-4 py-8 text-center text-red-500 text-xl">
        Chyba: {error}
      </div>
    );
  }

  // Hlavní renderovaná část komponenty
  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hlavní nadpis stránky */}
      <h2 className="text-4xl font-extrabold text-white mb-8 text-center">Filmy & Seriály</h2>

      {/* Vyhledávací a filtrační panel */}
      <div className="flex flex-col sm:flex-row gap-4 mb-8 justify-center">
        {/* Vyhledávací pole podle jména */}
        <input
          type="text"
          placeholder="Vyhledat film podle jména..."
          className="p-3 rounded-lg bg-gray-700 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-red-600 w-full sm:w-1/2 md:w-1/3"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        {/* Rozbalovací menu pro filtrování podle žánru */}
        <select
          className="p-3 rounded-lg bg-gray-700 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-red-600 w-full sm:w-1/2 md:w-1/4"
          value={selectedGenre}
          onChange={(e) => setSelectedGenre(e.target.value)}
        >
          {/* Dynamicky generované možnosti pro žánry */}
          {uniqueGenres.map(genre => (
            <option key={genre} value={genre}>
              {genre}
            </option>
          ))}
        </select>
      </div>

      {/* Mřížka pro zobrazení filtrovaných filmových karet */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {/* Zobrazíme zprávu, pokud nejsou nalezeny žádné filmy */}
        {filteredMovies.length === 0 && (
          <p className="col-span-full text-center text-gray-400 text-lg">
            Nebyly nalezeny žádné filmy odpovídající vašim kritériím.
          </p>
        )}
        {/* Mapování přes filtrovaná data filmů a pro každý film vytvoří MovieCard */}
        {filteredMovies.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
            onTrailerClick={handleTrailerClick} // Používáme zde definovanou funkci
          />
        ))}
      </div>

      {/* Modální okno s trailerem, zobrazí se, jen když je vybrán trailerId */}
      <TrailerModal
        trailerId={selectedTrailerId}
        onClose={handleCloseModal} // Používáme zde definovanou funkci
      />
    </div>
  );
}

export default MovieList;