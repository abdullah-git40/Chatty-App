import jwt from "jsonwebtoken";
import User from "../models/User.js"

export const protect = async (req, res, next) => {
  try{

    let token = req.cookies.jwt;
    
    if (!token) {
      return res.status(401).json({ message: "Unauthorized - No Token Provided" });
    }
    
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (!decoded) {
      res.status(401);
      throw new Error("Not authorized, invalid token");
    }

    const user = await User.findById(decoded.id).select("-password");

    if (!user) {
      res.status(404);
      throw new Error("Not authorized, user not found");
      }

    req.user = user;
    next();

  }catch(err){
    console.log(err)
}
};