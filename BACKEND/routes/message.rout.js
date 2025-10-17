import express from "express";
const router = express.Router();
import { sendMessage,getMessages } from "../controller/message.controller.js";
import secureRoute from "../middleware/secureRoute.js";
  
router.post("/send/:id",secureRoute,sendMessage);//receiver id
router.get("/get/:id",secureRoute,getMessages);//conversation id


export default router;