const express = require('express');
const app = express();
const port = 3000;

const db = require('./db'); // Import the database connection

const bodyParser = require('body-parser');
app.use(bodyParser.json()); // Middleware to parse JSON request bodies

const Person = require('./models/Person'); // Import the Person model
const MenuItem = require('./models/MenuItem');

app.get('/', (req, res) => {
  res.send('Hello, World!');
});


//Post route to add a person

app.post('/person', async (req, res) => {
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

app.get('/person', async(req,res)=>{
  try{
  const data = await Person.find();
  console.log(`data fetched`);
  res.status(200).json(data);
  }catch(error){
   console.error('Error getting person:', error);
    res.status(500).json({ error: 'An error occurred while getting the person.' });
  }
});

//Parameterised Api Call

app.get('/person/:workType', async (req, res) => {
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


//Post method for menu

app.post('/menu', async (req, res) => {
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

app.get('/menu', async(req,res)=>{
  try{
  const data = await MenuItem.find();
  console.log(`menu data fetched`);
  res.status(200).json(data);
  }catch(error){
   console.error('Error getting menu:', error);
    res.status(500).json({ error: 'An error occurred while getting the menu.' });
  }
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});