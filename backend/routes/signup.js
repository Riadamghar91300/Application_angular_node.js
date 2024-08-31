// routes/signup.js
const express = require('express');
const bcrypt = require('bcrypt');
const pool = require('../db'); // Connexion à la BDD
const router = express.Router();

// Endpoint pour créer un nouvel utilisateur
router.post('/users', async (req, res) => {
  const { nom, prenom, email, date_naissance, adresse, mot_de_passe } = req.body;
  
  try {
    // Vérification si l'email existe déjà dans la BDD
    const existingUserResult = await pool.query(
      'SELECT * FROM av_stock.users WHERE email = $1',
      [email]
    );

    if (existingUserResult.rows.length > 0) {
      return res.status(400).json({ error: 'L\'email existe déjà, veuillez en choisir un autre.' });
    }

    // Hachage du mot de passe avec bcrypt
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(mot_de_passe, saltRounds);

    // Insertion du nouvel utilisateur dans le schéma `av_stock`
    const result = await pool.query(
      'INSERT INTO av_stock.users (nom, prenom, email, date_naissance, adresse, mot_de_passe) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
      [nom, prenom, email, date_naissance, adresse, hashedPassword]
    );

    const newUser = { ...result.rows[0] };
    delete newUser.mot_de_passe;
    res.status(201).json(newUser);

  } catch (error) {
    console.error('Database error:', error);
    res.status(500).json({ error: 'Erreur lors de la création de l\'utilisateur' });
  }
});

module.exports = router;
