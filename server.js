const express = require('express');
const app = express();
const port = 3000;

const db = require('./db'); // Import the database connection

const bodyParser = require('body-parser');
app.use(bodyParser.json()); // Middleware to parse JSON request bodies

const MenuItem = require('./models/MenuItem');

app.get('/', (req, res) => {
  res.send('Hello, World!');
});

// Import the router files
const personRoutes = require("./routes/personRoutes");
const menuItemRoutes = require("./routes/menuItemRoutes");

// Use the routers
app.use('/person', personRoutes)
app.use('/menu', menuItemRoutes);


app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});