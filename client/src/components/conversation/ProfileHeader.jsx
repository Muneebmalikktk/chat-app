import profile from '../../assets/james.jpg'
import "./ProfileHeader.css";
export default function ProfileHeader({header_userData}) {
  return (
    <div className="ProfileHeader">
      <span className='header_profile_User_mg'>
         <img src={profile} alt="img" /> 
      </span>
      <span className='header_profile_userName'>{header_userData?.name}balaj</span>
    </div>
  );
}
