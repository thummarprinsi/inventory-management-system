
import express from "express";
import { createProduct, getProducts, deleteProduct, updateProduct } from "../controller/ProductController.js";
const router = express.Router();

router.post("/create", createProduct);
router.get("/", getProducts);
router.put("/update/:id", updateProduct);
router.delete("/delete/:id", deleteProduct);

export default router;