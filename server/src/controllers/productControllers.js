
import fs from "fs"; //terminal command
import Products from "../models/Products.js";
import cloudinary from "../config/cloudinary.js";
import AppError from "../utils/AppError.js";

async function getAllProducts(req, res, next) {

  try {
    const products = await Products.find();

    res.status(200).json({
      products,
      success: true
    });

  } catch (err) {
    next(err)
  }

}


async function addProduct(req, res, next) {
  let uploadedPublicId = null;

  try {
    if (!req.file) {
      throw new AppError("Product image is required", 400);
    }

    const newProduct = new Products({
      ...req.body,
      image: "temp",
      imagePId: "temp",
    });
    await newProduct.validate();

    const result = await cloudinary.uploader.upload(req.file.path, {
      asset_folder: "bakery-products",
    });

    newProduct.image = result.secure_url;
    newProduct.imagePId = result.public_id;
    uploadedPublicId = result.public_id;

    const savedProduct = await newProduct.save();

    res.status(201).json({
      success: true,
      message: "Product added successfully",
      product: savedProduct,
    });

  } catch (err) {
    if (uploadedPublicId) {
      try {
        await cloudinary.uploader.destroy(uploadedPublicId);
      } catch (cleanupErr) {
        console.error("Cloudinary cleanup failed:", cleanupErr);
      }
    }
    next(err);

  } finally {
    if (req.file && fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
    }
  }
}



async function getProductById(req, res, next) {

  try {
    const data = await Products.findById(req.params.id)
    res.status(200).json({
      success: true,
      data
    })
  }
  catch (err) {
    next(err)
  }

}

async function updateProduct(req, res, next) {
  let uploadedPublicId = null;

  try {
    const product = await Products.findById(req.params.id);

    if (!product) {
      throw new AppError("Product not found", 404);
    }

    const oldImagePId = product.imagePId;
    const { image, imagePId, ...updates } = req.body;

    Object.assign(product, updates);

    await product.validate();

    if (req.file) {
      const result = await cloudinary.uploader.upload(req.file.path, {
        asset_folder: "bakery-products",
      });

      product.image = result.secure_url;
      product.imagePId = result.public_id;
      uploadedPublicId = result.public_id;
    }

    const updatedProduct = await product.save();

    if (uploadedPublicId && oldImagePId) {
      try {
        await cloudinary.uploader.destroy(oldImagePId);
      } catch (cleanupErr) {
        console.error("Old Cloudinary image cleanup failed:", cleanupErr);
      }
    }

    res.status(200).json({
      success: true,
      message: "Product updated successfully",
      product: updatedProduct,
    });
  }

  catch (err) {
    if (uploadedPublicId) {
      try {
        await cloudinary.uploader.destroy(uploadedPublicId);
      } catch (cleanupErr) {
        console.error("Cloudinary rollback failed:", cleanupErr);
      }
    }
    next(err);
  }

  finally {
    if (req.file && fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
    }
  }
}

async function deleteProduct(req, res, next) {
  try {
    const product = await Products.findByIdAndDelete(req.params.id);

    if (!product) {
      throw new AppError("Product not found", 404);
    }

    if (product.imagePId) {
      try {
        await cloudinary.uploader.destroy(product.imagePId);
      } catch (cleanupErr) {
        console.error("Cloudinary cleanup failed:", cleanupErr);
      }
    }

    res.status(200).json({
      success: true,
      message: "Product deleted successfully",
    });
  } catch (err) {
    next(err);
  }
}

export default { getAllProducts, addProduct, getProductById, updateProduct, deleteProduct };