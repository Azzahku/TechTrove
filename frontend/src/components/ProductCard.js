import React from 'react';

export default function ProductCard({ product, onAdd }) {
  return (
    <div className="card">
      <img src={product.image} alt={product.title} />
      <h4>{product.title}</h4>
      <p>{product.description}</p>
      <div className="meta">
        <div>USD {product.price}</div>
        <div style={{display:'flex',gap:8}}>
          <button className="btn ghost" onClick={() => alert(product.title + '\n\n' + product.description)}>Lihat</button>
          <button className="btn primary" onClick={() => onAdd(product)}>Beli</button>
        </div>
      </div>
    </div>
  );
}
