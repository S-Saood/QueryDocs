import mongoose from "mongoose";


//schema
const documentSchema = new mongoose.Schema(
  {
    title: {
      type: String, 
      required: true, 
      trim: true, 
    }, 
    originalName: {
      type:String, 
      required: true, 
    },  
    fileSize: {
      type: Number, 
      required: true, 
    }, 
    totalPages: {
      type:Number, 
      default: 0, 
    }, 
    status: {
      type:String, 
      enum : ["uploading", "processing", "completed", "failed"], 
      default : "uploading"
    }, 
  }, 
  {timestamps: true}
);


//model
export const Document = mongoose.model("Document", documentSchema);
