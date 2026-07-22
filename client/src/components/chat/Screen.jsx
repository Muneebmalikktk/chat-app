import MessageList from "./MessageList"
import MessageInput from "./MessageInput"
import './Screen.css'
import ChatHeader from '../header/ChatHeader'
import { useState } from "react"

export default function Screen(){
const [message, setMessage] = useState([])



const addMessage = (message_obj)=>{
    setMessage((prev)=>([...prev, message_obj])) 
};

    return(
        <div className="Screen">
            <ChatHeader/>
            <MessageList messageBubbleArray={message}/>
            <MessageInput messageInputStateUp={addMessage}/>
        </div>
    )
};