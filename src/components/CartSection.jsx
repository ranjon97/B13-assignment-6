function CartSection({ cartItems, onRemove, onCheckout }) {
  const total = cartItems.reduce((sum, item) => sum + item.price, 0);

  function isImageIcon(icon) {
    return icon && (
      icon.startsWith('/') ||
      icon.startsWith('http') ||
      icon.match(/\.(png|jpg|jpeg|svg|webp)$/i)
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="cart-wrapper">
        <div className="cart-card">
          <h2 className="cart-heading">Your Cart</h2>
          <div className="empty-cart">
            <div className="empty-cart-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="9" cy="21" r="1"/>
                <circle cx="20" cy="21" r="1"/>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
              </svg>
            </div>
            <p>Your cart is empty</p>
            <small>Browse our products and add items to your cart</small>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-wrapper">
      <div className="cart-card">
        <h2 className="cart-heading">Your Cart</h2>

        <div className="cart-items-list">
          {cartItems.map((item) => (
            <div key={item.id} className="cart-row">
              <div className="cart-row-left">
                <div className="cart-row-icon">
                  {isImageIcon(item.icon) ? (
                    <img src={item.icon} alt={item.name} className="cart-icon-img" />
                  ) : (
                    item.icon
                  )}
                </div>
                <div className="cart-row-info">
                  <div className="cart-row-name">{item.name}</div>
                  <div className="cart-row-price">${item.price}</div>
                </div>
              </div>
              <button className="cart-row-remove" onClick={() => onRemove(item.id)}>
                Remove
              </button>
            </div>
          ))}
        </div>

        <div className="cart-total-row">
          <span className="cart-total-text">Total:</span>
          <span className="cart-total-value">${total}</span>
        </div>

        <button className="cart-checkout-btn" onClick={onCheckout}>
          Proceed To Checkout
        </button>
      </div>
    </div>
  );
}

export default CartSection;
