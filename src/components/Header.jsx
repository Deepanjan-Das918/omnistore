export default function Header({ cartCount }) {
  return (
    <header className="header">
      <div className="logo-group">
        <svg
          className="logo-icon"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
          <line x1="3" y1="6" x2="21" y2="6" />
          <path d="M16 10a4 4 0 0 1-8 0" />
        </svg>
        <span className="logo">OmniStore</span>
      </div>
      <div className="cart">
        🛒 <span className="cart-count">{cartCount}</span>
      </div>
    </header>
  );
}