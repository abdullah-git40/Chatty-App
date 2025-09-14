import { getRecieverSocketId, io } from "../config/socket.js";
import Message from "../models/Message.js";
import User from "../models/User.js";
// import cloudinary from "../config/cloudinary.js";

export const getAllUsers = async (req, res) => {
  try{
    const loggedInUserId = req.user._id;
    const users = await User.find({ _id: { $ne: loggedInUserId } }).select("-password");
  //  console.log(users);
   
    
    res.status(200).json( users ,"hello");
  }catch(err){
    res.status(500).json({message: err.message})
  }
}

export const sendMessage = async (req, res) => {
  // console.log(req.body);
  // console.log(req.params);
  
  const { text, image } = req.body;
  const { id: receiverId } = req.params;
  const senderId = req.user._id;

  let imageURL; 
  if (image) {
    const uploadResponse = await cloudinary.uploader.upload(image);
    imageURL = uploadResponse.secure_url;
  }

  const newMessage = await Message.create({
    sender: senderId,
    content : text,
    receiver: receiverId,
    image: imageURL,
  });
  await newMessage.save();
  // console.log(newMessage);
  const receiverSocketId = getRecieverSocketId(receiverId);
  if (receiverSocketId) {
    io.to(receiverSocketId).emit("newMessage", newMessage);
  }
  
  res.status(201).json(newMessage);
};

export const getMessages = async (req, res) => {
    const {userId} = req.params;
    const messages = await Message.find({
      $or: [
        { sender: req.user._id, receiver: userId },
        { sender: userId, receiver: req.user._id },
      ],})
    res.status(200).json(messages)
}