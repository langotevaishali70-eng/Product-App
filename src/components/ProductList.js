  import React from "react";
  import ProductCard from "./ProductCard";

  function ProductList({ products, onDelete, isAdmin }) {
    return (
      <div className="grid">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onDelete={onDelete}
            isAdmin={isAdmin}
          />
        ))}
      </div>
    );
  }

  export default ProductList;