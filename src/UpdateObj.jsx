
import React , {useState} from 'react';

function UpdateObj(){

    const [car, setCar] = useState({year:2024,
                                    make:"Ford",
                                    model: "Mustang",
    })

    function handleYearChange(event)
    {
        setCar(car => ({...car, year: event.target.value})); //spread operator on car
        //if no spread operator then other details vanish on updation
    }

    function handleMakeChange(event){
        setCar(car =>({...car, make:event.target.value}));

    }

    function handleModelChange(event){
        setCar(c =>({...c, model: event.target.value}));

    }
    return(
        <div>
            <p>Your favorite car is:  {car.make} {car.model} {car.year}</p>

            <input type="number" value={car.year} onChange={handleYearChange}/><br></br><br></br>
            <input type="text" value={car.make} onChange={handleMakeChange}/><br></br><br></br>
            <input type="text" value={car.model} onChange={handleModelChange}/><br></br><br></br>

        </div>
    )

}
export default UpdateObj;