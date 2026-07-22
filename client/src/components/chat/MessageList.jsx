import './MessageList.css'
import MessageBubble from './MessageBubble'

export default function MessageList({messageBubbleArray}){

    return(
        <div className="MessageList">
            {messageBubbleArray.map((message_obj)=>(<MessageBubble text={message_obj.message} key={message_obj.id}/>))}
        </div>
    )
}