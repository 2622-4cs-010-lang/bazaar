
import { useState } from "react";

function ProductCard({
  id,
  name,
  price,
  inStock,
  left,
  description,
  isInCart,
  onToggleCart
}) {
  // Quantity state
  const [qty, setQty] = useState(1);

  // Sold out state
  const [soldOut, setSoldOut] = useState(!inStock);

  // Details state
  const [showDetails, setShowDetails] = useState(false);

  // Like state
  const [liked, setLiked] = useState(false);

  return (
    <div className="product-card">
      <h3>
        {name}{" "}
        <button onClick={() => setLiked(!liked)}>
          {liked ? "♥" : "♡"}
        </button>
      </h3>

      <p>Rs. {price}</p>

      {soldOut && <span className="badge">Sold out</span>}

      {!soldOut && (
        <>
          <div>
            <button
              onClick={() => setQty(qty - 1)}
              disabled={qty === 1}
            >
              -
            </button>

            <span> {qty} </span>

            <button onClick={() => setQty(qty + 1)}>
              +
            </button>
          </div>

          <p>Line total: Rs. {price * qty}</p>

          <button
            onClick={() => onToggleCart(id)}
          >
            {isInCart ? "Remove from Cart" : "Add to Cart"}
          </button>
        </>
      )}

      {soldOut && (
        <button disabled>Unavailable</button>
      )}

      <button onClick={() => setSoldOut(!soldOut)}>
        {soldOut ? "Back in stock" : "Mark as sold out"}
      </button>

      <button onClick={() => setShowDetails(!showDetails)}>
        {showDetails ? "Hide details" : "Show details"}
      </button>

      {showDetails && <p>{description}</p>}

      {!soldOut && left < 5 && (
        <p>Only {left} left!</p>
      )}
    </div>
  );
}

export default ProductCard;
