import mongoose from "mongoose";
import validator from "validator";

const messageSchema = new mongoose.Schema({
  fullname: {
    type: String,
    required: true,
    minLength: [3, "Full name must be at least 3 characters long"],
  },
  Lastname: {
    type: String,
    required: true,
    minLength: [3, "Full name must be at least 3 characters long"],
  },
  Email: {
    type: String,
    required: true,
    validator: [validator.isEmail, "Please enter a valid email address"],
  },
  Phone: {
    type: Number,
    required: true,
    minLength: [11, "Phone number must be at least 11 igits long"],
    maxLength: [11, "Phone number must be at most 11 digits long"],
  },
  Phone: {
    type: Number,
    required: true,
    minLength: [11, "Phone number must be at least 11 igits long"],
    maxLength: [11, "Phone number must be at most 11 digits long"],
  },
  Message: {
    type: String,
    required: true,
    minLength: [6, "Message atleast 6 charachter"],
   
  },
});

const messages = mongoose.model("Message", messageSchema);
export default messages;
