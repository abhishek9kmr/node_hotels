const passport = require("passport");
const LocalStrategy = require("passport-local").Strategy;
const Person = require("./models/Person"); // Import the Person model


//Middleware function
//The below code is not according to tutorial.
passport.use(
  new LocalStrategy(
    {
      usernameField: "username",
      passwordField: "password",
      passReqToCallback: true,
    },
    async (req, username, password, done) => {
      try {
        username = req.query.username;
        password = req.query.password;

        console.log("Received credentials:", username, password);

        // Validate input first
        if (!username || !password) {
          return done(null, false, {
            message: "Username and password required",
          });
        }

        const user = await Person.findOne({ username });

        if (!user) {
          return done(null, false, {
            message: "Incorrect username",
          });
        }

        const isPasswordMatch = user.password === password;

        if (!isPasswordMatch) {
          return done(null, false, {
            message: "Incorrect password",
          });
        }

        return done(null, user);

      } catch (error) {
        return done(error);
      }
    }
  )
);

module.exports = passport;


