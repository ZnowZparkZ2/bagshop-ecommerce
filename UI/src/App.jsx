
import { useState, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router';

import Navbar from './components/Navbar';
import Footer from './components/Footer';

import Home from './pages/Home';
import Products from './pages/Products';
import Cart from './pages/Cart';
import Auth from './pages/Auth';

import products from './data/products';

import './responsive.css';

function App() {

  const [bag, setBag] = useState(() => {
    try {
      const savedBag = JSON.parse(
        localStorage.getItem('fogue-bag') || '[]'
      );

      return Array.isArray(savedBag) ? savedBag : [];
    } catch {
      return [];
    }
  });

  const location = useLocation();

  const isAuthPage =
    location.pathname === '/login' ||
    location.pathname === '/register';

  useEffect(() => {
    try {
      localStorage.setItem('fogue-bag', JSON.stringify(bag));
    } catch {
      console.warn('Unable to save shopping bag.');
    }
  }, [bag]);

  const cartItems = bag.map(item => {

    const product = products.find(
      product => product.id === item.id
    );

    if (!product) return null;

    return {
      ...product,
      quantity: item.quantity
    };

  }).filter(Boolean);

  const bagCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  function addToBag(product) {

    setBag(previousBag => {

      const existingProduct = previousBag.find(
        item => item.id === product.id
      );

      if (existingProduct) {

        return previousBag.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );

      }

      return [
        ...previousBag,
        { id: product.id, quantity: 1 }
      ];

    });

  }

  function changeQuantity(id, amount) {

    setBag(previousBag =>
      previousBag.map(item =>
        item.id === id
          ? {
              ...item,
              quantity: Math.max(1, item.quantity + amount)
            }
          : item
      )
    );

  }

  function removeFromBag(id) {

    setBag(previousBag =>
      previousBag.filter(item => item.id !== id)
    );

  }

  useEffect(() => {

    if (location.hash) {

      const section = document.getElementById(
        location.hash.substring(1)
      );

      if (section) {
        section.scrollIntoView();
      }

    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }

  }, [location]);

  return (
    <>
      {!isAuthPage && <Navbar bagCount={bagCount} />}

      <main>

        <Routes>

          <Route
            path="/"
            element={<Home />}
          />

          <Route
            path="/products"
            element={<Products onAddToBag={addToBag} />}
          />

          <Route
            path="/cart"
            element={
              <Cart
                items={cartItems}
                changeQuantity={changeQuantity}
                removeFromBag={removeFromBag}
              />
            }
          />

          <Route
            path="/login"
            element={<Auth key="login" mode="login" />}
          />

          <Route
            path="/register"
            element={<Auth key="register" mode="register" />}
          />

        </Routes>

      </main>

      {!isAuthPage && <Footer />}
    </>
  );
}

export default App;
