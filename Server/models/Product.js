
const mongoose = require('mongoose');
const { randomUUID } = require('node:crypto');

// Define the product structure
const productSchema = new mongoose.Schema({

    id: {
        type: mongoose.Schema.Types.Mixed,
        required: true,
        unique: true,
        default: randomUUID
    },

    name: {
        type: String,
        required: true,
        trim: true
    },

    price: {
        type: Number,
        required: true,
        validate: value => Number.isFinite(value) && value > 0
    },

    color: {
        type: String,
        required: true,
        enum: ['Pink', 'White', 'Blue']
    },

    stock: {
        type: Number,
        required: true,
        min: 0,
        validate: Number.isInteger
    },

    imageKey: {
        type: String,
        required: true,
        enum: ['product1', 'product2', 'product3', 'product4']
    }

}, {
    timestamps: true,
    versionKey: false,
    id: false
});

// Export the Product model
module.exports = mongoose.model('Product', productSchema);
