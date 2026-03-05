import "dotenv/config";
import mongoose from "mongoose";

const connectDB = async () => {

	try {

		const conn = await mongoose.connect(process.env.MONGODB_URL);

		console.log(`DB Connected: ${conn.connection.host}`);

	} catch (error) {
		console.error(`Error happened: ${error.message}`)
		process.exit(1);
	}

}

export default connectDB;
