const express = require('express');
const router = express.Router();

const MenuItem = require('../models/MenuItem'); // Import the MenuItem model

//Post method for menu

router.post('/', async (req, res) => {
  const data = req.body; // Assuming the request body contains the menu data

  //Create a menu document using a Mongoose model
  const newMenu = new MenuItem(data);

  //Save the new menu to the database
  try {
    const response = await newMenu.save();
    console.log("data saved");
    res.status(200).json(response); // Send the saved menu as a response
  } catch (error) {
    console.error('Error saving menu:', error);
    res.status(500).json({ error: 'An error occurred while saving the menu.' });
  }
}
);

//Get method to get the menu

router.get('/', async(req,res)=>{
  try{
  const data = await MenuItem.find();
  console.log(`menu data fetched`);
  res.status(200).json(data);
  }catch(error){
   console.error('Error getting menu:', error);
    res.status(500).json({ error: 'An error occurred while getting the menu.' });
  }
});

module.exports = router;