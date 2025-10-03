import React from "react";
import { Box, Typography, Button, TextField, IconButton } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";

export default function CartItem({
  item,
  index,
  onIncrease,
  onDecrease,
  onRemove,
}) {
  return (
    <Box
      display="flex"
      justifyContent="space-between"
      alignItems="center"
      mb={2}
    >
      <Typography>
        {item.name} - ₹{item.price}
      </Typography>
      <Box display="flex" alignItems="center" gap={1}>
        <Button
          variant="outlined"
          size="small"
          onClick={() => onDecrease(index)}
        >
          -
        </Button>
        <TextField
          type="number"
          size="small"
          value={item.quantity}
          inputProps={{ readOnly: true }}
          sx={{ width: 70 }}
        />
        <Button
          variant="outlined"
          size="small"
          onClick={() => onIncrease(index)}
        >
          +
        </Button>
        <IconButton color="error" onClick={() => onRemove(index)}>
          <DeleteIcon />
        </IconButton>
      </Box>
    </Box>
  );
}
