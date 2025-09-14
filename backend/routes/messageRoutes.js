import express from "express";
import {sendMessage, getMessages , getAllUsers} from "../controllers/messageController.js"
import {protect} from "../middleware/authMiddleware.js"

const app = express.Router();
app.get("/users", protect, getAllUsers )

app.get("/:userId", protect, getMessages);
app.post("/send/:id", protect, sendMessage);

export default app;