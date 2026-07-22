import './ChatLayout.css'
import SideBar from '../conversation/SideBar'
import Screen from '../chat/Screen'

export default function ChatLayout(){
    return(
        <div className="ChatLayout">
            <SideBar/>
            <Screen/>
        </div>
    )
}