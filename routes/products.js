import express from "express";
import {
    listProducts,
    createProductPage,
    createProduct,
    editProductPage,
    updateProduct,
    deleteProduct
} from "../controllers/productController.js";

const router = express.Router();

router.get("/", listProducts);
router.get("/create", createProductPage);
router.post("/create", createProduct);
router.get("/edit/:id", editProductPage);
router.post("/edit/:id", updateProduct);
router.get("/delete/:id", deleteProduct);

export default router;