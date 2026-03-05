import User from "../models/User.js";

const EMAIL_PATTERN = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

export const register = async (req, res) => {

	try {

		const { name, email, password } = req.body;

		if (!name || !email || !password) {
			return res.status(400).json({
				message: "All fields are required",
				success: false
			});
		}

		// Validating Email Format with Regex
		if (!EMAIL_PATTERN.test(email)) {

			return res.status(400).json({
				message: "Invalid email format. Please provide a valid email",
				success: false
			});

		}

		const existingUser = await User.findOne({
			email
		});

		if (existingUser) {
			return res.status(400).json({
				message: "User\'s email already exists",
				success: false
			});
		}

		const user = await User.create({
			name, 
			email,
			passwordHash: password
		});

		// JWT Token creation 
		const token = user.getSignedJwtToken();


		// if user created successfully, it responsed with message and user's data
		return res.status(201).json({
			message: "User registered successfully",
			success: true,
			token,
			user: {
				id: user._id,
				name: user.name,
				email: user.email
			}
		})


	} catch (error) {
		console.error(`Error Happened: ${error.message}`);
		throw new Error(error.message);
	}

}

export const login = async (req, res) => {

	try {

		const { email, password } = req.body;

		if (!email || !password) {
			return res.status(400).json({
				message: "All fields are required",
				success: false
			});
		}

		// Validating Email Format with Regex
		if (!EMAIL_PATTERN.test(email)) {

			return res.status(400).json({
				message: "Invalid email format. Please provide a valid email",
				success: false
			});

		}

		const user = await User.findOne({
			email
		}).select("+passwordHash");

		if (!user) {
			return res.status(401).json({
				message: "Invalid credentials",
				success: false
			});
		}

		const authUser = await user.matchPassword(password);

		if (!authUser) {
			return res.status(401).json({
				message: "Invalid credentials",
				success: false
			});
		}

		// JWT creation
		const token = user.getSignedJwtToken();

		return res.status(200).json({
			message: "User logged in successfully",
			success: true,
			token,
			user: {
				id: user._id,
				name: user.name,
				email: user.email
			}
		})

	} catch (error) {
		console.error(`Error Happened: ${error.message}`);
		throw new Error(error.message);
	}

}

