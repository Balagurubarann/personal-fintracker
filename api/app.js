import express from "express";
import connectDB from "./lib/db.config.js";

connectDB();

const app = express();

app.use(express.json());

app.listen(3000, () => {
	console.log("App running at localhost:3000")
})
