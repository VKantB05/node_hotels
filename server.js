const express = require('express');
const app = express();
const db = require('./db'); // Import the database connection

const bodyParser = require('body-parser');
app.use(bodyParser.json()); // Middleware to parse JSON request bodies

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

app.listen(3000, () => {
  console.log('Server is running on port http://localhost:3000/');
});