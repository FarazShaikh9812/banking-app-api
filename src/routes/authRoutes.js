import express from "express";
import { register, login, getUsers } from "../controllers/authController.js";
import { authenticate } from "../middlewares/authMiddleware.js";
// import {
//   validateRegister,
//   validateLogin,
// } from "../middlewares/validationMiddleware.js";
import { validate } from "../middlewares/zodMiddleware.js";
import { registerSchema, loginSchema } from "../validations/authValidation.js";

const router = express.Router();

router.post("/register", validate(registerSchema), register);
router.post("/login", validate(loginSchema), login);
router.get("/users", authenticate, getUsers);

export default router;
