const passport = require("passport");
const LocalStrategy = require("passport-local").Strategy;
const Person = require("./models/Person");

passport.use(
  new LocalStrategy(
    {
      usernameField: "username",
      passwordField: "password",
      passReqToCallback: true,
    },
    async (req, username, password, done) => {
      try {

        // Read from query params
        const queryUsername = req.query.username;
        const queryPassword = req.query.password;

        console.log("Entered Username:", queryUsername);
        console.log("Entered Password:", queryPassword);

        const user = await Person.findOne({
          username: queryUsername,
        });

        if (!user) {
          return done(null, false, {
            message: "Incorrect username",
          });
        }

        const isMatch = await user.comparePassword(queryPassword);

        console.log("Password Match:", isMatch);

        if (!isMatch) {
          return done(null, false, {
            message: "Incorrect password",
          });
        }

        return done(null, user);

      } catch (err) {
        return done(err);
      }
    }
  )
);

module.exports = passport;