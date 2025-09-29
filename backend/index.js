// Importer les dépendances
const express = require('express');
require('dotenv').config(); // Charge les variables d'environnement du fichier .env

// Initialiser l'application Express
const app = express();

// Définir le port
// Utilise le port défini dans le .env, ou le port 3000 par défaut
const PORT = process.env.PORT || 3000;

// Middleware pour parser le JSON dans les requêtes
app.use(express.json());

// Route de test simple pour vérifier que le serveur fonctionne
app.get('/', (req, res) => {
  res.json({ message: 'Bienvenue sur l\'API de Bridge !' });
});

// Démarrer le serveur
app.listen(PORT, () => {
  console.log(`Serveur démarré et à l'écoute sur le port ${PORT}`);
});