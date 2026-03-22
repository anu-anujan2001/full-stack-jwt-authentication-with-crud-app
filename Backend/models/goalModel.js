const mongoose = require('mongoose');

const goalSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  title: {
    type: String,
    required: [true, 'Please add a title for the goal']
  },
  description: {
    type: String,
    required: [true, 'Please add a description for the goal']
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Goal', goalSchema);