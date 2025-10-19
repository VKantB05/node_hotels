const mongoose = require('mongoose');

// Define a schema for the Person model
const personSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  age: {
    type: Number,
  },
  work :{
    type: String,
    enum: ['chef', 'waiter', 'manager'],
    required: true
  },
  mobile: {
    type: String,
    required: true
  },
  email :{
    type: String,
    required: true,
    unique: true
  },
  address :{
    type : String
  },
  salary:{
    type: Number,
    required : true
  }
});

// Create a model for the Person schema
const Person = mongoose.model('Person', personSchema);

// added comment for testing git
module.exports = Person;
