import app from "../../index.js";
import getAllProducts from "../controllers/productController.js";
import { Router } from "express";

const router=Router();
router.get("/allproducts",getAllProducts)


export default router;