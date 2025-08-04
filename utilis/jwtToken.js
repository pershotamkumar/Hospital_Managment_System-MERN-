export const generateToken =(user , message,statusCode, res)=>{
  
    const token = user.generateJWT();
    const cookieName = user.role === "Admin" ? "AdminToken" : "patientToken";

    return res.status(statusCode).cookie(cookieName,token,{
        expire: new Date(Date.now() + process.env.Cookie_Expire* 24 *60 *60 *1000),httpOnly:true,
    }).json({message:true,message,user,token})
}

