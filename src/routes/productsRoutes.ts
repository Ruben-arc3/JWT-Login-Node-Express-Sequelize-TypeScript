import { Router } from "express";   
import {getProducts,updateProduct, newProduct, deleteProduct} from "../Controllers/productsController";
import validateToken from "./validate_token";
const router = Router();

router.get ('/',validateToken,getProducts)
router.post("/", validateToken, newProduct);
router.patch("/:id", validateToken, updateProduct);
router.delete("/:id", validateToken, deleteProduct);




export default router;