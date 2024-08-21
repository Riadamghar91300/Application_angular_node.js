const { Pool } = require('pg');

const pool = new Pool({
  user: 'postgres', // Votre nom d'utilisateur PostgreSQL
  host: 'localhost',
  database: 'avehri', // Nom de votre base de données
  password: 'Codghost123456#', // Votre mot de passe PostgreSQL
  port: 5432, // Port par défaut de PostgreSQL
});

pool.connect((err) => {
  if (err) {
    console.error('Erreur de connexion à la base de données', err);
  } else {
    console.log('Connecté à la base de données PostgreSQL');
  }
});

module.exports = pool;
