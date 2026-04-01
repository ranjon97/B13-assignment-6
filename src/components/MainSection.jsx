import { useState } from 'react';
import { toast } from 'react-toastify';
import ProductCard from './ProductCard';
import CartSection from './CartSection';
import productsData from '../data/products.json';

function MainSection({ cartItems, setCartItems }) {
  const [activeTab, setActiveTab] = useState('products');

  function handleAddToCart(product) {
    const alreadyAdded = cartItems.find((item) => item.id === product.id);
    if (alreadyAdded) {
      toast.info(`${product.name} is already in your cart`);
      return;
    }
    setCartItems([...cartItems, product]);
    toast.success(`${product.name} added to cart`);
  }

  function handleRemove(productId) {
    const removed = cartItems.find((item) => item.id === productId);
    setCartItems(cartItems.filter((item) => item.id !== productId));
    if (removed) toast.error(`${removed.name} removed from cart`);
  }

  function handleCheckout() {
    if (cartItems.length === 0) return;
    setCartItems([]);
    toast.success('Checkout successful! Your cart has been cleared.');
  }

  return (
    <section className="main-section" id="products">
      <div className="container">
        <h2 className="section-title">Premium Digital Tools</h2>
        <p className="section-subtitle">
          Choose from our curated collection of premium digital products designed
          to boost your productivity and creativity.
        </p>

        <div className="toggle-buttons">
          <button
            className={`toggle-btn ${activeTab === 'products' ? 'active' : ''}`}
            onClick={() => setActiveTab('products')}
          >
            Products
          </button>
          <button
            className={`toggle-btn ${activeTab === 'cart' ? 'active' : ''}`}
            onClick={() => setActiveTab('cart')}
          >
            Cart {cartItems.length > 0 ? `(${cartItems.length})` : ''}
          </button>
        </div>

        {activeTab === 'products' && (
          <div className="product-grid">
            {productsData.map((product) => (
              <ProductCard key={product.id} product={product} onAddToCart={handleAddToCart} />
            ))}
          </div>
        )}

        {activeTab === 'cart' && (
          <CartSection cartItems={cartItems} onRemove={handleRemove} onCheckout={handleCheckout} />
        )}
      </div>
    </section>
  );
}

export default MainSection;
