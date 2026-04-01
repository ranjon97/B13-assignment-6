import { useState } from 'react';

function ProductCard({ product, onAddToCart }) {
  const [added, setAdded] = useState(false);

  function handleBuyNow() {
    onAddToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  function formatPeriod(period) {
    if (period === 'monthly') return '/Mo';
    if (period === 'yearly') return '/Yr';
    return '/One-Time';
  }

  return (
    <div className="product-card">
      <div className="card-top">
        <span className="card-icon">{product.icon}</span>
        <span className={`card-tag ${product.tagType}`}>{product.tag}</span>
      </div>

      <h3 className="card-name">{product.name}</h3>
      <p className="card-desc">{product.description}</p>

      <div className="card-price-row">
        <span className="card-price">${product.price}</span>
        <span className="card-period">{formatPeriod(product.period)}</span>
      </div>

      <ul className="card-features">
        {product.features.map((f, i) => (
          <li key={i}>
            <span className="check-icon">&#10003;</span>
            {f}
          </li>
        ))}
      </ul>

      <button className={`buy-btn ${added ? 'added' : ''}`} onClick={handleBuyNow}>
        {added ? 'Added to Cart' : 'Buy Now'}
      </button>
    </div>
  );
}

export default ProductCard;
