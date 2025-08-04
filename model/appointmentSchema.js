import mongoose from "mongoose";
import validator from "validator";

const appointmentSchema = new mongoose.Schema({
  firstname: {
    type: String,
    required: true,
    minLength: [3, "Full name must be at least 3 characters long"],
  },
  lastname: {
    // Fix: Use lowercase to match consistency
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
  appointment_date: {
    type: String,
    required: true,
  },
  department: {
    type: String,
    required: true,
  },
  doctor: {
    firstname: {
      type: String,
      required: true,
    },
    lastname: {
      type: String,
      required: true,
    },
  },
  hasVisited:{
    type:Boolean,
    default:false
  },
  doctorId:{
    type:mongoose.Schema.ObjectId,
    required:true
  },
   patientId:{
    type:mongoose.Schema.ObjectId,
    required:true
  },
   address: {
    type: String,
    required: true,
  },
  status:{
    type:String,
    enum:["pending","Accepted","Rejected"],
    default:"pending"
  }
});

export const Appointment = mongoose.model("Appointment",appointmentSchema);