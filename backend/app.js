// app.js
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const pool = require('./db'); // Connexion à PostgreSQL

const app = express();
const port = 5000;

// Middleware CORS pour permettre les requêtes cross-origin
app.use(cors());

// Middleware pour parser les données JSON des requêtes
app.use(bodyParser.json());

// Importer les routes
const signupRoute = require('./routes/signup');

// Utiliser les routes avec un préfixe API
app.use('/api/signup', signupRoute);

// Démarrer le serveur
app.listen(port, () => {
  console.log(`Serveur en cours d'exécution sur le port ${port}`);
});
