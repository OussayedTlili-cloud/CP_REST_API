const express = require("express");
const app = express();
require("dotenv").config();
const cors = require('cors');

// Middleware
app.use(express.json());
app.use(cors()); // Permet les requêtes du frontend

const connectDB = require("./config/connectDB");
connectDB();

// Routes
app.use('/api/contact', require('./routes/contact'));
app.use('/api/user', require('./routes/user')); // Optionnel

// Route de test
app.get('/', (req, res) => {
  res.send('API is running...');
});

const PORT = process.env.PORT || 6600;
app.listen(PORT, error => {
  error ? console.error(`Fail to connect, ${error}`) :
  console.log(`Server is running on port ${PORT}`);
});