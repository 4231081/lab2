import React, { useState } from "react";
import ProductInfo from "./ProductInfo";

function Products() {
  const [products, setProducts] = useState([
    { id: 1, name: "Laptop", price: 15000 },
    { id: 2, name: "Phone", price: 8000 },
    { id: 3, name: "Headphones", price: 1200 },
    { id: 4, name: "Screwdriver", price: 100 },
    { id: 5, name: "Heater", price: 2000 },
    { id: 6, name: "Washing machine", price:20000 },
    { id: 4, name: "Electric kettle", price: 1200 },
  ]);

  const deleteProduct = (id) => {
    setProducts(products.filter((product) => product.id !== id));
  };

  return (
    <div>
      <h2>Products List</h2>
      <ProductInfo products={products} onDelete={deleteProduct} />
    </div>
  );
}

export default Products;
