import app from "../../index.js";
import productController from "../controllers/productController.js";
import { Router } from "express";
import upload from "../middlewares/multer.js";

const router = Router();

router.get("/products", productController.getAllProducts)
router.post("/addproduct", upload.single("image"), productController.addProduct)
router.get("/products/:id", productController.getProductById)

export default router;