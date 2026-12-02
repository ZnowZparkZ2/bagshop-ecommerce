
const express = require('express');
const { randomUUID } = require('node:crypto');

const app = express();
const PORT = 5000;


app.use(express.json());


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


function isValidProduct(product) {

    const { name, price, color, stock, imageKey } = product || {};

    return (
        typeof name === 'string' &&
        name.trim() !== '' &&
        Number.isFinite(price) &&
        price > 0 &&
        Number.isInteger(stock) &&
        stock >= 0 &&
        ['Pink', 'White', 'Blue'].includes(color) &&
        ['product1', 'product2', 'product3', 'product4'].includes(imageKey)
    );
}


app.get('/', (request, response) => {
    response.status(200).json({
        message: 'Welcome to FOGUE API',
        status: 'Server is running'
    });
});


app.get('/api/products', (request, response) => {
    response.status(200).json(products);
});


app.get('/api/products/:id', (request, response) => {

    const id = request.params.id;

    const product = products.find(
        item => String(item.id) === id
    );

    if (!product) {
        return response.status(404).json({
            message: 'Product not found.'
        });
    }

    response.status(200).json(product);
});


app.post('/api/products', (request, response) => {

    if (!isValidProduct(request.body)) {
        return response.status(400).json({
            message: 'Invalid product information.'
        });
    }

    const { name, price, color, stock, imageKey } = request.body;

    const newProduct = {
        id: randomUUID(),
        name: name.trim(),
        price,
        color,
        stock,
        imageKey
    };

    products.push(newProduct);

    response.status(201).json({
        message: 'Product added successfully!',
        product: newProduct
    });
});


app.put('/api/products/:id', (request, response) => {

    const id = request.params.id;

    const index = products.findIndex(
        item => String(item.id) === id
    );

    if (index === -1) {
        return response.status(404).json({
            message: 'Product not found.'
        });
    }

    if (!isValidProduct(request.body)) {
        return response.status(400).json({
            message: 'Invalid product information.'
        });
    }

    const { name, price, color, stock, imageKey } = request.body;

    const updatedProduct = {
        id: products[index].id,
        name: name.trim(),
        price,
        color,
        stock,
        imageKey
    };

    products[index] = updatedProduct;

    response.status(200).json({
        message: 'Product updated successfully!',
        product: updatedProduct
    });
});


app.delete('/api/products/:id', (request, response) => {

    const id = request.params.id;

    const index = products.findIndex(
        item => String(item.id) === id
    );

    if (index === -1) {
        return response.status(404).json({
            message: 'Product not found.'
        });
    }

    const deletedProduct = products.splice(index, 1)[0];

    response.status(200).json({
        message: 'Product deleted successfully!',
        product: deletedProduct
    });
});


app.listen(PORT, '127.0.0.1', () => {
    console.log(`FOGUE Server is running at http://127.0.0.1:${PORT}`);
});
