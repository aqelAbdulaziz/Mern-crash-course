import express from "express";

import { getProducts, createProduct, updateProduct, deleteProduct } from "../controllers/product.controller.js";


const router = express.Router();
router.get("/", getProducts);

router.post("/", createProduct);
//console.log(process.env.MONGODB_URI);


router.put("/:id", updateProduct);


//Delete function 

router.delete("/:id", deleteProduct);

export default router;