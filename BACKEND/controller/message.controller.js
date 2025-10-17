import Conversation from "../models/conversation.model.js";
import Message from "../models/message.model.js";
import { getReceiverSocketId,io } from "../SocketetIO/server.js";


export const sendMessage = async (req, res) => {
  try {
    const { id: receiverId } = req.params;
    const { message } = req.body;
    const senderId = req.user._id;

    // Check for existing conversation
    let conversation = await Conversation.findOne({
      members: { $all: [senderId, receiverId] },
    });

    // Create conversation if not found
    if (!conversation) {
      conversation = await Conversation.create({
        members: [senderId, receiverId],
      });
    }

    // Create and save new message
    const newMessage = new Message({
      senderId,
      receiverId,
      message,
    });
    if(newMessage){

    conversation.messages.push(newMessage._id);
    }
    await Promise.all([conversation.save(), newMessage.save()]);
    const receiverSocketId = getReceiverSocketId(receiverId)
    if(receiverSocketId)
    {
      io.to(receiverSocketId).emit("newMessage",newMessage)
    }

    return res.status(201).json({
      message: "Message sent successfully",
      newMessage
    });
  } catch (error) {
    console.log("Error in sendMessage:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const getMessages = async (req,res) => {
    try {
        const { id:chatUser } = req.params;
        const senderId = req.user._id;
        //finding conversation
        const conversation = await Conversation.findOne({
            members:{$all:[senderId,chatUser]},
        }).populate("messages");
        if(!conversation){
            return res.status(201).json([]);
        }
        const messages = conversation.messages;
        res.status(200).json(messages);
    } catch (error) {
        console.log('Error in getMessage ',error);
        res.status(500).json({ message: "Internal server error"}); 
    }
}