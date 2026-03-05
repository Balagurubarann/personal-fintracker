import express from "express";
import connectDB from "./lib/db.config.js";

import authRoute from "./routes/auth.route.js";
import transactionRoute from "./routes/transaction.route.js";

connectDB();

const app = express();

// Middlewares
app.use(express.json());

// Routes
app.use("/api/auth", authRoute);
app.use("/api/transaction", transactionRoute);

app.listen(3000, () => {
	console.log("App running at localhost:3000")
})
