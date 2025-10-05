import logo from './logo.svg';
import './App.css';
import DataFetch from './common/components/DataFetch';
import { Routes, Route } from "react-router-dom"
import Categories from './pages/categories/Categories.jsx';
import Products from './pages/products/Products.js';

function App() {
  return (
    <>
      <DataFetch />
      <Routes>
        <Route path="/cat" element={<Categories />} />
        <Route path="/pro" element={<Products />} />
      </Routes>
    </>
  );
}

export default App;
