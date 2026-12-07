
import Logo from "./Logo";
import NavLinks from "./NavLinks";

function ShopHeader({ cartCount }) {
  return (
    <header className="shop-header">
      <Logo />
      <NavLinks />

      <div className="cart-count">
        Cart ({cartCount})
      </div>
    </header>
  );
}

export default ShopHeader;
