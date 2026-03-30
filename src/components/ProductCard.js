import React, { useState } from "react";
import ProductModal from "./ProductModal";

function ProductCard({ product, onDelete, isAdmin }) {
  const [show, setShow] = useState(false);

  return (
    <div className="card">
      <img src={product.image} alt={product.title} />
      <h3>{product.title}</h3>
      <p className="price">${product.price}</p>

      <div className="card-actions">
        <button className="btn-view" onClick={() => setShow(true)}>View</button>
        {isAdmin && <button className="btn-delete" onClick={() => onDelete(product.id)}>Delete</button>}
      </div>

      {show && (
        <ProductModal
          product={product}
          onClose={() => setShow(false)}
          onDelete={onDelete}
          isAdmin={isAdmin}
        />
      )}
    </div>
  );
}

export default ProductCard;