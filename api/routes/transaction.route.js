import { protectRoute } from "../middleware/protect_route.js";
import { createTransaction } from "../controllers/transaction.controller.js";

import express from "express";

const router = express();

router.use(protectRoute);

router
	.post("/create", createTransaction)

export default router;
