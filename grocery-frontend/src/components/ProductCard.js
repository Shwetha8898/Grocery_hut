import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "../cartSlice";
import "./ProductCard.css";

export default function ProductCard({ product }) {
  const [quantity, setQuantity] = useState(1);
  const [error, setError] = useState("");
  const dispatch = useDispatch();

  const handleAdd = () => {
    if (product.stock === 0) {
      setError("This product is out of stock.");
      return;
    }

    if (quantity > product.stock) {
      setError(`Only ₹{product.stock} items available.`);
      return;
    }

    setError("");

    // Add item to cart (NO stock reduction here)
    dispatch(
      addToCart({
        id: product.id,
        name: product.name,
        price: product.price,
        quantity: quantity,
      })
    );

    setQuantity(1);
  };

  return (
    <div className="product-card">
      
      {/* Product Image */}
      {product.image && (
        <img
          src={`http://127.0.0.1:8000${product.image}`}
          alt={product.name}
          className="product-image"
        />
      )}

      <h3>{product.name}</h3>
      <p>Price: ₹{product.price}</p>
      <p>Stock: {product.stock}</p>

      {/* Quantity Selector */}
      <div style={{ margin: "10px 0" }}>
        <label>
          Qty:&nbsp;
          <input
            type="number"
            min="1"
            max={product.stock}
            value={quantity}
            onChange={(e) => {
              const val = parseInt(e.target.value) || 1;
              setQuantity(val);
              if (val > product.stock) {
                setError(`Only ${product.stock} items available.`);
              } else {
                setError("");
              }
            }}
            style={{ width: "60px", padding: "5px" }}
            disabled={product.stock === 0}
          />
        </label>
      </div>

      {/* Error Message */}
      {error && (
        <p style={{ color: "red", fontSize: "14px" }}>{error}</p>
      )}

      {/* Add to Cart Button */}
      <button
        onClick={handleAdd}
        disabled={product.stock === 0}
        style={{
          backgroundColor: product.stock === 0 ? "#ccc" : "#28a745",
          color: "white",
          border: "none",
          padding: "8px 12px",
          borderRadius: "5px",
          cursor: product.stock === 0 ? "not-allowed" : "pointer",
        }}
      >
        {product.stock === 0 ? "Out of Stock" : "Add to Cart"}
      </button>
    </div>
  );
}



// import React, { useState } from "react";
// import { useDispatch } from "react-redux";
// import { addToCart } from "../cartSlice";
// import { updateStock } from "../productSlice";
//  // import your cart slice
// import "./ProductCard.css";


// export default function ProductCard({ product }) {
//   const [quantity, setQuantity] = useState(1);
//   const [error, setError] = useState("");
//   const dispatch = useDispatch();

//   const handleAdd = () => {
//     if (product.stock === 0) {
//       setError("This product is out of stock.");
//       return;
//     }

//     if (quantity > product.stock) {
//       setError(`Only ₹{product.stock} in stock.`);
//       return;
//     }

//     setError("");
//     dispatch(
//   addToCart({
//     id: product.id,
//     name: product.name,
//     price: product.price,
//     quantity,
//   })
// );

// dispatch(
//   updateStock({
//     id: product.id,
//     qty: -quantity,
//   })
// );

//     setQuantity(1);
//   };

//   return (
//     <div className="product-card">
//       <h3>{product.name}</h3>
//       <p>Price: ₹{product.price}</p>
//       <p>Stock: {product.stock}</p>

//       <div style={{ margin: "10px 0" }}>
//         <label>
//           Qty:{" "}
//           <input
//             type="number"
//             min="1"
//             max={product.stock}
//             value={quantity}
//             onChange={(e) => {
//               const val = parseInt(e.target.value) || 1;
//               setQuantity(val);
//               if (val > product.stock) setError(`Only ${product.stock} available.`);
//               else setError("");
//             }}
//             style={{ width: "60px", padding: "5px" }}
//             disabled={product.stock === 0}
//           />
//         </label>
//       </div>

//       {error && <p style={{ color: "red", fontSize: "14px" }}>{error}</p>}

//       <button
//         onClick={handleAdd}
//         disabled={product.stock === 0}
//         style={{
//           backgroundColor: product.stock === 0 ? "#ccc" : "#28a745",
//           color: "white",
//           border: "none",
//           padding: "8px 12px",
//           borderRadius: "5px",
//           cursor: product.stock === 0 ? "not-allowed" : "pointer",
//         }}
//       >
//         {product.stock === 0 ? "Out of Stock" : "Add to Cart"}
//       </button>
//     </div>
//   );
// }
