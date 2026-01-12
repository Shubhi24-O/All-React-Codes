import ProfilePic from "./assets/brocode_profile.png"

function Profilepic(){
 
    const imageUrl = ProfilePic;

    const handleClick = (e) => e.target.style.display ="none";

  return(
    <img onClick ={(e) => handleClick(e)}src={imageUrl}></img>
  )
}
export default Profilepic;