
import { useState } from 'react';
import { Link } from 'react-router';
import { productImages } from '../data/products';
import { formatPrice } from '../utils/cartTotals';
import './Admin.css';

const emptyForm = {
  name: '',
  price: '',
  color: 'Pink',
  stock: '',
  imageKey: 'product1'
};

function Admin({ products, saveProduct, deleteProduct }) {

  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [message, setMessage] = useState('');
  const [processing, setProcessing] = useState(false);

  // Dashboard statistics
  const totalProducts = products.length;

  const totalStock = products.reduce(
    (total, product) => total + product.stock,
    0
  );

  const totalColors = new Set(
    products.map(product => product.color)
  ).size;

  // Search products
  const filteredProducts = products.filter(product =>
    `${product.name} ${product.color}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  // Open add product form
  function openAddForm() {

    setEditingId(null);
    setForm(emptyForm);
    setMessage('');
    setShowForm(true);

  }

  // Open edit product form
  function openEditForm(product) {

    setEditingId(product.id);

    setForm({
      name: product.name,
      price: product.price,
      color: product.color,
      stock: product.stock,
      imageKey: product.imageKey
    });

    setMessage('');
    setShowForm(true);

  }

  // Handle form changes
  function handleChange(event) {

    const { name, value } = event.target;

    setForm(previous => ({
      ...previous,
      [name]: value
    }));

  }

  // CREATE and UPDATE products
  async function handleSubmit(event) {

    event.preventDefault();

    if (processing) {
      return;
    }

    const price = Number(form.price);
    const stock = Number(form.stock);

    if (
      !form.name.trim() ||
      !Number.isFinite(price) ||
      price <= 0 ||
      form.stock === '' ||
      !Number.isInteger(stock) ||
      stock < 0
    ) {

      setMessage('Please enter valid product information.');
      return;

    }

    const product = {
      id: editingId ?? crypto.randomUUID(),
      name: form.name.trim(),
      price: price,
      color: form.color,
      stock: stock,
      imageKey: form.imageKey
    };

    setProcessing(true);
    setMessage('');

    try {

      const success = await saveProduct(product);

      if (!success) {

        setMessage('Unable to save product. Please try again.');
        return;

      }

      setMessage(
        editingId !== null
          ? 'Product updated successfully!'
          : 'Product added successfully!'
      );

      setShowForm(false);
      setForm(emptyForm);
      setEditingId(null);

    } catch {

      setMessage('Unable to save product.');

    } finally {

      setProcessing(false);

    }

  }

  // DELETE product
  async function handleDelete(product) {

    if (processing) {
      return;
    }

    const confirmed = window.confirm(
      `Are you sure you want to delete ${product.name}?`
    );

    if (!confirmed) {
      return;
    }

    setProcessing(true);
    setMessage('');

    try {

      const success = await deleteProduct(product.id);

      if (!success) {

        setMessage('Unable to delete product. Please try again.');
        return;

      }

      setMessage('Product deleted successfully!');

      if (editingId === product.id) {

        setShowForm(false);
        setEditingId(null);
        setForm(emptyForm);

      }

    } catch {

      setMessage('Unable to delete product.');

    } finally {

      setProcessing(false);

    }

  }

  return (

    <div className="admin-page">

      <aside className="admin-sidebar">

        <h1>FOGUE</h1>
        <p>ADMIN PANEL</p>

        <nav>

          <a href="#admin-overview">
            Dashboard
          </a>

          <a href="#admin-products">
            Product Management
          </a>

          <Link to="/products">
            View Store
          </Link>

          <Link to="/">
            Back to Home
          </Link>

        </nav>

      </aside>

      <section className="admin-main">

        <div
          className="admin-heading"
          id="admin-overview"
        >

          <h1>Dashboard</h1>
          <p>Welcome to FOGUE's management panel.</p>

        </div>

        <div className="admin-stats">

          <div className="admin-stat-card">
            <p>Total Products</p>
            <h2>{totalProducts}</h2>
          </div>

          <div className="admin-stat-card">
            <p>Product Colors</p>
            <h2>{totalColors}</h2>
          </div>

          <div className="admin-stat-card">
            <p>Total Stock</p>
            <h2>{totalStock}</h2>
          </div>

        </div>

        <div
          className="admin-products-panel"
          id="admin-products"
        >

          <div className="admin-panel-heading">

            <h2>Product Management</h2>

            <button
              type="button"
              className="admin-primary-button"
              onClick={openAddForm}
              disabled={processing}
            >
              + Add Product
            </button>

          </div>

          <input
            type="search"
            className="admin-search"
            placeholder="Search products..."
            aria-label="Search products"
            value={search}
            onChange={event => setSearch(event.target.value)}
          />

          {message && (

            <p className="admin-message" role="status">
              {message}
            </p>

          )}

          {showForm && (

            <form
              className="admin-product-form"
              onSubmit={handleSubmit}
            >

              <h2>
                {editingId !== null
                  ? 'Edit Product'
                  : 'Add New Product'}
              </h2>

              <div className="admin-form-grid">

                <div className="admin-field">

                  <label htmlFor="productName">
                    Product name
                  </label>

                  <input
                    type="text"
                    id="productName"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    disabled={processing}
                    required
                  />

                </div>

                <div className="admin-field">

                  <label htmlFor="productPrice">
                    Price (PHP)
                  </label>

                  <input
                    type="number"
                    id="productPrice"
                    name="price"
                    min="0.01"
                    step="0.01"
                    value={form.price}
                    onChange={handleChange}
                    disabled={processing}
                    required
                  />

                </div>

                <div className="admin-field">

                  <label htmlFor="productColor">
                    Color
                  </label>

                  <select
                    id="productColor"
                    name="color"
                    value={form.color}
                    onChange={handleChange}
                    disabled={processing}
                  >

                    <option value="Pink">Pink</option>
                    <option value="White">White</option>
                    <option value="Blue">Blue</option>

                  </select>

                </div>

                <div className="admin-field">

                  <label htmlFor="productStock">
                    Stock quantity
                  </label>

                  <input
                    type="number"
                    id="productStock"
                    name="stock"
                    min="0"
                    step="1"
                    value={form.stock}
                    onChange={handleChange}
                    disabled={processing}
                    required
                  />

                </div>

                <div className="admin-field">

                  <label htmlFor="productImage">
                    Product image
                  </label>

                  <select
                    id="productImage"
                    name="imageKey"
                    value={form.imageKey}
                    onChange={handleChange}
                    disabled={processing}
                  >

                    <option value="product1">
                      Blue handbag
                    </option>

                    <option value="product2">
                      Pink fur handbag
                    </option>

                    <option value="product3">
                      White handbag
                    </option>

                    <option value="product4">
                      Pink handbag
                    </option>

                  </select>

                </div>

              </div>

              <img
                className="admin-image-preview"
                src={productImages[form.imageKey]}
                alt="Selected product preview"
              />

              <div className="admin-form-buttons">

                <button
                  type="submit"
                  className="admin-primary-button"
                  disabled={processing}
                >

                  {processing
                    ? 'Saving...'
                    : editingId !== null
                      ? 'Save Changes'
                      : 'Add Product'}

                </button>

                <button
                  type="button"
                  className="admin-cancel-button"
                  onClick={() => setShowForm(false)}
                  disabled={processing}
                >
                  Cancel
                </button>

              </div>

            </form>

          )}

          <div className="admin-table-wrapper">

            <table className="admin-table">

              <thead>

                <tr>
                  <th>Product</th>
                  <th>Color</th>
                  <th>Price</th>
                  <th>Stock</th>
                  <th>Actions</th>
                </tr>

              </thead>

              <tbody>

                {filteredProducts.map(product => (

                  <tr key={product.id}>

                    <td>

                      <div className="admin-product-info">

                        <img
                          src={product.image}
                          alt={product.name}
                        />

                        <span>{product.name}</span>

                      </div>

                    </td>

                    <td>{product.color}</td>

                    <td>{formatPrice(product.price)}</td>

                    <td>{product.stock}</td>

                    <td>

                      <div className="admin-actions">

                        <button
                          type="button"
                          className="admin-edit-button"
                          onClick={() => openEditForm(product)}
                          disabled={processing}
                        >
                          Edit
                        </button>

                        <button
                          type="button"
                          className="admin-delete-button"
                          onClick={() => handleDelete(product)}
                          disabled={processing}
                        >
                          Delete
                        </button>

                      </div>

                    </td>

                  </tr>

                ))}

                {filteredProducts.length === 0 && (

                  <tr>

                    <td colSpan="5">
                      No products found.
                    </td>

                  </tr>

                )}

              </tbody>

            </table>

          </div>

        </div>

      </section>

    </div>

  );

}

export default Admin;
