import './MessageInput.css'
// import Button from '../sendButton/Button'
import { useState } from 'react'
import { v4 as uuidv4 } from 'uuid';

export default function MessageInput({messageInputStateUp}){
    const [inputData, setInputData] = useState('')

    const handleInputChange = (e) => {
        setInputData(e.target.value)
    }

     const handleSendMessage = () => {
        if(!inputData) return
        messageInputStateUp({message: inputData, id: uuidv4()})
        setInputData("")
    }

    return(

        <div className="MessageInput_wrapper">
            <input type="text" value={inputData} className="MessageInput" onChange={handleInputChange} placeholder='write a message...'/>
            <span  onClick={handleSendMessage}  className='Button'><i class="fa-solid fa-paper-plane" ></i></span>
        </div>

    )
}