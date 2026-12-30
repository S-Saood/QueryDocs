import express from "express"
import {createChatController} from "../controllers/chat.controller.js"

const router = express.Router()




/*
@post: creat a chat
description : 
*/
router.post("/:documentId", createChatController)







export default router
