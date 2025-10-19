const mongoose  = require('mongoose');
require('dotenv').config(); 

// define the mongoDB connection URL
const mongoURL = process.env.DB_URL ;

//set up mongoDB connection
mongoose.connect(mongoURL)
  .then(() => console.log('✅ MongoDB connected successfully'))
  .catch(err => console.error('❌ MongoDB connection error:', err));

//get default connection 
//mongoose maintains a default connection when we use mongoose.connect
const db = mongoose.connection;

// event listener for successful connection
db.on('connected', () => {
  console.log('Mongoose default connection is open');
});

// event listener for connection errors
db.on('error', (err) => {
  console.log('Mongoose default connection has occurred: ' + err);
});

// event listener for disconnection
db.on('disconnected', () => {
  console.log('Mongoose default connection is disconnected');
});

//exports the connection
module.exports = db;