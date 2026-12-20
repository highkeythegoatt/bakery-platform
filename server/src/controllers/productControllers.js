
import fs from "fs"; //terminal command
import Products from "../models/Products.js";
import cloudinary from "../config/cloudinary.js";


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

  let uploadedPublicId = null;
  try {

    const newProduct = await Products.create({
      ...req.body,
      image: req.file ? "temp" : "",
      imagePId: req.file ? "temp" : "",

    });
    await newProduct.validate();


    if (req.file) {
      const result = await cloudinary.uploader.upload(req.file.path, {
        asset_folder: "bakery-products"
      })

      newProduct.image = result.secure_url;
      newProduct.imagePId = result.public_id
      uploadedPublicId = result.public_id

    }


    const savedProduct = await newProduct.save();
    res.status(201).json({
      message: "Product added successfully",
    });

  } catch (err) {

    if (uploadedPublicId) {
      await cloudinary.uploader.destroy(uploadedPublicId)
    }

    res.status(400).json({
      message: "Failed to add product",
      error: err.message
    });
  } finally {

    if (req.file && fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path)
    }
  }
};



async function getProductById(req, res) {

  try {
    const data = await Products.findById(req.params.id)
    res.status(200).json(data);
  } catch (err) {
    if (req.params.id == null) {
      res.status(404).json({
        message: "Failed to fetch cakes",
        error: err.message
      });
    }
  }

}
export default { getAllProducts, addProduct, getProductById };