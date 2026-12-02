
require('dotenv').config();

const mongoose = require('mongoose');
const dns = require('node:dns').promises;

const connectDB = require('./config/db');
const Product = require('./models/Product');

// Configure DNS
if (process.env.MONGO_DNS_SERVER) {
    dns.setServers([process.env.MONGO_DNS_SERVER]);
}

// Original FOGUE products
const products = [
    {
        id: 1,
        name: 'Blush Top-Handle Bag',
        price: 18500,
        color: 'Blue',
        stock: 10,
        imageKey: 'product1'
    },
    {
        id: 2,
        name: 'Blush Top-Handle Bag',
        price: 18500,
        color: 'Pink',
        stock: 10,
        imageKey: 'product2'
    },
    {
        id: 3,
        name: 'Blush Top-Handle Bag',
        price: 18500,
        color: 'White',
        stock: 10,
        imageKey: 'product3'
    },
    {
        id: 4,
        name: 'Blush Top-Handle Bag',
        price: 18500,
        color: 'Pink',
        stock: 10,
        imageKey: 'product4'
    }
];

// Insert initial products
async function seedProducts() {

    try {

        await connectDB();
        await Product.init();

        const count = await Product.countDocuments();

        if (count > 0) {

            console.log('Products already exist.');
            console.log('Seeding skipped to protect existing data.');

            return;

        }

        await Product.insertMany(products);

        console.log('Products inserted successfully!');
        console.log(`Total products: ${products.length}`);

    } catch (error) {

        console.error('Seeding failed:', error.message);
        process.exitCode = 1;

    } finally {

        await mongoose.disconnect();

    }

}

seedProducts();
