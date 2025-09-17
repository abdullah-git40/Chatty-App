import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import cookieParser from "cookie-parser";
import messageRoutes from "./routes/messageRoutes.js";
import cors from "cors";
import path from "path";
import { app  , server} from "./config/socket.js";
// import { createServer } from "http";
// import { Server } from "socket.io";
// import Message from "./models/Message.js";

dotenv.config();

app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ limit: "10mb", extended: true }));
app.use(cookieParser())
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true,
}));
connectDB();

const PORT = process.env.PORT || 5000
const __dirname = path.resolve();

app.use("/api/auth", authRoutes);

app.use("/api/messages", messageRoutes)

if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "../frontend/dist")));
  app.get("*", (req, res) =>
    res.sendFile(path.join(__dirname, "../frontend", "dist", "index.html"))
  );

}

server.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`))

// const server = createServer(app);
// const io = new Server(server,{
    //     cors: {origin : "*"}
    // })
// io.on("connection", (socket) => {
//   console.log("⚡ User connected:", socket.id);

//   // Join a private room (userId)
//   socket.on("join", (userId) => {
//     socket.join(userId);
//     console.log(`User ${userId} joined their room`);
//   });

//   // Listen for new messages
//   socket.on("sendMessage", async ({ sender, receiver, content }) => {
//     try {
//       // Save message in DB
//       const newMessage = await Message.create({ sender, receiver, content });

//       // Send to receiver's room only
//       io.to(receiver).emit("receiveMessage", newMessage);

//       // Also emit back to sender (for confirmation)
//       io.to(sender).emit("receiveMessage", newMessage);
//     } catch (err) {
//       console.error("Error saving message:", err.message);
//     }
//   });

//   socket.on("disconnect", () => {
//     console.log("❌ User disconnected:", socket.id);
//   });
// });

// server.listen(PORT, () => console.log("🚀 Server running on port 5000"));






