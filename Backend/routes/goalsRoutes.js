const express = require('express');
const router = express.Router();
const {getGoals, createGoal, getGoalById, updateGoal, deleteGoal} = require('../controllers/goalsController');
const { protect } = require('../middleware/authMiddleware');

// Protect all routes
router.use(protect);



router.get('/', getGoals);
router.post('/', createGoal);


router.put('/:id', updateGoal);
router.delete('/:id', deleteGoal); 


module.exports = router;