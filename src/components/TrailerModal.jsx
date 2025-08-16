import React from 'react';

// Komponenta pro modální okno s trailerem
function TrailerModal({ trailerId, onClose }) {
  if (!trailerId) return null; // Pokud není ID traileru, nic nezobrazíme

  return (
    // Pozadí modálního okna - tmavé, průhledné a překrývající vše
    <div
      className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4"
      onClick={onClose} // Zavře modal po kliknutí mimo video
    >
      {/* Kontejner pro video - zabraňuje zavření modalu kliknutím na video */}
      <div
        className="relative w-full max-w-4xl rounded-lg overflow-hidden"
        style={{ paddingTop: '56.25%' }} // Poměr stran 16:9
        onClick={(e) => e.stopPropagation()} // Zabraňuje zavření modalu kliknutím na video
      >
        {/* iframe pro vložení YouTube videa */}
        <iframe
          className="absolute top-0 left-0 w-full h-full"
          src={`https://www.youtube.com/embed/${trailerId}?autoplay=1&mute=0&playsinline=1`}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          title="Filmový trailer"
        ></iframe>
      </div>

      {/* Tlačítko pro zavření modálního okna */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 text-white text-3xl hover:text-red-500 transition-colors z-50"
        aria-label="Zavřít"
      >
        &times; {/* Symbol křížku */}
      </button>
    </div>
  );
}

export default TrailerModal;