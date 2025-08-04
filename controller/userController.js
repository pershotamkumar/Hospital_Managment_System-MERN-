import { syncIndexes } from "mongoose";
import User from "../model/userSchema.js";
import userSchema from "../model/userSchema.js";
import { generateToken } from "../utilis/jwtToken.js";
import cloudinary from "cloudinary"

const patientRegister = async (req, res, next) => {
  const {
    firstname,
    lastname,
    email,
    phone,
    nic,
    dob,
    gender,
    password,
    role,
    doc,
    docavatar,
  } = req.body;

  if (
    !firstname ||
    !lastname ||
    !email ||
    !phone ||
    !nic ||
    !dob ||
    !gender ||
    !password ||
    !role ||
    !doc ||
    !docavatar
  ) {
    return res
      .status(400)
      .json({ success: false, message: "please fill the complete form" });
  }

  let user = await User.findOne({ email });
  if (user) {
    return res
      .status(400)
      .json({ success: false, message: "User already Found!" });
  }
  user = await userSchema.create({
    firstname,
    lastname,
    email,
    phone,
    nic,
    dob,
    gender,
    password,
    role,
  });
  generateToken(user, "User Register Succesfully !", 200, res);
};

const patientLogin = async (req, res) => {
  const { email, password, confirmPassword, role } = req.body;
  console.log("hey login " + email);
  if (!email || !password || !confirmPassword || !role) {
    return res
      .status(400)
      .json({ success: false, message: "Please Provide all details.." });
  }
  if (password !== confirmPassword) {
    return res.status(400).json({
      success: false,
      message: "Password And ConfirmPassword Do not Match !",
    });
  }
  const user = await User.findOne({ email }).select("+password");

  if (!user) {
    return res.status(400).json({ success: false, message: "User Not Found!" });
  }
  const isPasswordMatch = await user.comparePassword(password);

  if (!isPasswordMatch) {
    return res
      .status(400)
      .json({ success: false, message: "Invalid Password Or Email" });
  }

  if (role !== user.role) {
    return res
      .status(400)
      .json({ success: false, message: "User With This Role Not Found !" });
  }
  return generateToken(user, "User Logged In Successfully", 200, res);
};

const addNewAdmin = async (req, res) => {
  const {
    firstname,
    lastname,
    email,
    phone,
    nic,
    dob,
    gender,
    password,
    role,
  } = req.body;

  if (
    !firstname ||
    !lastname ||
    !email ||
    !phone ||
    !nic ||
    !dob ||
    !gender ||
    !password ||
    !role
  ) {
    return res
      .status(500)
      .json({ success: false, message: "Please Fill The Complete Form !" });
  }

  const isRegistered = await User.findOne({ email });

  if (isRegistered) {
    return res
      .status(500)
      .json({
        success: false,
        message: "Admin With This Email Already Found !",
      });
  }

  const admin = await User.create({
    firstname,
    lastname,
    email,
    phone,
    nic,
    dob,
    gender,
    password,
    role: "Admin",
  });
  return res
    .status(200)
    .json({ success: true, message: "Admin Registered Successfully !" });
};

const getAllDoctors = async (req, res) => {
  const doctors = await User.find({ role: "doctor" });
  if (!doctors) {
    return res
      .status(400)
      .json({ success: false, message: "Doctors Not Found" });
  }
  return res.status(200).json({ success: true, doctors });
};

const getUserDetails = async (req, res) => {
  const user = req.user;
  return res.status(200).json({ success: true, user });
};

const logoutAdmin = async (req, res) => {
  res
    .status(200)
    .cookie("AdminToken", "", {
      httpOnly: true,
      expires: new Date(Date.now()),
    }).json({success:true,message:"Admin Logout Successfully"});
};

const logoutPatient = async (req, res) => {
  res
    .status(200)
    .cookie("AdminToken", "", {
      httpOnly: true,
      expires: new Date(Date.now()),
    }).json({success:true,message:"Admin Logout Successfully"});
};

const addNewDoctor = async(req,res) => {
 if(!req.file || Object.keys(req.files).length ===0){
  return res.status(400).json({success:false,message:"Doctor Avatar Required!!"})
 }
 const {docavatar} = req.files;
 const allowedFormats = ["image/png","image/jpg","image/webp"] 
 
 if(!allowedFormats.includes(docavatar.mimtype)){
   return res.status(400).json({success:false, message:"file not supported!!"});
 }

 const {firstname,
    lastname,
    email,
    phone,
    nic,
    dob,
    gender,
    password,
    
  } =req.body;

  if(!firstname||
    !lastname||
    !email||
    !phone||
    !nic||
    !dob||
    !gender||
    !password
   
  ){
    return res.status(400).json({success:false ,message:"provide full details"})
  }
  const isRegistered = await findOne({email});

  if(isRegistered){
    return res.status(400).json({success:false, message:"Doctor Already Registered!!"})
  }

  const cloudinaryResponse = await cloudinary.uploader.upload(docavatar.tempFilePath());
  
  if(!cloudinaryResponse ||cloudinaryResponse.error ){
    console.log("cloudinary Error",cloudinaryResponse.error ||"unknown cloudinary error"
   )
  }

  const doctor = User.create({firstname,
    lastname,
    email,
    phone,
    nic,
    dob,
    gender,
    password,
    role:"doctor",
    docavatar:{
     public_id : cloudinaryResponse.public_id,
     Url: cloudinaryResponse.secure_url 
    }
  })
  return res.status(200).json({success:true,message:"Doctor Regiter Successfully!",doctor})


}

export {
  patientRegister,
  patientLogin,
  addNewAdmin,
  getAllDoctors,
  getUserDetails,logoutAdmin,logoutPatient,addNewDoctor
};
