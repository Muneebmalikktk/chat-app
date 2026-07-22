import './Congrats.css'
import { useLocation } from 'react-router-dom'
export default function Congrats(){
    let location = useLocation()
    console.log(location)
    return (
        <div>
            <h3>Your account has been successfully created</h3>
        </div>
        
    )
}