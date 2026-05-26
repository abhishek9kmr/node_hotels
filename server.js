const express = require("express");
const app = express();
const port = 3000;

const db = require("./db"); // Import the database connection
const passport = require("./auth"); // Import the passport configuration

const bodyParser = require("body-parser");
app.use(bodyParser.json()); // Middleware to parse JSON request bodies

//Middleware function
const logRequest = (req, res, next) => {
  console.log(
    `[${new Date().toLocaleString()}] Request made to: ${req.originalUrl}`,
  );
  next(); // Move on to the next phase
};


app.use(passport.initialize());
app.get(
  "/",
  function (req, res) {
    res.send("Welcome to our Hotel");
  },
);

// Import the router files
const personRoutes = require("./routes/personRoutes");
const menuItemRoutes = require("./routes/menuItemRoutes");

// Use the routers
app.use("/person",passport.authenticate("local", { session: false }), personRoutes);
app.use("/menu", menuItemRoutes);

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
