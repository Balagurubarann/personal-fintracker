import { Schema, model } from "mongoose";


const transactionSchema = new Schema({

	userId: {
		type: Schema.Types.ObjectId,
		ref: "User",
		required: true,
		index: true,
	},

	type: {
		type: String,
		enum: ['income', 'expense', 'investment', 'debt'],
		required: true
	},

	category: {
		type: String,
		required: true
	},

	amount: {
		type: Number,
		required: true,
		min: 0
	},

	date: {
		type: Date,
		required: true
	},

	description: {
		type: String
	}

}, {
	timestamps: true
});

const Transaction = model("Transaction", transactionSchema);

export default Transaction;
