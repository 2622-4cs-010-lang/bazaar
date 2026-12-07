
function CartSummary({ cartIds, products, onToggleCart, onClearCart }) {

  const cartProducts = products.filter((product) =>
    cartIds.includes(product.id)
  );

  // Calculate total
  const total = cartProducts.reduce(
    (sum, product) => sum + product.price,
    0
  );

  return (
    <section className="cart-summary">
      <h2>Your Box</h2>

      {cartProducts.length === 0 ? (
        <p>Your box is empty. Add something yummy!</p>
      ) : (
        <>
          <div className="cart-items">
            {cartProducts.map((item) => (
              <div className="cart-row" key={item.id}>
                <span>{item.name}</span>

                <span>Rs {item.price}</span>

                <button onClick={() => onToggleCart(item.id)}>
                  Remove
                </button>
              </div>
            ))}
          </div>

          <h3>Total: Rs {total}</h3>

          <button onClick={onClearCart}>
            Clear Cart
          </button>
        </>
      )}
    </section>
  );
}

export default CartSummary;
