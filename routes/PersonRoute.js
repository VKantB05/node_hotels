const express = require('express');
const router =  express.Router();
const Person = require('../models/person');
const { jwtAuthMiddleware , generateToken} = require('../jwt');

//POST route to add a person
router.post('/signup',async(req,res) =>{
  try{
      const data = req.body // assuming the request body contains the person data

      // create a new person documnet using the mongoose model
      const newPerson = new Person(data);

       // save the person to the database
      const response =  await newPerson.save(); // Yaha await use hua hai kyunki .save() ek asynchronous operation hai.
      console.log('Person added successfully:');

      const payload = {
        id : response.id,
        username : response.username
      }
      console.log(JSON.stringify(payload));
      const token  = generateToken(payload);
      console.log('Generated JWT Token:', token);

      res.status(200).json({ response: response, token: token });

  }catch(err){
      console.error('Error adding person:', err);
      res.status(500).json({ error: 'Failed to add person' });
  }
})

//login route
router.post('/login', async(req,res) => {
  try{
      const { username, password } = req.body;
      const user = await Person.findOne({ username: username });

      if(!user || !(await user.comparePassword(password))){
          return res.status(401).json({ error : 'Invalid username or password' });
      }

      ///generate jwt token
      const payload = {
          id : user.id,
          username : user.username
      }
      const token = generateToken(payload);

      res.json({ token });
  }catch(err){
    console.log(err);
    res.status(500).json({ error : 'Internal Server Error' });
  }

});

// profile route to get user info
router.get('/profile',jwtAuthMiddleware, async(req,res) => {
  try{
      const userData = req.user; // get the user info from the request object

      const userID = userData.id;
      const user = await Person.findById(userID); 
      res.status(200).json({ user });
  }catch(err){
      console.log(err);
      res.status(500).json({ error: 'Failed to fetch user profile' });
  }

});

// get route to fetch all persons
router.get('/person',jwtAuthMiddleware, async(req,res) => {
  try{
      const data = await Person.find();
      console.log('Persons fetched successfully:');
      res.status(200).json(data);
  }catch(err){
      console.log('Error fetching persons:', err);
      res.status(500).json({ error: 'Failed to fetch persons' });
  }
})
// get route to fetch persons by work type , worktype is a path parameter
router.get('/person/:workType',async(req,res) => {
  try{
      const workType = req.params.workType;
      if(workType == 'chef' || workType == 'manager' || workType == 'waiter'){
        const response = await Person.find({work : workType});
        console.log('response fetched');
        res.status(200).json(response);
      }else{
        res.status(404).json({error : 'Invalid Server Type'})
      }
  }catch(err){
     console.log(err);
      res.status(500).json({ error: 'Internal server Error' });
  }
})

//put route to update person salary by id , id is a path parameter

router.put('/person/:id' ,async (req,res) => {
  try{
  const personId = req.params.id;
  const updatedData = req.body;

  const response = await Person.findByIdAndUpdate(personId, updatedData,{
    new : true, // to return the updated document
    runValidators : true // to run schema validators on update
  });

  if(!response){
    return res.status(404).json({ error : 'Person not found'});
  }

  console.log('Person salary updated successfully');
  res.status(200).json(response);
}
  catch(err){
    console.error(err);
    res.status(500).json({ error : 'Internal Server Error' });
  }
});

// delete route to delete a person by id , id is a path parameter
router.delete('/person/:id',async(req,res) => {
  try{
    const personId = req.params.id;
    const response = await Person.findByIdAndDelete(personId);

    if(!response){
      return res.status(404).json({ error : 'Person not found'});
    }

    console.log('Person deleted successfully');
    res.status(200).json(response);
  }catch(err){
    console.error(err);
    res.status(500).json({ error : 'Internal Server Error' });
  }
})


module.exports = router;