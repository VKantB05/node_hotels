const express = require('express');
const app = express();
const db = require('./db'); // Import the database connection
require('dotenv').config(); // Load environment variables from .env file

const bodyParser = require('body-parser');
app.use(bodyParser.json()); // Middleware to parse JSON request bodies
const PORT = process.env.PORT || 3000; // Use PORT from .env or default to 3000

const Person = require('./models/person'); // Import the Person model
const Menu =  require('./models/menu'); // Import the Menu model

app.get('/', (req, res) => {
  res.send('Welcome to Our Hotel!');
});


// import the router files 
const MenuItemRoutes = require('./routes/menuRoute');
const personRoutes = require('./routes/PersonRoute');

//use the router files 
app.use('/',MenuItemRoutes);
app.use('/',personRoutes);

app.listen(PORT, () => {
  console.log('Server is running on port http://localhost:3000/');
});