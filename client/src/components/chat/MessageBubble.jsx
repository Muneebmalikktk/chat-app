import './MessageBubble.css'

export default function MessageBubble({text, type}){
    return(
        <div className='message-bubble'><span className='message-bubble__text'>{text}</span></div>
    )
}