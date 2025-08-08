import { useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';

import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Checkout from './pages/Checkout';
import Favorites from './pages/Favorites';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import About from './pages/About';
import Contact from './pages/Contact';

import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import Debug from './utils/Debug';
import ScrollToTop from './components/ui/ScrollToTop';
import CartModal from './components/ui/CartModal';

import './styles/App.css';

function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const location = useLocation();

  // Pages where Header/Footer should be hidden
  const hideOnPaths = ['/login', '/register'];
  const hideHeaderFooter = hideOnPaths.includes(location.pathname);

  return (
    <div className="font-poppins bg-background dark:bg-dark-background text-text-primary dark:text-dark-text-primary transition-colors duration-300">
      
      {!hideHeaderFooter && <Header onCartClick={() => setIsCartOpen(true)} />}

      <main className="min-h-screen">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:productId" element={<ProductDetail />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>

      {!hideHeaderFooter && <Footer />}

      <ScrollToTop />
      <CartModal isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
      {import.meta.env.DEV && <Debug />}
    </div>
  );
}

export default App;
