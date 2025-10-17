import React, { useEffect } from 'react'
import { useSocketContext } from './SocketContext'
import useConversation from '../zustand/useConversation'
import sound from '../assets/mixkit-software-interface-back-2575.wav'
function useGetSocketMessages() {
const {socket} = useSocketContext()
const { messages, setMessage} = useConversation() 
useEffect(()=>
{
    socket.on("newMessage",(newMessage)=>
    {
        const notification = new Audio(sound)
        notification.play()
setMessage([...messages,newMessage]);
    });
    return()=>
    {
        socket.off("newMessage")
    }
},[socket,messages,setMessage])
 
}

export default useGetSocketMessages
