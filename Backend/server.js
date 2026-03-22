const express = require('express');
const app = express();
const dotenv = require('dotenv').config();
const cors = require('cors');

// Enable CORS for all routes
app.use(cors());
const port = process.env.PORT || 5000;
const goalsRoutes = require('./routes/goalsRoutes');
const userRoutes = require('./routes/usersRoute');
const errorMiddleware = require('./middleware/errorMiddleware');
const connectDB = require('./config/db');

// Connect to MongoDB
connectDB();

// Middleware to parse JSON bodies
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Use the goals routes
app.use('/api/goals', goalsRoutes);
// Use the user routes
app.use('/api/users', userRoutes);

// Error handling middleware
app.use(errorMiddleware);



app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});