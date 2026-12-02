'use client';

import { useEffect, useState } from 'react';

// Search bar: a "controlled" input. The parent owns the text.
function SearchBar({ searchText, onSearchTextChange }) {
  return (
    <input
      type="text"
      className="search"
      placeholder="Search products by title..."
      value={searchText}
      onChange={(e) => onSearchTextChange(e.target.value)}
    />
  );
}

// One row of the table.
function ProductRow({ product }) {
  return (
    <tr>
      <td>{product.title}</td>
      <td>
        {/* plain <img> so we don't have to configure next/image for an outside domain */}
        <img src={product.image} alt={product.title} width={60} />
      </td>
      <td>${product.price.toFixed(2)}</td>
    </tr>
  );
}

// The table only shows products whose title contains the search text.
function ProductTable({ products, searchText }) {
  const query = searchText.toLowerCase();
  const filtered = products.filter((p) =>
    p.title.toLowerCase().includes(query)
  );

  return (
    <table className="products">
      <thead>
        <tr>
          <th>Title</th>
          <th>Image</th>
          <th>Price</th>
        </tr>
      </thead>
      <tbody>
        {filtered.map((product) => (
          <ProductRow key={product.id} product={product} />
        ))}
      </tbody>
    </table>
  );
}

// Top-level component: fetches the data and holds the shared state.
export default function Store() {
  const [products, setProducts] = useState([]);
  const [searchText, setSearchText] = useState('');
  const [error, setError] = useState(null);

  // Runs once after the first render ([] = no dependencies)
  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch(() => setError('Could not load products.'));
  }, []);

  return (
    <div>
      <SearchBar searchText={searchText} onSearchTextChange={setSearchText} />
      {error && <p>{error}</p>}
      {!error && products.length === 0 && <p>Loading products...</p>}
      <ProductTable products={products} searchText={searchText} />
    </div>
  );
}
