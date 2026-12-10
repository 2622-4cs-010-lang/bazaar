
import { useState } from "react";

import ShopHeader from "./components/layout/ShopHeader";
import ProductSection from "./components/products/ProductSection";
import ReviewSection from "./components/reviews/ReviewSection";
import OrderInfo from "./components/orders/OrderInfo";
import CartSummary from "./components/orders/CartSummary";
import Footer from "./components/layout/Footer";

import CakeBuilder from "./practice/CakeBuilder";
import CartBadge from "./practice/CartBadge";
import EffectLab from "./practice/EffectLab";
import TabTitle from "./practice/TabTitle";

import { products } from "./data/products.js";

function App() {
  const [cartIds, setCartIds] = useState([]);

  // Add or remove products
  function toggleCart(productId) {
    setCartIds((prevCart) =>
      prevCart.includes(productId)
        ? prevCart.filter((id) => id !== productId)
        : [...prevCart, productId]
    );
  }

  // Clear cart
  function clearCart() {
    setCartIds([]);
  }

  return (
    <div className="page">
      <ShopHeader cartCount={cartIds.length} />

      <ProductSection
        cartIds={cartIds}
        onToggleCart={toggleCart}
      />

      <CartSummary
        cartIds={cartIds}
        products={products}
        onToggleCart={toggleCart}
        onClearCart={clearCart}
      />

      <CakeBuilder />

      <CartBadge />

      <EffectLab />

      <TabTitle />

      <ReviewSection />

      <OrderInfo />

      <Footer />
    </div>
  );
}

export default App;
