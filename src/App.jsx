import { Routes, Route, Link } from 'react-router-dom';
import About from './12-router/practice/About';
import Home from './12-router/practice/Home';
import NotFound from './12-router/practice/NotFound';
import ProductDetail from './12-router/practice/ProductDetail';
import Products from './12-router/practice/Products';

function App() {
  return (
    <div>
      <nav>
        <Link to="/">Home</Link> | <Link to="/about">About</Link> |
        <Link to="/products">Products</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />

        <Route path="/products" element={<Products />} />
        <Route path="/products/:id" element={<ProductDetail />} />

        {/* * matches any address that no route above matched */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}

export default App;
