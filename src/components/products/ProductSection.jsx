
import { useState } from "react";
import ProductCard from "./ProductCard";
import { products } from "../../data/products.js";

function ProductSection({ cartIds, onToggleCart }) {

  // Search state
  const [search, setSearch] = useState("");

  // Filter products
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="product-section">
      <h1>Our Menu</h1>

      {/* Search input */}
      <input
        type="text"
        placeholder="Search items..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Showing products count */}
      <p>
        Showing {filteredProducts.length} of {products.length}
      </p>

      <div className="product-row">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              id={product.id}
              name={product.name}
              price={product.price}
              inStock={product.inStock}
              left={product.left}
              description={product.description}
              isInCart={cartIds.includes(product.id)}
              onToggleCart={onToggleCart}
            />
          ))
        ) : (
          <p>No products match</p>
        )}
      </div>
    </section>
  );
}

export default ProductSection;
