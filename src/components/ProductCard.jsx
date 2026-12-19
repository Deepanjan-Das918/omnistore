const formatINR = (amount) =>
  amount.toLocaleString('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  });

export default function ProductCard({ product }) {
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div className="product-card">
      <div className="image-wrapper">
        <img src={product.image} alt={product.title} loading="lazy" />
        {product.onSale && discount > 0 && (
          <span className="sale-badge">{discount}% OFF</span>
        )}
      </div>
      <div className="card-body">
        <div className="card-meta">
          <span className="category">{product.category}</span>
          <span className="rating">★ {product.rating}</span>
        </div>
        <h3 className="title">{product.title}</h3>
        <div className="price-row">
          <p className="price">{formatINR(product.price)}</p>
          {product.onSale && product.originalPrice && (
            <s className="original-price">{formatINR(product.originalPrice)}</s>
          )}
        </div>
      </div>
    </div>
  );
}