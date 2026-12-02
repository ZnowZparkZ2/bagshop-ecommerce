
const express = require('express');

const {
    getProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct
} = require('../controllers/productController');

const router = express.Router();

// READ - Get all products
router.get('/', getProducts);

// READ - Get a specific product
router.get('/:id', getProductById);

// CREATE - Add a new product
router.post('/', createProduct);

// UPDATE - Update an existing product
router.put('/:id', updateProduct);

// DELETE - Remove an existing product
router.delete('/:id', deleteProduct);

module.exports = router;
