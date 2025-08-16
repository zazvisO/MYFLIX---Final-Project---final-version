const express = require('express');
const cors = require('cors'); // Import CORS middleware
const app = express();
const port = 5000; // Server bude běžet na portu 5000

// Použijeme CORS middleware, aby náš React frontend mohl komunikovat se serverem
app.use(cors());
// Použijeme express.json() pro parsování JSON požadavků (pokud bychom přijímali data)
app.use(express.json());

// Naše filmová data (simulace databáze na serveru)
const movies = [
  {
    id: '1',
    title: 'Velký Gatsby',
    description: 'Bohatý a tajemný Jay Gatsby je posedlý svou bývalou láskou Daisy Buchanan, která žije s manželem Tomem naproti jeho sídlu. Příběh se odvíjí na pozadí bujarých večírků a jazzové éry ve 20. letech v New Yorku.',
    imageUrl: 'https://placehold.co/300x450/000000/FFFFFF?text=Gatsby',
    trailerId: 'r_W9V7dK9hM',
    year: 2013,
    genre: 'Drama, Romantický',
  },
  {
    id: '2',
    title: 'Inception',
    description: 'Zloděj, který krade informace vniknutím do snů obětí, dostane poslední šanci vykoupit se, když mu je nabídnuta nemožná úloha: "inception", tedy implantovat myšlenku do podvědomí.',
    imageUrl: 'https://placehold.co/300x450/000000/FFFFFF?text=Inception',
    trailerId: 'YoDswcK4y8c',
    year: 2010,
    genre: 'Sci-Fi, Akční',
  },
  {
    id: '3',
    title: 'Interstellar',
    description: 'Tým průzkumníků cestuje skrz červenou díru ve snaze zajistit přežití lidstva na jiné planetě, neboť Země umírá.',
    imageUrl: 'https://placehold.co/300x450/000000/FFFFFF?text=Interstellar',
    trailerId: 'zSWdZVtXT7E',
    year: 2014,
    genre: 'Sci-Fi, Dobrodružný',
  },
  {
    id: '4',
    title: 'Matrix',
    description: 'Počítačový hacker Neo zjistí, že lidstvo je uvězněno ve simulované realitě vytvořené stroji a stane se poslední nadějí pro osvobození lidstva.',
    imageUrl: 'https://placehold.co/300x450/000000/FFFFFF?text=Matrix',
    trailerId: 'vKQi3bBA1y8',
    year: 1999,
    genre: 'Sci-Fi, Akční',
  },
  {
    id: '5',
    title: 'Forrest Gump',
    description: 'Mentálně zaostalý, ale dobrosrdečný muž z Alabamy se nevědomky stane svědkem a ovlivní některé z nejdůležitějších událostí 20. století v USA.',
    imageUrl: 'https://placehold.co/300x450/000000/FFFFFF?text=Forrest+Gump',
    trailerId: 'bLvFN2a08d8',
    year: 1994,
    genre: 'Drama, Romantický',
  },
  {
    id: '6',
    title: 'Pulp Fiction',
    description: 'Životy dvou mafiánských zabijáků, boxera, jeho gangsterky a páru lupičů se proplétají v sérii násilných a vtipných událostí.',
    imageUrl: 'https://placehold.co/300x450/000000/FFFFFF?text=Pulp+Fiction',
    trailerId: 's7EdQ4FqbhY',
    year: 1994,
    genre: 'Krimi, Drama',
  },
  {
    id: '7',
    title: 'Titanic',
    description: 'Mladý umělec a bohatá dívka z vyšší společnosti se zamilují na palubě "nepotopitelného" parníku Titanic při jeho první a osudné plavbě.',
    imageUrl: 'https://placehold.co/300x450/000000/FFFFFF?text=Titanic',
    trailerId: 'CHV3c_a-36o',
    year: 1997,
    genre: 'Romantický, Drama',
  },
  {
    id: '8',
    title: 'Leví král',
    description: 'Mladý lev Simba má zdědit trůn po otci Mufasovi, ale tragická událost ho donutí opustit domov. Musí najít sílu vrátit se a bojovat o své právoplatné místo.',
    imageUrl: 'https://placehold.co/300x450/000000/FFFFFF?text=Leví+král',
    trailerId: 'GibiNy4d4vs',
    year: 1994,
    genre: 'Animovaný, Dobrodružný',
  },
];

// Endpoint pro získání všech filmů
app.get('/api/movies', (req, res) => {
  // Simulace zpoždění sítě
  setTimeout(() => {
    res.json(movies); // Odešle filmová data jako JSON
  }, 500);
});

// Spuštění serveru
app.listen(port, () => {
  console.log(`Server běží na http://localhost:${port}`);
  console.log('Nyní můžete spustit svou React aplikaci a připojit se k tomuto backendu.');
});