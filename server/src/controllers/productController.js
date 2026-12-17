

import Products from "../models/Products.js";



async function getAllProducts(req, res) {

  try {
    const products = await Products.find();

    res.status(200).json(products);

  } catch (err) {
    res.status(500).json({
      message: "Failed to fetch cakes",
      error: err.message
    });
  }

}


async function addProduct (req, res) {
  try {
    const product = await Products.create(req.body);

    res.status(201).json({
      message: "Product added successfully",
      product
    });

  } catch (err) {
    res.status(500).json({
      message: "Failed to add product",
      error: err.message
    });
  }
};

export default { getAllProducts, addProduct };