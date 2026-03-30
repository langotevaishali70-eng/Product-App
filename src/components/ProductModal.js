import React from "react";
import ReactDOM from "react-dom";

function ProductModal({ product, onClose, onDelete, isAdmin }) {
  const handleDelete = () => {
    onDelete(product.id);
    onClose();
  };

  return ReactDOM.createPortal(
    <div className="modal" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <img src={product.image} alt={product.title} />

        <h2>{product.title}</h2>
        <p>Price: ${product.price}</p>

        <p>{product.description || "No description available"}</p>

        <div className="modal-actions">
          <button onClick={onClose}>Close</button>
          {isAdmin && (
            <button className="btn-delete" onClick={handleDelete}>
              Delete
            </button>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}

export default ProductModal;