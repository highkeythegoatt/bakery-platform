import app from "../../index.js";
import productController from "../controllers/productController.js";
import { Router } from "express";

const router = Router();

router.get("/allproducts", productController.getAllProducts)
router.post("/addproduct", productController.addProduct)

export default router;