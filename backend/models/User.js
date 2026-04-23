const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String, // Removed required: true to allow Google login
  },
  googleId: {
    type: String,
    unique: true,
    sparse: true, // Allows multiple null googleId values
  }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
