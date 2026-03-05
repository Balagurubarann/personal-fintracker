import Transaction from "../models/Transaction.js";

export const createTransaction = async (req, res, next) => {

	try {

		const { type, category, amount, date, description } = req.body;

		if (!type || !category || !amount || !date) {
			return res.status(400).json({
				message: `All fields are required`,
				success: false
			});
		}

		const userId = req.user._id

		const transaction = await Transaction.create({
			type,
			category,
			amount,
			date,
			userId
		});

		return res.status(201).json({
			message: "Transaction has been created",
			success: true,
			transaction
		})

	} catch (error) {
		console.error(`Error Happened: ${error.message}`);
		return res.status(400).json({ message: error.message, success: false });
	}

}

export const getAllTransactions = async (req, res, next) => {

	try {

		

	} catch (error) {
		console.error(`Error Happened: ${error.message}`);
		return res.status(400).json({ message: error.message, success: false });
	}

}
