import express from "express"
import { createConversation, getConversations, updateConversation, saveMessage, getMessage } from "../controllers/chat.controller.js"

const router = express.Router()

router.get("/create-conversation",createConversation)
router.get("/get-conversations",getConversations)
router.put("/update-conversation",updateConversation)
router.post("/save-message",saveMessage)
router.get("/get-message/:conversationID",getMessage)

export default router