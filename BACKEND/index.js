import express from 'express'
import {app,server} from "./SocketetIO/server.js"
import dotenv from 'dotenv'
dotenv.config();
//middleware
app.use(express.json());
import cors from 'cors'
import router from './routes/user.route.js';
import messageRoute from './routes/message.rout.js';
import cookieParser from 'cookie-parser';
import db from './Database.js';
const PORT = process.env.PORT || 5000;
// const app = express() we remove this because of socket.io used
app.use(cors(
  {
    origin:['http://localhost:5174','http://localhost:5173'],
    methods:["GET","POST"],
    credentials: true,
  }
));
//get cookies from 
app.use(cookieParser());
//routes
app.use("/user",router);
app.use("/message",messageRoute);

server.listen(PORT, () => {
  console.log(`Example app listening on port ${PORT}`)
})
