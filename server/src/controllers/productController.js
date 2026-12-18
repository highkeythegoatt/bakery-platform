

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


async function addProduct(req, res) {
  try {

    const imagePath = req.file ? `/uploads/${req.file.filename}` : "";

    const newProduct = await Products.create({
      ...req.body,
      image: imagePath

    });

    res.status(201).json({
      message: "Product added successfully",
    });

  } catch (err) {
    res.status(500).json({
      message: "Failed to add product",
      error: err.message
    });
  }
};

export default { getAllProducts, addProduct };