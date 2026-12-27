const formatINR = (amount) =>
  amount.toLocaleString('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  });

export default function Cart({ cart, onUpdateQty, onRemove }) {
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <aside className="cart-panel">
      <h2>Your Cart</h2>

      {cart.length === 0 ? (
        <p className="empty-cart">Your cart is empty.</p>
      ) : (
        <>
          <ul className="cart-list">
            {cart.map((item) => (
              <li key={item.id} className="cart-item">
                <div className="cart-item-info">
                  <span className="cart-item-title">{item.title}</span>
                  <span className="cart-item-price">
                    {formatINR(item.price)} × {item.qty}
                  </span>
                </div>

                <div className="cart-item-controls">
                  <button onClick={() => onUpdateQty(item.id, -1)}>-</button>
                  <span>{item.qty}</span>
                  <button onClick={() => onUpdateQty(item.id, 1)}>+</button>
                  <button
                    className="remove-btn"
                    onClick={() => onRemove(item.id)}
                  >
                    Remove
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <div className="cart-total">
            <strong>Total:</strong>
            <strong>{formatINR(totalPrice)}</strong>
          </div>
        </>
      )}
    </aside>
  );
}