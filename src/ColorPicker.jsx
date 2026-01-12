import React, {useState} from 'react';

function ColorPicker(){

    const[color,setColor] = useState("#FFFFFF");

    function handleColorChange(event){

        setColor(event.target.value);
    }
//to access css we use it inside js therfore double curly braces for background color
    return(
        <div className="color-picker-container">
            <h1>Color Picker</h1>
            <div className="color-display" style = {{backgroundColor: color}}> 
                <p>Selected color: {color}</p>
            </div>
            <label>Select a color</label>
            <input type= "color" value={color} onChange={handleColorChange}/>
        </div>
    )
}

export default ColorPicker;