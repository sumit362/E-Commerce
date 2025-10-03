const products = require("../models/productModel");

exports.getProducts = (req, res) => {
  setTimeout(() => {
    res.status(200).json(products);
  }, 500);
};
