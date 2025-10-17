import {Server} from "socket.io";
import http from "http";
import express from "express"
const app = express()
const server = http.createServer(app);
const io = new Server(server,{
    cors:{
      origin:['http://localhost:5174','http://localhost:5173'],
      methods:["GET","POST"],
      credentials: true,
    }
});
const users={}
//real time message code goes here
export const getReceiverSocketId=(receiverId)=>
{
  return users[receiverId] 
}

//used to listen event on server side
io.on("connection" , (socket)=>
{
    console.log("a user connected",socket.id);
    const userId = socket.handshake.query.userId
    if(userId)
    {
        users[userId] = socket.id
        console.log(users)
    }
    //used to send the events to the all connected user
    io.emit("getOnlineUser",Object.keys(users))
socket.on("disconnect",()=>
{
  console.log("a user disconnected",socket.id)
  delete users[userId]
  io.emit("getOnlineUser",Object.keys(users))
})
})
export {app,io,server}
