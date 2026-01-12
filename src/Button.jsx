//for onclick event 
//will display output only when button is clicked twice
//e stands for event and is provided bydefault by browser
//we can also write event in place of e but react world uses shortform as e
function Button(){

    const handleClick = (e) => e.target.textContent = "OUCH 🤕";
  return(
    <button onDoubleClick={(e) => handleClick(e)}>Click ME 😊</button>
  )
}

export default Button;