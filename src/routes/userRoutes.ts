import { Router } from "express";   
import {newUser, login} from "../Controllers/userController";


const router = Router();

router.post ('/login', login)
router.post ('/', newUser)








export default router;