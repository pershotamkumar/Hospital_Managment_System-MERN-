import express from "express";
import { isPatientAuthenticated ,isAdminAuthenticated} from "../Middleware/auth.js";
import {postAppointment,getAllAppointments,updateAppointment,deleteAppointment} from "../controller/appointmentController.js"

const router = express.Router();
router.post("/post",isPatientAuthenticated,postAppointment);
router.get("/getall",isAdminAuthenticated,getAllAppointments);
router.put("/update/:id",isAdminAuthenticated,updateAppointment)
router.delete("/delete/:id",isAdminAuthenticated,deleteAppointment)


export default router;