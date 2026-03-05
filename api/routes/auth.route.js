import { register, login } from "../controllers/auth.controller.js";

import express from "express";

const router = express.Router();

router
	.post('/register', register)
	.post('/login', login)

export default router;
