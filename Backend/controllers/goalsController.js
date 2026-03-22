const Goal = require('../models/goalModel');
const User = require('../models/userModel');
const asyncHandler = require('express-async-handler');

// @desc Get all goals
// @route GET /api/goals
// @access Public
const getGoals = asyncHandler(async (req, res) => {
  const goals = await Goal.find({ user: req.user.id });
  res.status(200).json(goals);
});

// @desc Create a new goal
// @route POST /api/goals
// @access Public
const createGoal = asyncHandler(async (req, res) => {
  if (!req.body.title || !req.body.description) {
    res.status(400);
    throw new Error('Please add a title and description for the goal');
  }
  req.body.user = req.user.id; // Associate the goal with the authenticated user
  const goal = await Goal.create(req.body);
  res.status(201).json(goal);
});



// @desc Update a goal by ID
// @route PUT /api/goals/:id
// @access Private
const updateGoal = asyncHandler(async (req, res) => {
  const goal = await Goal.findById(req.params.id);
  if (!goal) {
    res.status(404);
    throw new Error('Goal not found');
  }
  
  if (!req.user) {
    res.status(401);
    throw new Error('User not found');
  }

  if (goal.user.toString() !== req.user.id) {
    res.status(401);
    throw new Error('User not authorized');
  }


  const updatedGoal = await Goal.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.status(200).json(updatedGoal);
});

// @desc Delete a goal by ID
// @route DELETE /api/goals/:id
// @access Private
const deleteGoal = asyncHandler(async (req, res) => {
  const goal = await Goal.findById(req.params.id);

  if (!goal) {
    res.status(404);
    throw new Error('Goal not found');
  }

  if (!req.user) {
    res.status(401);
    throw new Error('User not found');
  }

  if (goal.user.toString() !== req.user.id) {
    res.status(401);
    throw new Error('User not authorized');
  }

  await Goal.findByIdAndDelete(req.params.id);

  res.status(200).json({
    id: req.params.id,
    message: 'Goal deleted successfully',
  });
});
module.exports = { getGoals, createGoal, updateGoal, deleteGoal };