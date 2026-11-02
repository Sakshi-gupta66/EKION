import Conversation from "../models/conversation.model.js";
import Message from "../models/message.model.js";


export const createConversation = async (req, res) => {
    try{
        const userID = req.headers["x-user-id"];
        console.log("User ID:", userID);
        const conversation = await Conversation.create({
            userID: userID
        })
        return res.status(200).json(conversation);
    } catch (error) {
        res.status(500).json({message: `create conversation error ${error}`});
    }
}

export const getConversations = async (req, res) => {
    try{
        const userID = req.headers["x-user-id"];
        console.log("User ID:", userID);
        const conversations = await Conversation.find({
            userID: userID
        }).sort({createdAt: -1});
        return res.status(200).json(conversations);
    } catch (error) {
        res.status(500).json({message: `get conversations error ${error}`});
    }
}

export const updateConversation = async (req, res) => {
    try{
        const {id, title} = req.body
        const conversations = await Conversation.findByIdAndUpdate(
            id,
            { title: title },
        )
        return res.status(200).json(conversations);
    } catch (error) {
        res.status(500).json({message: `update conversations error ${error}`});
    }
}

export const saveMessage = async (req, res) => {
    try{
        const {conversationID, role, content} = req.body;
        
        const newMessage = await Message.create({
            conversationID: conversationID,
            role: role,
            content: content
        });
        return res.status(200).json(newMessage);
    } catch (error) {
        res.status(500).json({message: `save message error ${error}`});
    }
}

export const getMessage = async (req, res) => {
    try{        
        const messages = await Message.find({
            conversationID: req.params.conversationID,
        }).sort({createdAt: -1});
        return res.status(200).json(messages);
    } catch (error) {
        res.status(500).json({message: `get message error ${error}`});
    }
}