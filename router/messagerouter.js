import express from 'express';
import  {sendMessage, getAllMessages} from '../controller/messagecontroller.js';
import {isAdminAuthenticated} from "../Middleware/auth.js"


const router =express.Router();
router.post('/send', sendMessage); 
router.get('/getAllMessages',getAllMessages);

export default router;