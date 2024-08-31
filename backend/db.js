// db.js
const { Pool } = require('pg');

// Configuration de la connexion PostgreSQL
const pool = new Pool({
  user: 'postgres', 
  host: 'localhost',
  database: 'postgres', // Votre base de données PostgreSQL
  password: 'Codghost123456#', 
  port: 5432, 
});

pool.connect((err) => {
  if (err) {
    console.error('Erreur de connexion à la base de données', err);
  } else {
    console.log('Connecté à la base de données PostgreSQL');
  }
});

module.exports = pool;
