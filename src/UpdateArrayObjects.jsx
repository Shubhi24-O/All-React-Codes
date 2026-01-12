import React, {use, useState} from 'react';

function UpdateArrayObjects(){
    const [cars, setCar] = useState([]);
    const [carYear, setCarYear] = useState(new Date().getFullYear());
    const [carMake, setCarMake] = useState("");
    const [carModel, setCarModel] = useState("");

    function handleAddCar(){

        const newCar = {year : carYear,
                        make : carMake,
                        model : carModel}

        setCar(c =>[...c, newCar]);

        setCarYear(new Date().getFullYear());
        setCarMake("");
        setCarModel("");
    }

    function handleRemoveCar(index){
        setCar(car=> car.filter((_,i) => i!==index)) //index we have already therfore using i, and _because no element
    }

    function handleYearChange(event){
        setCarYear(event.target.value);
    }

    function handleMakeChange(event){
        setCarMake(event.target.value);
    }

    function handleModelChange(event){
        setCarModel(event.target.value);
    }
//index is passed as comment but used as arrow function because otherwise it will be called immediately
    return(
        <div>
            <h2>List of Cars</h2>
            <ul>
                {cars.map((car, index)=>
                <li key={index} onClick={()=>handleRemoveCar(index)}> 
                    {car.year} {car.make} {car.model}
                </li>)}
            </ul><br></br><br></br>

            <input type="number" value={carYear} onChange={handleYearChange}/><br></br><br></br>
            <input type="text" value={carMake} onChange={handleMakeChange}
            placeholder ="Enter car make"/><br></br><br></br>
            <input type="text" value={carModel} onChange={handleModelChange}
            placeholder ="Enter car model"/><br></br><br></br>

            <button onClick={handleAddCar}>Add Car</button>
        </div>
    )
}

export default UpdateArrayObjects;