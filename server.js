const express = require('express');
const app = express();
const db = require('./db'); // Import the database connection
require('dotenv').config(); // Load environment variables from .env file
const passport = require('./auth'); 


const bodyParser = require('body-parser');
app.use(bodyParser.json()); // req. body
const PORT = process.env.PORT || 3000; 



//middleware function
const logRequest = (req, res, next) => {
  console.log(`[${new Date().toISOString()}] request Made to: ${req.originalUrl}`);
  next(); // move to the next middleware or route handler
};
app.use(logRequest);


app.use(passport.initialize());
const localAuthMiddleware = passport.authenticate('local', { session: false });

app.get('/', localAuthMiddleware,(req, res) => {
  res.send('Welcome to Our Hotel!');
});



// import the router files 
const MenuItemRoutes = require('./routes/menuRoute');
const personRoutes = require('./routes/PersonRoute');

//use the router files 
app.use('/',MenuItemRoutes);
app.use('/',localAuthMiddleware,personRoutes);

app.listen(PORT, () => {
  console.log('Server is running on port http://localhost:3000/');
});