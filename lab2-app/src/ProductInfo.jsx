import React from "react";

function ProductInfo({ products, onDelete }) {
  return (
    <div>
      {products.map((product) => (
        <div key={product.id} style={{ margin: "10px 0" }}>
          <span>
            {product.name} - {product.price} EGP
          </span>
          <button
            style={{ marginLeft: "10px" }}
            onClick={() => onDelete(product.id)}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default ProductInfo;
