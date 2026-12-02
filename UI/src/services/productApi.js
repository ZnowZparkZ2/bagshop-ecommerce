
const API_URL = '/api/products';

// Handle API responses
async function handleResponse(response) {

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || 'Something went wrong.');
    }

    return data;

}

// READ - Get all products
export async function getProducts() {

    const response = await fetch(API_URL);

    return handleResponse(response);

}

// READ - Get a specific product
export async function getProductById(id) {

    const response = await fetch(`${API_URL}/${id}`);

    return handleResponse(response);

}

// CREATE - Add a new product
export async function createProduct(product) {

    const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(product)
    });

    return handleResponse(response);

}

// UPDATE - Update an existing product
export async function updateProduct(id, product) {

    const response = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(product)
    });

    return handleResponse(response);

}

// DELETE - Remove a product
export async function deleteProduct(id) {

    const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
    });

    return handleResponse(response);

}
