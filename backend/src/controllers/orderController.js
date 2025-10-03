exports.placeOrder = (req, res) => {
  const { firstName, lastName, address, cart, total } = req.body;
  if (!firstName || !lastName || !address) {
    return res.status(400).json({
      success: false,
      message:
        "Validation Failed: First Name, Last Name, and Address are required.",
    });
  }

  if (!cart || cart.length === 0) {
    return res.status(400).json({
      success: false,
      message: "Cart is empty. Cannot place an empty order.",
    });
  }

  setTimeout(() => {
    res.status(200).json({
      success: true,
      message: "Order placed successfully!",
      orderId: `ORD-${Date.now()}`,
    });
  }, 1000);
};
