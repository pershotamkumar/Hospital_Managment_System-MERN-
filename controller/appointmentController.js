import User from "../model/userSchema.js";
import { Appointment } from "../model/appointmentSchema.js";

export const postAppointment = async (req,res) => {
    console.log(req.body);
  const {
    firstname,
    lastname,
    email,
    phone,
    nic,
    dob,
    gender,
    appointment_date,
    department,
    doctor_firstname,
    doctor_lastname,
    hasVisited,
    address,
  } = req.body;

  if (
    !firstname ||
    !lastname ||
    !email ||
    !phone ||
    !nic ||
    !dob ||
    !gender ||
    !appointment_date ||
    !department ||
    !doctor_firstname ||
    !doctor_lastname ||
    !hasVisited ||
    !address
  ) {
    return res
      .status(400)
      .json({ success: false, message: "Please Fill The Complete Form!!" });
  }

  const isConflict = User.find({
    firstname: doctor_firstname,
    lastname: doctor_lastname,
    role: "doctor",
    doctorDepartment: department,
  });
  if (isConflict.length === 0) {
    return res
      .status(400)
      .json({ success: false, message: "Doctor Not Found !!" });
  }
  if (isConflict.length > 0) {
    return res
      .status(400)
      .json({
        success: false,
        message: "Doctors Conflicts! Please Contact Through Email or Phone!",
      });
  }

  const doctorId = isConflict[0]._id;
  const patientId = req.user._id;

  const Appointment = await Appointment.create({
    firstname,
    lastname,
    email,
    phone,
    nic,
    dob,
    gender,
    appointment_date,
    department,
    doctor: {
      firstname: doctor_firstname,
      lastname: doctor_lastname,
    },
    hasVisited,
    address,
  });
  return res.status(200).json({success:true,message:"Appointment Sent Successfully!"})
};

export const getAllAppointments = async(req,res)=>{
    const appointments = await Appointment.find();
    res.status(200).json({success:true,appointments})
}

export const updateAppointment = async (req,res)=>{
    const {id} = req.params
    const appointment = Appointment.findById(id);

    if(!appointment){
        return res.status(400).json({succes:false,message:"Appointment Not Found!"})
    }
    appointment = Appointment.findByIdAndUpdate(id,req.body,{
        new:true,
        runValidators:true,
        useFindAndModify:false
    })
    return res.status(200).json({succes:true,appointment,message:"Appointment Status Updated!!"})
}

export const deleteAppointment = async(req,res)=>{
    const {id} = req.params;
    const appointment = Appointment.findById(id);
    if(!appointment){
      return res.status(400).json({succes:false,message:"Appointment Not Found!"})
    }
    await appointment.deleteOne();
    return res.status(200).json({succes:false,message:"Appointment Deleted!!"})
}