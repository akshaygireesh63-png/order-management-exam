const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

dotenv.config();

const app = express();

app.use(express.json());

// Connect to databasen
connectDB();

// Home page
app.get('/', (req, res) => {
    res.send("Order Management API is running");
});

// Order routes
app.use('/api/orders', require('./routes/orderRoutes'));

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log("Server running on port " + PORT);
});