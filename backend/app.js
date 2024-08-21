const express = require('express');
const bodyParser = require('body-parser');
const pool = require('./db'); // Connexion PostgreSQL
const app = express();
const port = 5000;
const cors = require('cors');

app.use(cors());
app.use(bodyParser.json());


app.post('/api/users', async (req, res) => {
console.log("abouch");
const { nom, prenom, email, date_naissance, adresse, mot_de_passe } = req.body;

  try {
    const result = await pool.query(
      'INSERT INTO users (nom, prenom, email, date_naissance, adresse, mot_de_passe) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
      [nom, prenom, email, date_naissance, adresse, mot_de_passe]
    );

    res.status(201).json({ user: result.rows[0] });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erreur lors de la création de l\'utilisateur' });
  }
});

// Démarrer le serveur
app.listen(port, () => {
  console.log(`Serveur en cours d'exécution sur le port ${port}`);
});
