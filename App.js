// src/App.js

import React from 'react';
import useFetch from './useFetch';
import './App.css';

// A predefined array of 48 colors
const predefinedColors = [
  '#DC143C', '#CD5C5C', '#FF6347', '#F08080', '#FF1493', '#FF69B4', '#DA70D6', '#DDA0DD',
  '#FF8C00', '#FF7F50', '#D2691E', '#A0522D', '#DEB887', '#D2B48C', '#F4A460', '#CD853F',
  '#FFD700', '#F0E68C', '#FFFF00', '#FFFACD', '#FAFAD2', '#EEE8AA', '#2E8B57', '#228B22',
  '#32CD32', '#00FA9A', '#556B2F', '#9ACD32', '#00FF7F', '#7FFF00', '#1E90FF', '#4169E1',
  '#4682B4', '#5F9EA0', '#20B2AA', '#008080', '#00FFFF', '#40E0D0', '#6495ED', '#00BFFF',
  '#87CEEB', '#ADD8E6', '#9932CC', '#9370DB', '#663399', '#D8BFD8', '#696969', '#2F4F4F'
];

function App() {
  const { data: products, loading, error } = useFetch('https://api.escuelajs.co/api/v1/products');

  if (loading) {
    return <div className="status-message">Loading products...</div>;
  }

  if (error) {
    return <div className="status-message error">Error: {error.message}</div>;
  }

  return (
    <div className="app-container">
      <h1 className="main-title">Product List</h1>
      <div className="product-grid">
        {products && products.length > 0 ? (
          products.slice(0, 48).map((product, index) => {
            // Use the modulo operator (%) to cycle through the color array
            const uniqueColor = predefinedColors[index % predefinedColors.length];
            return (
              <div key={product.id} className="product-card">
                <div
                  className="color-placeholder-image"
                  style={{ backgroundColor: uniqueColor }}
                >
                  600 x 600
                </div>
                <div className="product-info">
                  <h3 className="product-title">{product.title}</h3>
                  <p className="product-price">Price: ${product.price}</p>
                  <p className="product-description">{product.description}</p>
                </div>
              </div>
            );
          })
        ) : (
          <div className="status-message no-products">No products found.</div>
        )}
      </div>
    </div>
  );
}

export default App;