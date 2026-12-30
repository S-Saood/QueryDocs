import express from "express"
import {uploadFileController} from "../controllers/documetn.controller.js"
import multer from "multer";



const router = express.Router()



//test api
// router.get("/test", (req, res)=>{
//   res.send("Hello,  world")
// })


const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    files: 1,
    fileSize : 5 * 1024 * 1024
  }
})






router.post("/upload",  upload.array("file"),  uploadFileController)



//read All documents
// router.get("/getAll", (req, res)=>{

// })



//read single document
// router.get("/getSingle", (req, res)=>{

// })


//delelte document
// router.delete("delelte/:id", (req, res)=>{

// })



export default router 