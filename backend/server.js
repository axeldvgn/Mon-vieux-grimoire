require('dotenv').config();

const mongoose = require('mongoose');
const http = require('http');
const app = require('./app');
const PORT = process.env.PORT || 4000;

mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log('Connexion à MongoDB réussie !');
    http.createServer(app).listen(PORT, () => {
      console.log(`API à l'écoute sur le port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error('Erreur de connexion à MongoDB :', error);
  });