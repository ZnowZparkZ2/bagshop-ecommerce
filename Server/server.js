
require('dotenv').config();

const express = require('express');
const dns = require('node:dns').promises;

const connectDB = require('./config/db');
const productRoutes = require('./routes/productRoutes');

const app = express();
const PORT = Number(process.env.PORT) || 5000;

// Configure DNS for MongoDB connection
if (process.env.MONGO_DNS_SERVER) {
    dns.setServers([process.env.MONGO_DNS_SERVER]);
}

// Enable JSON request bodies
app.use(express.json());

// Home route
app.get('/', (request, response) => {

    response.status(200).json({
        message: 'Welcome to FOGUE API',
        status: 'Server is running'
    });

});

// Product API routes
app.use('/api/products', productRoutes);

// Error handling
app.use((error, request, response, next) => {

    console.error(error.message);

    if (error.type === 'entity.parse.failed') {
        return response.status(400).json({
            message: 'Invalid JSON format.'
        });
    }

    response.status(500).json({
        message: 'Internal server error.'
    });

});

// Connect to MongoDB and start the server
async function startServer() {

    try {

        await connectDB();

        app.listen(PORT, '127.0.0.1', () => {
            console.log(
                `FOGUE Server is running at http://127.0.0.1:${PORT}`
            );
        });

    } catch (error) {

        console.error('Server startup failed:', error.message);
        process.exit(1);

    }

}

startServer();
