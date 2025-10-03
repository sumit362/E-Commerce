import React, { useState, useEffect } from "react";
import { Grid, Container } from "@mui/material";
import ProductCard from "../components/ProductCard";

export default function ProductList({ cart, updateCart }) {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3001/api/products")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => {
        console.error("Failed to fetch products from backend.", err);
        setProducts([]);
        console.error("Failed to fetch products:", err);
      });
  }, []);

  const addToCart = (product) => {
    const existing = cart.find((item) => item.id === product.id);
    if (existing) {
      const updatedCart = cart.map((item) =>
        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      );
      updateCart(updatedCart);
    } else {
      updateCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  return (
    <Container
      maxWidth="xl"
      sx={{
        py: 4,
        display: "flex",
        justifyContent: "center",
      }}
    >
      <Grid
        container
        spacing={3}
        alignItems="stretch"
        justifyContent="center"
        sx={{ maxWidth: "xl" }}
      >
        {products.map((product) => (
          <Grid
            item
            xs={12} // mobile (width < 600px)
            sm={6} //  tablet (600px - 1200px)
            lg={3} //  desktop (> 1200px)
            key={product.id}
            sx={{
              display: "flex",
              justifyContent: "center",
            }}
          >
            <ProductCard product={product} onAddToCart={addToCart} />
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}
