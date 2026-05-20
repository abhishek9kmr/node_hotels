const express = require('express');
const router = express.Router();

const Person = require('../models/Person'); // Import the Person model

//Post route to add a person

router.post('/', async (req, res) => {
  const data = req.body; // Assuming the request body contains the person data

  //Create a person document using a Mongoose model
  const newPerson = new Person(data);

  //Save the new person to the database
  try {
    const response = await newPerson.save();
    console.log("data saved");
    res.status(200).json(response); // Send the saved person as a response
  } catch (error) {
    console.error('Error saving person:', error);
    res.status(500).json({ error: 'An error occurred while saving the person.' });
  }
}
);

//Get method to get the person

router.get('/', async(req,res)=>{
  try{
  const data = await Person.find();
  console.log(`data fetched`);
  res.status(200).json(data);
  }catch(error){
   console.error('Error getting person:', error);
    res.status(500).json({ error: 'An error occurred while getting the person.' });
  }
});

//Person parameterised Api Call

router.get('/:workType', async (req, res) => {
  try {
    const workType = req.params.workType; // Extract the work type from the URL parameter
    if(workType === 'chef' || workType === 'manager' || workType === 'waiter'){
    // Assuming you already have a Person model and MongoDB connection set up
    const persons = await Person.find({ work: workType });

    // Send the list of persons with the specified work type as a JSON response
    res.json(persons);
    }else{
      res.status(400).json({error: "Invalid work type"})
    }
  } catch (error) {
    console.error('Error fetching persons:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

//Put method in person

router.put('/:id', async (req, res) => {
  try {
    const personId = req.params.id; // Extract the person's ID from the URL parameter
    const updatedPersonData = req.body; // Updated data for the person

    // Assuming you have a Person model
    const response = await Person.findByIdAndUpdate(personId, updatedPersonData, {
      new: true, // Return the updated document
      runValidators: true, // Run Mongoose validation
    });

    if (!response) {
      return res.status(404).json({ error: 'Person not found' });
    }

    // Send the updated person data as a JSON response
    res.json(response);
  } catch (error) {
    console.error('Error updating person:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

//Delete a person

router.delete('/:id', async (req, res) => {
  try {
    const personId = req.params.id; // Extract the person's ID from the URL parameter

    // Assuming you have a Person model
    const deletedPerson = await Person.findByIdAndDelete(personId);

    if (!deletedPerson) {
      return res.status(404).json({ error: 'Person not found' });
    }

    // Send a success message as a JSON response
    res.json({ message: 'Person deleted successfully' });
  } catch (error) {
    console.error('Error deleting person:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});


module.exports = router;