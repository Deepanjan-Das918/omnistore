import './App.css';
import { products } from './data/products';
import Header from './components/Header';
import ProductGrid from './components/ProductGrid';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="app">
      <Header />
      <main className="main-content">
        <div className="hero-banner">
          <h1>Featured Tech & Gear</h1>
          <p>Curated essentials for your desk and daily setup.</p>
        </div>
        <ProductGrid products={products} />
      </main>
      <Footer />
    </div>
  );
}