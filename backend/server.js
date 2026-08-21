require('dotenv').config();
const app = require('./src/app');
const connectDB = require('./src/config/db');

// Define the port, defaulting to 5000 if not specified in .env
const PORT = process.env.PORT || 5000;

// Initialize server and database connection
const startServer = async () => {
    // Connect to the database first
    await connectDB();
    
    // Start the Express server
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
};

startServer();