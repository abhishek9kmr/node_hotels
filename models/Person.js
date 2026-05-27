const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

// Define the Person schema
const personSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  age: {
    type: Number,
    required: true
  },
  work: {
    type: String,
    enum: ['chef', 'waiter', 'manager'],
    required: true
  },
  mobile: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  address: {
    type: String,
  },
  salary: {
    type: Number,
    required: true
  },
  username: {
    type: String,
    required: true,
  },
  password: {
    type: String,
    required: true,
  }
});


//The code is not as per tutorial.
personSchema.pre("save", async function () {
  const person = this;

  if (!person.isModified("password")) return;

  const salt = await bcrypt.genSalt(10);
  person.password = await bcrypt.hash(person.password, salt);
});


// Define the comparePassword method
personSchema.methods.comparePassword = async function(candidatePassword) {

    console.log("Entered Password:", candidatePassword);
    console.log("Stored Hash:", this.password);

    const isMatch = await bcrypt.compare(candidatePassword, this.password);

    console.log("Compare Result:", isMatch);

    return isMatch;
};

// Create the Person model
const Person = mongoose.model('Person', personSchema);

// Export the Person model
module.exports = Person;