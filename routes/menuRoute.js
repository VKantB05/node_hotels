const express = require('express');
const router =  express.Router();

const menu = require('../models/menu');

//post route to add a menu
router.post('/add-menu',async(req,res) => {
  try{
      const data = req.body;
      
      const newItem = new menu(data);
      const response = await newItem.save();
      console.log('Menu item added successfully!');
      res.status(200).json(response);
  }catch(err){
          console.log(err);
          res.status(500).json({error:'error to add menu'});
  }
});

// get route to fetch all menu data
router.get('/menu', async(req,res) => {
    try{
        const data = await menu.find();
        console.log('fetch menu successfully:');
        res.status(200).json(data);
    }catch(err){
        console.log(err);
        res.status(500).json({error : 'Internal server error'});
    }
});

router.get('/menu/:tasteType', async(req,res) => {
    try{
        const tasteType = req.params.tasteType;
        if(tasteType == 'spicy' || tasteType == 'sweet' || tasteType == 'sour'){
        const response = await menu.find({taste : tasteType});
        console.log('response fetched');
        res.status(200).json(response);
      }else{
        res.status(404).json({error : 'Invalid Taste Type'})
      }
    }catch(err){
        console.log(err);
        res.status(500).json({error : 'Internal server error'});
    }
})

module.exports = router;