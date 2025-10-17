import jwt from "jsonwebtoken";
import User from "../models/user.model.js";
const secureRoute = async (req,res,next) => {
    try {
    const token = req.cookies.token || req.headers.authorization?.split(' ')[1];


    if(!token){
        return res.status(401).json({message:"token not found"});

    }       
    const decoded =  jwt.verify(token,process.env.JWT_SECRET);
    if(!decoded){
        return res.status(401).json({message:"invalid token"});
    }
    const user = await User.findById(decoded.usedId).select("-password");
    if(!user){
        return res.status(401).json({message:"user not found"});
    }
    req.user = user;
    next();
}catch (error) {   
   console.log("Error in secureRoute",error);
    return res.status(401).json({message:"invalid token"});
}
}
export default secureRoute;

