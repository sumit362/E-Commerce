import React, { useState } from "react";
import { BrowserRouter as Router, Route, Routes, Link } from "react-router-dom";
import {
  AppBar,
  Toolbar,
  Typography,
  Container,
  IconButton,
  Badge,
  Button,
} from "@mui/material";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import ProductList from "./pages/ProductList";
import CartPage from "./pages/CartPage";

export default function App() {
  const [cart, setCart] = useState(
    JSON.parse(localStorage.getItem("cart")) || []
  );

  const updateCart = (newCart) => {
    setCart(newCart);
    localStorage.setItem("cart", JSON.stringify(newCart));
  };

  return (
    <Router>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            E-Commerce
          </Typography>
          <Button color="inherit" component={Link} to="/">
            Products
          </Button>
          <IconButton color="inherit" component={Link} to="/cart">
            <Badge
              badgeContent={cart.reduce((sum, item) => sum + item.quantity, 0)}
              color="error"
            >
              <ShoppingCartIcon />
            </Badge>
          </IconButton>
        </Toolbar>
      </AppBar>
      <Container sx={{ mt: 4 }}>
        <Routes>
          <Route
            path="/"
            element={<ProductList cart={cart} updateCart={updateCart} />}
          />
          <Route
            path="/cart"
            element={<CartPage cart={cart} updateCart={updateCart} />}
          />
        </Routes>
      </Container>
    </Router>
  );
}
