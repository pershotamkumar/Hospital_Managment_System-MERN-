import messages from "../model/messageSchema.js";

const sendMessage = async (req, res, next) => {
  const { fullname, Lastname, Email, Phone, Message } = req.body;
  console.log(req.body);

  if (!fullname || !Lastname || !Email || !Phone || !Message) {
    return res.status(400).json({
      success: false,
      message: "Please fill all the fields",
    });
  }

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(Email)) {
    return res.status(400).json({
      success: false,
      message: "Please enter a valid email address",
    });
  }

  // Phone validation
  const phoneRegex = /^\d{11}$/;
  if (!phoneRegex.test(Phone)) {
    return res.status(400).json({
      success: false,
      message: "Phone number must be exactly 11 digits",
    });
  }

  try {
    await messages.create({ fullname, Lastname, Email, Phone, Message });
    return res.status(201).json({
      success: true,
      message: "Message sent successfully",
    });
  } catch (error) {
    return res.status(400).json({success:false,message:error})
  }
};

const getAllMessages = async(req,res)=>{
 const allmessages = await messages.find()
 return res.status(200).json({success:true, allmessages})
}
export  {sendMessage , getAllMessages};
