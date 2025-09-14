import User from "../models/User.js";
import bcrypt from "bcryptjs";
import generateToken from "../utils/generateToken.js";
import cloudinary from "../config/cloudinary.js";

// Register User
export const registerUser = async (req, res) => {
  try {
    const { fullName, email, password } = req.body;
    if (!fullName || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name : fullName,
      email,
      password: hashedPassword,
    });
    generateToken(user._id, res);

    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      profilePic: user.profilePicture || null,
      createdAt: user.createdAt
    });


  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Login User
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "Invalid credentials" });

    const isPasswordCorrect = await bcrypt.compare(password, user.password);
    if (!isPasswordCorrect) {
      return res.status(400).json({ message: "Invalid credentials" });
    }
    // console.log(user.createdAt);
     generateToken(user._id, res),
    
    res.status(200).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      profilePic: user.profilePicture,
      createdAt: user.createdAt,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const logoutUser = async (req, res) => {
  try {
    res.cookie("jwt", "", {
      maxAge: 0,
    });
    res.status(200).json({ message: "User logged out" });
  }catch (err) {
    res.status(500).json({ message: err.message });
  }

}

export const updateProfile = async (req, res) => {
  try{
    const {profilePic} = req.body
    const userId = req.user._id
    
    if(!profilePic){
      return res.status(400).json({message: "Profile Pic is Required"})
    }
    const uploadResponse = await cloudinary.uploader.upload(profilePic)
    const user = await User.findByIdAndUpdate(userId, {
      profilePicture: uploadResponse.secure_url,
    } , {new: true})
    res.status(200).json({user})
  }catch(err){
    res.status(500).json({message: err.message})
      
  }
}

export const checkAuth = async (req, res) => {
  try{
    res.status(200).json({user: req.user})
  }catch(err){
    res.status(500).json({message: err.message})
  
  }
}