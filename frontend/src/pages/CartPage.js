import React, { useState } from "react";
import { Box, Typography, TextField, Button } from "@mui/material";
import { Link } from "react-router-dom";
import CartItem from "../components/CartItem";

export default function CartPage({ cart, updateCart }) {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    address: "",
  });
  const [message, setMessage] = useState("");

  const increaseQuantity = (index) => {
    const updatedCart = [...cart];
    updatedCart[index].quantity += 1;
    updateCart(updatedCart);
  };

  const decreaseQuantity = (index) => {
    const updatedCart = [...cart];
    if (Number(updatedCart[index].quantity) > 1) {
      updatedCart[index].quantity = Number(updatedCart[index].quantity) - 1;
      updateCart(updatedCart);
    }
  };

  const removeProduct = (index) => {
    const updatedCart = [...cart];
    updatedCart.splice(index, 1);
    updateCart(updatedCart);
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const placeOrder = async () => {
    if (!form.firstName || !form.lastName || !form.address) {
      setMessage("All fields are required.");
      return;
    }
    if (!cart || cart.length === 0) {
      setMessage("Cart is empty. Cannot place an empty order.");
      return;
    }
    try {
      const response = await fetch("http://localhost:3001/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: form.firstName,
          lastName: form.lastName,
          address: form.address,
          cart,
          total,
        }),
      });
      const data = await response.json();
      if (data.success) {
        setMessage(data.message);
        updateCart([]);
        setForm({ firstName: "", lastName: "", address: "" });
      } else {
        setMessage(data.message || "Order failed.");
      }
    } catch (error) {
      setMessage("Error placing order. Please try again.");
    }
  };

  return (
    <Box>
      <Typography variant="h5" gutterBottom>
        Your Cart
      </Typography>
      {cart.map((item, index) => (
        <CartItem
          key={index}
          item={item}
          index={index}
          onIncrease={increaseQuantity}
          onDecrease={decreaseQuantity}
          onRemove={removeProduct}
        />
      ))}
      <Typography variant="h6">Total: ₹{total.toFixed(2)}</Typography>

      <Box mt={4}>
        <Typography variant="h6" gutterBottom>
          Shipping Details
        </Typography>
        <TextField
          label="First Name"
          fullWidth
          margin="normal"
          required
          value={form.firstName}
          onChange={(e) => setForm({ ...form, firstName: e.target.value })}
        />
        <TextField
          label="Last Name"
          fullWidth
          margin="normal"
          required
          value={form.lastName}
          onChange={(e) => setForm({ ...form, lastName: e.target.value })}
        />
        <TextField
          label="Address"
          fullWidth
          margin="normal"
          required
          value={form.address}
          onChange={(e) => setForm({ ...form, address: e.target.value })}
        />
        <Box sx={{ display: "flex", gap: 2, mt: 2 }}>
          <Button
            variant="contained"
            color="success"
            sx={{ mt: 2 }}
            onClick={placeOrder}
          >
            Place Order
          </Button>
          <Button variant="outlined" sx={{ mt: 2 }} component={Link} to="/">
            Back to Products
          </Button>
        </Box>
      </Box>
      {message && (
        <Typography variant="body1" color="primary" sx={{ mt: 2 }}>
          {message}
        </Typography>
      )}
    </Box>
  );
}
