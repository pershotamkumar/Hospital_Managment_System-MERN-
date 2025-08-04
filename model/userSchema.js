import mongoose from "mongoose";
import validator from "validator";
import bcrypt from "bcryptjs"; // Fix: correct package name
import jwt from "jsonwebtoken";

const UserSchema = new mongoose.Schema({
  firstname: {
    type: String,
    required: true,
    minLength: [3, "Full name must be at least 3 characters long"],
  },
  lastname: {  // Fix: Use lowercase to match consistency
    type: String,
    required: true,
    minLength: [3, "Last name must be at least 3 characters long"],
  },
  email: {
    type: String,
    required: true,
    validate: [validator.isEmail, "Please enter a valid email address"],
  },
  phone: {
    type: String, // Use String instead of Number to support leading 0s
    required: true,
    minLength: [11, "Phone number must be 11 digits long"],
    maxLength: [11, "Phone number must be 11 digits long"],
  },
  nic: {
    type: String, // Use String for CNIC
    required: true,
    minLength: [11, "NIC must be 11 digits long"],
    maxLength: [13, "NIC must be 11 digits long"],
  },
  dob: {
    type: Date,
    required: true,
  },
  gender: {
    type: String,
    required: true,
    enum: ["Male", "Female"],
  },
  password: {
    type: String,
    required: true,
    minLength: [6, "Password must be at least 6 characters long"],
    select: false, // Fix: lowercase
  },
  role: {
    type: String,
    default: "user",
    enum: ["Admin", "patient", "doctor"],
  },
  doc: {
    type: String,
  },
  docavatar: {
    public_id: String,
    url: String,
  },
});



UserSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next(); // Fix: correct logic
  this.password = await bcrypt.hash(this.password, 10); // Fix: await & correct function
  next();
});


UserSchema.methods.comparePassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};


UserSchema.methods.generateJWT = function () {
  return jwt.sign(
    { id: this._id },
    process.env.Jwt_Scret_key, 
    {
      expiresIn: process.env.JWT_EXPIRE,
    }
  );
};

const User = mongoose.model("User", UserSchema);
export default User;
