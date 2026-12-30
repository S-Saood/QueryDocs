import express from "express";
import documentsRouter from "../routes/document.routes.js"
import chatRouter from "../routes/chat.routes.js"


export const app = express();


app.use(express.json())


//for documents
app.use("/api/documents", documentsRouter)


//chat router
app.use("/api/chat", chatRouter)


app.use(express.json({ limit: "1mb" }));