import ProductCard from './ProductCard';

export default function ProductGrid({ products, cart, onAddToCart }) {
  if (products.length === 0) {
    return <p className="no-results">No products found</p>;
  }

  return (
    <section className="product-grid">
      {products.map((product) => {
        const cartItem = cart.find((item) => item.id === product.id);
        const qtyInCart = cartItem ? cartItem.qty : 0;

        return (
          <ProductCard
            key={product.id}
            product={product}
            qtyInCart={qtyInCart}
            onAddToCart={onAddToCart}
          />
        );
      })}
    </section>
  );
}