import './userCart.css'
import profile from '../../assets/james.jpg'

export default function UserCart({user_ProfileImg_name}){
    return(
        <div className='UserCart'>
            <span className='profileImg'>
                <img src={profile}alt="img" />
            </span>
            <span className="userName">balaj</span>
        </div>
    )
}