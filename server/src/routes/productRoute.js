
import productControllers from "../controllers/productControllers.js";
import authControllers from "../controllers/authControllers.js";
import { Router } from "express";
import upload from "../middlewares/multer.js";
import authorizeRoles from "../middlewares/authorizeRoles.js";
import verifyJWT from "../middlewares/verifyJWT.js";
const router = Router();

router.post("/login", authControllers.login)
router.post("/register", authControllers.register)
router.post("/rot-token", authControllers.rotateToken)
router.get("/logout", authControllers.logout)


router.get("/products", productControllers.getAllProducts)
router.post("/addproduct", verifyJWT, authorizeRoles("admin"), upload.single("image"), productControllers.addProduct)
router.get("/products/:id", productControllers.getProductById)
router.patch("/products/:id", verifyJWT, authorizeRoles("admin"), upload.single("image"), productControllers.updateProduct)
router.delete("/products/:id", verifyJWT, authorizeRoles("admin"), productControllers.deleteProduct)


export default router;