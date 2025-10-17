import express from 'express';
const router = express.Router();
import { login, signup,logout,alluser } from '../controller/user.controller.js';
import secureRoute from '../middleware/secureRoute.js';

router.post('/signup',signup)
router.post('/login',login);
router.post('/logout',logout);
router.get('/alluser',secureRoute,alluser);



export default router;