import { Schema, model } from "mongoose";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import "dotenv/config";

const userSchema = new Schema({

	name: {
		type: String,
		required: true,
		trim: true
	},
	email: {
		type: String,
		required: true,
		unique: true,
		index: true
	},
	passwordHash: {
		type: String,
		required: true,
		minlength: 6,
		select: false
	}

}, {
	timestamps: true
});


/*
	Encrypt password before saving the user.

		1. Bcrypt User
		2. Salt Rounds (12)
*/

userSchema.pre('save', async (next) => {

	if (!this.isModified("passwordHash")) {
		next();
	}

	const salt = await bcrypt.genSalt(12);
	this.passwordHash = await bcrypt.hash(this.passwordHash, salt);

});


/*
	Verifying both user entered password and saved password in the db
*/

userSchema.methods.matchPassword = async (userEnteredPassword) => {

	return await bcrypt.compare(userEnteredPassword, this.passwordHash);
}


/*
	Sign JWT and returning the token
*/

userSchema.methods.getSignedJwtToken = () => {

	return jwt.sign(
		{ id: this._id },
		process.env.JWT_SECRET,
		{ expiresIn: '7d' }
	)

}


const User = model("User", userSchema);
export default User;
