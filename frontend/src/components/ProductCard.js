import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
} from "@mui/material";

export default function ProductCard({ product, onAddToCart }) {
  const [showFull, setShowFull] = useState(false);

  const shortDescription =
    showFull || product.description.length <= 25
      ? product.description
      : product.description.slice(0, 25) + "...";

  return (
    <Card sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
      <CardMedia
        component="img"
        height="160"
        image={product.image}
        alt={product.name}
      />
      <CardContent sx={{ flexGrow: 1 }}>
        <Typography variant="h6">{product.name}</Typography>
        <Typography variant="body2">{shortDescription}</Typography>
        {product.description.length > 25 && (
          <Button size="small" onClick={() => setShowFull(!showFull)}>
            {showFull ? "Show Less" : "Read More"}
          </Button>
        )}
        <Typography variant="subtitle1">₹{product.price.toFixed(2)}</Typography>
        <Button
          variant="contained"
          color="primary"
          sx={{ mt: 2 }}
          onClick={() => onAddToCart(product)}
        >
          Add to Cart
        </Button>
      </CardContent>
    </Card>
  );
}
