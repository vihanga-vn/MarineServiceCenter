import React, { useEffect, useMemo } from "react";
import remove_icon from "../../Components/Assets/cart_cross_icon.png";
import buy from "../../Components/Assets/buy_icon.png";
import "./CSS/CartItems.css";
import { useCartStore } from "../../store/cart";
import { useAuthStore } from "../../store/auth";
import { useColorMode } from "@chakra-ui/react";
import { Link } from "react-router-dom";

const CartItems = () => {
  const { colorMode } = useColorMode();
  const { items, fetchCart, updateQuantity, removeItem, loading, clear } = useCartStore();
  const { user } = useAuthStore();

  useEffect(() => {
    if (user) {
      fetchCart();
    } else {
      clear();
    }
  }, [user, fetchCart, clear]);

  const handleRemove = (productId) => {
    removeItem(productId);
  };

  const handleQtyChange = (productId, delta) => {
    const item = items.find((i) => i.productId === productId);
    if (!item) return;
    const nextQty = Math.max(1, item.quantity + delta);
    updateQuantity(productId, nextQty);
  };

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + (item.price || 0) * item.quantity, 0),
    [items]
  );

  if (!user) {
    return (
      <div className="cartitems">
        <p>Please sign in to view your cart.</p>
      </div>
    );
  }

  return (
    <div
      className="cartitems"
      style={{
        color: colorMode === "light" ? "black" : "white",
      }}>
      <div className="cartitems-format-main">
        <p>Product</p>
        <p>Title</p>
        <p>Price</p>
        <p>Quantity</p>
        <p>Total</p>
        <p>Remove / Buy</p>
      </div>
      <hr />

      {items.map((item) => (
        <div key={item.productId}>
          <div className="cartitems-format cartitems-format-main">
            <img src={item.image} alt={item.name} className="carticon-product-icon" />
            <p style={{ color: colorMode === "light" ? "black" : "white" }}>
              {item.name}
            </p>
            <p style={{ color: colorMode === "light" ? "black" : "white" }}>Rs. {item.price}</p>
            <div style={{ color: colorMode === "light" ? "black" : "white" }}>
              <button onClick={() => handleQtyChange(item.productId, -1)} disabled={loading}>-</button>
              <span className="cartitems-quantity">{item.quantity}</span>
              <button onClick={() => handleQtyChange(item.productId, 1)} disabled={loading}>+</button>
            </div>
            <p style={{ color: colorMode === "light" ? "black" : "white" }}>Rs. {(item.price || 0) * item.quantity}</p>
            <div className="icon-group">
            <img
              src={remove_icon}
              alt="Remove"
              className="cartitems-remove-icon"
              onClick={() => handleRemove(item.productId)}
            />
            <Link to={`/product/${item.productId}`}>
              <img
                src={buy}
                alt="Buy"
                className="cartitems-buy"
                style={{ cursor: "pointer" }}
              />
            </Link>

          </div>
          </div>
          <hr />
        </div>
      ))}

      <div className="cartitems-down">
        <div className="cartitems-total">
          <h1>Cart Totals</h1>
          <div className="cartitems-total-item">
            <p>Subtotal</p>
            <p>Rs. {subtotal}</p>
          </div>
          <hr/>
        </div>
      </div>
    </div>
  );
};

export default CartItems;
