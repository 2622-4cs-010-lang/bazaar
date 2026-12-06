
import { useState } from "react";

// Cake sizes
const sizes = [
  { id: 1, label: "1 pound", price: 1800 },
  { id: 2, label: "2 pounds", price: 3400 }
];

// Cake flavours
const flavours = ["Chocolate", "Vanilla", "Red velvet"];

function CakeBuilder() {

  // Four states
  const [sizeId, setSizeId] = useState(1);
  const [flavour, setFlavour] = useState("Chocolate");
  const [withMessage, setWithMessage] = useState(false);
  const [withCandles, setWithCandles] = useState(false);

  // Find the selected size and its price
  let total = 0;
  let selectedSize = "";

  for (const size of sizes) {
    if (size.id === sizeId) {
      total = size.price;
      selectedSize = size.label;
    }
  }

  // Add extra charges
  if (withMessage) {
    total = total + 150;
  }

  if (withCandles) {
    total = total + 100;
  }

  return (
    <div className="cake-builder">

      <h2>Build Your Cake</h2>

      {/* Choose size */}
      <h3>Choose Size</h3>

      {sizes.map((size) => (
        <button
          key={size.id}
          className={sizeId === size.id ? "chip on" : "chip"}
          onClick={() => setSizeId(size.id)}
        >
          {size.label} - Rs. {size.price}
        </button>
      ))}

      {/* Choose flavour */}
      <h3>Choose Flavour</h3>

      {flavours.map((item) => (
        <button
          key={item}
          className={flavour === item ? "chip on" : "chip"}
          onClick={() => setFlavour(item)}
        >
          {item}
        </button>
      ))}

      {/* Message option */}
      <h3>Extras</h3>

      <button onClick={() => setWithMessage(!withMessage)}>
        {withMessage ? "✓" : ""} Message on cake (+ Rs. 150)
      </button>

      <br />

      {/* Candles option */}
      <button onClick={() => setWithCandles(!withCandles)}>
        {withCandles ? "✓" : ""} Candles (+ Rs. 100)
      </button>

      {/* Order summary */}
      <h3>Order Summary</h3>

      <p>{flavour} cake, {selectedSize}.</p>

      <h2>Total: Rs. {total}</h2>

    </div>
  );
}

export default CakeBuilder;
