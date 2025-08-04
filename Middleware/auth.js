import jwt from "jsonwebtoken"
import User from "../model/userSchema.js";

const isAdminAuthenticated = async(req,res,next)=>{
    const token = req.cookies.AdminToken;
    if(!token){
        return res.status(400).json({ success:false , message:"Admin Is Not Authenticated!"})
    }
    const decoded = jwt.verify(token,process.env.Jwt_Scret_key);
    req.user =await User.findById(decoded.id);
    if(req.user.role !=="Admin"){
        return res.status(400).json({success:false , message:`${req.user.role} Not Authorized with this Resourses!`});
    }
    next()
}
const isPatientAuthenticated = async(req , res,next)=>{

    const token = req.cookies.patientToken;

    if(!token){
        return res.status(400).json({ success:false , message:"Patient Is Not Authenticated!"})
    }
    const decoded = jwt.verify(token,process.env.Jwt_Scret_key);
    req.user =await User.findById(decoded.id);
    if(req.user.role !=="patient"){
        return res.status(400).json({success:false , message:`${req.user.role} Not Authorized with this Resourses!`});
    }
    next()
}

export  {isPatientAuthenticated,isAdminAuthenticated};