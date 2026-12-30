import mongoose from "mongoose"

const chatSchema = new mongoose.Schema({
  documentId: {
    type: mongoose.Schema.Types.ObjectId, 
    ref: "Document", 
    required : true,
  }, 
  messages : [
    {
      role: {
        type: String, 
        enum : ["user", "assistant"], 
        required : true
      }, 
      content: {
        type: String, 
        required: true, 
      }, 
      createdAt: {
        type: String, 
        default: Date.now, 
      } , 
    } ,
  ], 
}, {timestamps: true}
)


//model
const ChatModel = mongoose.model("Chat", chatSchema)

export default ChatModel