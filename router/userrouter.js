import express from "express";
import {patientRegister,patientLogin,addNewAdmin, getAllDoctors,getUserDetails,logoutAdmin,logoutPatient,addNewDoctor} from "../controller/userController.js"
import {isPatientAuthenticated,isAdminAuthenticated} from "../Middleware/auth.js"

const router = express.Router()


router.post("/patient/Register",patientRegister);
router.post("/patient/Login",patientLogin);
router.post("/admin/addnew",isAdminAuthenticated,addNewAdmin);
router.get("/doctors",getAllDoctors);
router.get("/Admin/me",isAdminAuthenticated,getUserDetails);
router.get("/patient/me",isPatientAuthenticated,getUserDetails);
router.get("/Admin/Logout",isAdminAuthenticated,logoutAdmin);
router.get("/Patient/Logout",isPatientAuthenticated,logoutPatient);
router.get("/doctor/addnew",isAdminAuthenticated,addNewDoctor)

export default router;