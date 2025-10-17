import User from "../models/user.model.js";
import createTokenAndSaveCookies from "../jwt/generateToken.js";

import bcrypt from "bcryptjs";
export const signup = async (req,res) =>
{
    try{
    const {fullname,email,password} = req.body;
    if(password!== req.body.confirmPassword)
    {
        return res.status(400).json({message:"Password and Confirm Password do not match"});
    }   
    const user = await User.findOne({email});
    if(user){
  return res.status(400).json({message:"User with this email already exists"}); 
    }
    const SaltPassword = await bcrypt.hash(password,10);
    const newUser =await new User({
        fullname, 
        email, 
        password:SaltPassword});
    await newUser.save();
    if(newUser) {
            createTokenAndSaveCookies(newUser._id, res);
            return res.status(201).json({message:"User registered successfully",user:{
                _id:newUser._id,
                fullname:newUser.fullname,
                email:newUser.email    
            }});}
    }
    
    catch(err){
        return res.status(500).json({message:"Internal Server Error"}); 
    }

}
export const login = async (req,res) => {
    const {email,password} =  req.body;
    try{
       const user = await User.findOne({email});
       const isMatch = await bcrypt.compare(password,user.password);
       if(!user || !isMatch){
        return res.status(400).json({message:"User with this email & password does not exist"}); 
       }    
         createTokenAndSaveCookies(user._id,res);
            return res.status(200).json({message:"User logged in successfully",user:{
                _id:user._id,
                fullname:user.fullname,
                email:user.email    
            }});
    }catch(err){
        return res.status(500).json({message:"Internal Server Error",err}); 
    }   
}
export const logout = async(req,res) => {try {
    res.clearCookie('token');
    return res.status(200).json({message:"User logged out successfully"});
} catch (error) {
    return res.status(500).json({message:"Internal Server Error"});
}
    
}     

export const alluser = async(req,res) => {
    try {
        const loggedInUser = req.user._id;

        const filteredusers = await User.find({_id:{$ne:loggedInUser}}).select("-password");
        return res.status(200).json({filteredusers});
    } catch (error) {
        return res.status(500).json({message:"Internal Server Error"});
    }   
}
    
