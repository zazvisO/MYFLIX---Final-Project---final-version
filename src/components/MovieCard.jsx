import React from 'react';

// Komponenta pro zobrazení jedné filmové karty
function MovieCard({ movie, onTrailerClick }) {
  return (
    // Kontejner karty filmu s efektem při najetí myší
    <div className="bg-gray-800 rounded-lg shadow-lg overflow-hidden transform transition-transform duration-300 hover:scale-105 cursor-pointer">
      {/* Obrázek filmu */}
      <img
        src={movie.imageUrl}
        alt={movie.title}
        className="w-full h-72 object-cover" // Pevná výška pro konzistentní vzhled
        onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/300x450/AAAAAA/000000?text=Obrázek+není+dostupný'; }}
      />
      <div className="p-4">
        {/* Název filmu */}
        <h3 className="text-xl font-bold text-white mb-2 truncate">{movie.title}</h3>
        {/* Žánr a rok vydání */}
        <p className="text-gray-400 text-sm mb-2">{movie.genre} ({movie.year})</p>
        {/* Popis filmu - omezený počet řádků */}
        <p className="text-gray-300 text-sm mb-4 line-clamp-3">{movie.description}</p>
        {/* Tlačítko pro spuštění traileru */}
        <button
          onClick={() => onTrailerClick(movie.trailerId)}
          className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-full transition-colors duration-200 shadow-md"
        >
          Přehrát Trailer
        </button>
      </div>
    </div>
  );
}

export default MovieCard;