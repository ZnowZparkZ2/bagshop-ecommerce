
const Product = require('../models/Product');

// Validate product information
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

// Support numeric IDs and UUIDs
function getProductId(id) {

    const numberId = Number(id);

    return Number.isSafeInteger(numberId) &&
        String(numberId) === id
        ? numberId
        : id;

}

// READ - Get all products
async function getProducts(request, response) {

    const products = await Product.find();

    response.status(200).json(products);

}

// READ - Get a specific product
async function getProductById(request, response) {

    const id = getProductId(request.params.id);

    const product = await Product.findOne({ id });

    if (!product) {
        return response.status(404).json({
            message: 'Product not found.'
        });
    }

    response.status(200).json(product);

}

// CREATE - Add a new product
async function createProduct(request, response) {

    if (!isValidProduct(request.body)) {
        return response.status(400).json({
            message: 'Invalid product information.'
        });
    }

    const { name, price, color, stock, imageKey } = request.body;

    const newProduct = await Product.create({
        name: name.trim(),
        price,
        color,
        stock,
        imageKey
    });

    response.status(201).json({
        message: 'Product added successfully!',
        product: newProduct
    });

}

// UPDATE - Update an existing product
async function updateProduct(request, response) {

    const id = getProductId(request.params.id);

    if (!isValidProduct(request.body)) {
        return response.status(400).json({
            message: 'Invalid product information.'
        });
    }

    const { name, price, color, stock, imageKey } = request.body;

    const updatedProduct = await Product.findOneAndUpdate(
        { id },
        {
            name: name.trim(),
            price,
            color,
            stock,
            imageKey
        },
        {
            returnDocument: 'after',
            runValidators: true
        }
    );

    if (!updatedProduct) {
        return response.status(404).json({
            message: 'Product not found.'
        });
    }

    response.status(200).json({
        message: 'Product updated successfully!',
        product: updatedProduct
    });

}

// DELETE - Remove an existing product
async function deleteProduct(request, response) {

    const id = getProductId(request.params.id);

    const deletedProduct = await Product.findOneAndDelete({ id });

    if (!deletedProduct) {
        return response.status(404).json({
            message: 'Product not found.'
        });
    }

    response.status(200).json({
        message: 'Product deleted successfully!',
        product: deletedProduct
    });

}

// Export controller functions
module.exports = {
    getProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct
};
