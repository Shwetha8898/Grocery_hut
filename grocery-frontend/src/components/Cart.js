import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeFromCart, clearCart } from "../cartSlice";
import { updateStock } from "../productSlice";

import "./Cart.css";

export default function Cart({ onBack }) {
  const cartItems = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  // const handleDelete = (id) => {
  //   if (window.confirm("Remove this item from cart?")) {
  //     dispatch(removeFromCart(id));
  //   }
  // };
  const handleDelete = (item) => {
  if (window.confirm("Remove this item from cart?")) {
    // remove item from cart
    dispatch(removeFromCart(item.id));

    // restore stock back
    dispatch(
      updateStock({
        id: item.id,
        qty: item.quantity,
      })
    );
  }
};


  // const handleCheckout = () => {
  //   if (cartItems.length === 0) {
  //     alert("Cart is empty!");
  //     return;
  //   }
  //   const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  //   alert(`Order placed! Total: $${total.toFixed(2)}`);
  //   dispatch(clearCart());
  // };
  const handleCheckout = () => {
  if (cartItems.length === 0) {
    alert("Cart is empty!");
    return;
  }

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  alert(`Order placed! Total: $${total.toFixed(2)}`);

  // restore stock for all items
  // cartItems.forEach((item) => {
  //   dispatch(
  //     updateStock({
  //       id: item.id,
  //       qty: item.quantity,
  //     })
  //   );
  // });

  dispatch(clearCart());
};


  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="cart-container">
      {/* Back button */}
      {onBack && (
        <button
          onClick={onBack}
          style={{
             position: "absolute",
    top: "20px",
    left: "400px",
    padding: "8px 12px",
    backgroundColor: "#27ae60",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
          }}
        >
          ← Back
        </button>
      )}

      <h2>Shopping Cart</h2>

      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          {cartItems.map((item) => (
            <div key={item.id} className="cart-item">
              <div className="product-info">
                <span>{item.name}</span>
                <span>Qty: {item.quantity}</span>
                <span className="price">₹{item.price.toFixed(2)}</span>
              </div>
              <button className="delete-btn" onClick={() => handleDelete(item)}>
                🗑️ Delete
              </button>
            </div>
          ))}

          <div className="cart-total">Total: ₹{total.toFixed(2)}</div>
          <button className="checkout-btn" onClick={handleCheckout}>
            Checkout
          </button>
        </>
      )}
    </div>
  );
}
