import ProfilePic from "./assets/brocode_profile.png"
function Card(){
    return(
        <div className="card">
        <img src={ProfilePic} alt="Profile picture" className="card-image"></img>
        <h2 className="card-title">Bro Code</h2>
        <p className="card-text">Make excellent tutorials</p>
    </div>
    )
    
}

export default Card;