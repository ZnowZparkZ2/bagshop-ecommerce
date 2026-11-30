
import { useState, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router';

import Navbar from './components/Navbar';
import Footer from './components/Footer';

import Home from './pages/Home';
import Products from './pages/Products';
import Cart from './pages/Cart';
import Auth from './pages/Auth';
import Checkout from './pages/Checkout';
import Admin from './pages/Admin';

import initialProducts, { productImages } from './data/products';

import './responsive.css';

function App() {

  // Load saved products
  const [productList, setProductList] = useState(() => {
    try {
      const saved = JSON.parse(
        localStorage.getItem('fogue-products') || 'null'
      );

      return Array.isArray(saved)
        ? saved
        : initialProducts;

    } catch {
      return initialProducts;
    }
  });

  // Load saved shopping bag
  const [bag, setBag] = useState(() => {
    try {
      const saved = JSON.parse(
        localStorage.getItem('fogue-bag') || '[]'
      );

      return Array.isArray(saved) ? saved : [];

    } catch {
      return [];
    }
  });

  const [promoApplied, setPromoApplied] = useState(false);

  const location = useLocation();

  const isAuthPage =
    location.pathname === '/login' ||
    location.pathname === '/register';

  const isAdminPage =
    location.pathname === '/admin';

  // Save product records
  useEffect(() => {
    try {
      localStorage.setItem(
        'fogue-products',
        JSON.stringify(productList)
      );
    } catch {
      console.warn('Unable to save products.');
    }
  }, [productList]);

  // Save shopping bag records
  useEffect(() => {
    try {
      localStorage.setItem(
        'fogue-bag',
        JSON.stringify(bag)
      );
    } catch {
      console.warn('Unable to save shopping bag.');
    }
  }, [bag]);

  // Retrieve the correct product images
  const products = productList.map(product => ({
    ...product,
    image: productImages[product.imageKey]
  }));

  // Retrieve complete shopping bag information
  const cartItems = bag.map(item => {

    const product = products.find(
      product => product.id === item.id
    );

    if (!product || product.stock === 0) {
      return null;
    }

    return {
      ...product,
      quantity: Math.min(item.quantity, product.stock)
    };

  }).filter(Boolean);

  // Shopping bag counter
  const bagCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Add product to shopping bag
  function addToBag(product) {

    const existingProduct = bag.find(
      item => item.id === product.id
    );

    if (product.stock === 0) {
      return;
    }

    if (
      existingProduct &&
      existingProduct.quantity >= product.stock
    ) {
      alert('You have reached the available stock.');
      return;
    }

    setBag(previousBag => {

      const existing = previousBag.find(
        item => item.id === product.id
      );

      if (existing) {

        return previousBag.map(item =>
          item.id === product.id
            ? {
                ...item,
                quantity: Math.min(
                  item.quantity + 1,
                  product.stock
                )
              }
            : item
        );

      }

      return [
        ...previousBag,
        { id: product.id, quantity: 1 }
      ];

    });

  }

  // Update shopping bag quantity
  function changeQuantity(id, amount) {

    const product = products.find(
      product => product.id === id
    );

    if (!product || product.stock === 0) {
      return;
    }

    setBag(previousBag =>
      previousBag.map(item =>
        item.id === id
          ? {
              ...item,
              quantity: Math.min(
                product.stock,
                Math.max(1, item.quantity + amount)
              )
            }
          : item
      )
    );

  }

  // Remove shopping bag item
  function removeFromBag(id) {

    setBag(previousBag =>
      previousBag.filter(item => item.id !== id)
    );

  }

  // Clear shopping bag
  function clearBag() {
    setBag([]);
    setPromoApplied(false);
  }

  // CREATE and UPDATE products
  function saveProduct(product) {

    setProductList(previousProducts => {

      const exists = previousProducts.some(
        item => item.id === product.id
      );

      if (exists) {

        return previousProducts.map(item =>
          item.id === product.id
            ? product
            : item
        );

      }

      return [...previousProducts, product];

    });

    // Keep shopping bag quantities within stock
    setBag(previousBag =>
      previousBag.map(item =>
        item.id === product.id
          ? {
              ...item,
              quantity: Math.min(
                item.quantity,
                product.stock
              )
            }
          : item
      ).filter(item => item.quantity > 0)
    );

  }

  // DELETE product
  function deleteProduct(id) {

    setProductList(previousProducts =>
      previousProducts.filter(
        product => product.id !== id
      )
    );

    // Remove deleted products from shopping bag
    setBag(previousBag =>
      previousBag.filter(item => item.id !== id)
    );

  }

  // Handle page navigation
  useEffect(() => {

    if (location.hash) {

      const section = document.getElementById(
        location.hash.substring(1)
      );

      if (section) {
        section.scrollIntoView();
      }

    } else {

      window.scrollTo({
        top: 0,
        behavior: 'instant'
      });

    }

  }, [location]);

  return (
    <>
      {!isAuthPage && !isAdminPage && (
        <Navbar bagCount={bagCount} />
      )}

      <main>

        <Routes>

          <Route
            path="/"
            element={<Home />}
          />

          <Route
            path="/products"
            element={
              <Products
                products={products}
                onAddToBag={addToBag}
              />
            }
          />

          <Route
            path="/cart"
            element={
              <Cart
                items={cartItems}
                changeQuantity={changeQuantity}
                removeFromBag={removeFromBag}
                promoApplied={promoApplied}
                setPromoApplied={setPromoApplied}
              />
            }
          />

          <Route
            path="/checkout"
            element={
              <Checkout
                items={cartItems}
                promoApplied={promoApplied}
                clearBag={clearBag}
              />
            }
          />

          <Route
            path="/login"
            element={
              <Auth key="login" mode="login" />
            }
          />

          <Route
            path="/register"
            element={
              <Auth key="register" mode="register" />
            }
          />

          <Route
            path="/admin"
            element={
              <Admin
                products={products}
                saveProduct={saveProduct}
                deleteProduct={deleteProduct}
              />
            }
          />

        </Routes>

      </main>

      {!isAuthPage && !isAdminPage && <Footer />}

    </>
  );
}

export default App;
