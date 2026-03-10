// import React, { useState } from "react";
// import { useSelector, useDispatch } from "react-redux";
// import axios from "axios";
// import { clearCart } from "../cartSlice";
// import { setProducts } from "../productSlice";

// export default function Checkout({ onBack }) {
//   const cartItems = useSelector((state) => state.cart.items);
//   const dispatch = useDispatch();
//   const [error, setError] = useState(null);
//   const [success, setSuccess] = useState(false);
//   const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

//   const handleCheckout = async () => {
//     if (!cartItems.length) return;

//     try {
//       // Call backend checkout endpoint
//       const res = await axios.post("/api/checkout/", {}, { withCredentials: true });

//       // Fetch updated products to refresh stock in Redux
//       const productsRes = await axios.get("/api/products/", { withCredentials: true });
//       dispatch(setProducts(productsRes.data));

//       // Clear the cart
//       dispatch(clearCart());

//       setSuccess(true); // show success message
//     } catch (err) {
//       console.error("Checkout failed:", err.response?.data || err.message);
//       setError(err.response?.data?.error || "Checkout failed");
//     }
//   };

//   if (success) {
//     return (
//       <div style={{ textAlign: "center", marginTop: "50px" }}>
//         <h2>✅ Order Placed!</h2>
//         <p>Total amount: ${total.toFixed(2)}</p>
//         <button
//           onClick={onBack}
//           style={{
//             padding: "10px 15px",
//             marginTop: "20px",
//             backgroundColor: "#555",
//             color: "white",
//             border: "none",
//             borderRadius: "5px",
//             cursor: "pointer",
//           }}
//         >
//           Back to Shopping
//         </button>
//       </div>
//     );
//   }

//   return (
//     <div style={{ textAlign: "center", marginTop: "50px" }}>
//       {error && <div style={{ color: "red", marginBottom: "20px" }}>{error}</div>}
//       <h2>Confirm Your Order</h2>
//       <p>Total amount: ${total.toFixed(2)}</p>
//       <button
//         onClick={handleCheckout}
//         style={{
//           padding: "10px 15px",
//           marginTop: "20px",
//           backgroundColor: "#27ae60",
//           color: "white",
//           border: "none",
//           borderRadius: "5px",
//           cursor: "pointer",
//         }}
//       >
//         Confirm Checkout
//       </button>
//       <button
//         onClick={onBack}
//         style={{
//           padding: "10px 15px",
//           marginTop: "20px",
//           marginLeft: "10px",
//           backgroundColor: "#555",
//           color: "white",
//           border: "none",
//           borderRadius: "5px",
//           cursor: "pointer",
//         }}
//       >
//         Back to Shopping
//       </button>
//     </div>
//   );
// }
