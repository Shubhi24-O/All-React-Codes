import React, {useState} from 'react';

function UpdateArray()
{

    const[foods, setFoods] =useState(["Apple","Mango","Banana"]);

    function handleAddFood(){
        const newFood = document.getElementById("foodInput").value;
        document.getElementById("foodInput").value ="";

        setFoods(f=> [...f,newFood]);
    }

    function handleRemoveFood(index){
        setFoods(foods.filter((_,i) => i!==index));
        //_ stands for element(element when not important or unused can be presented by _)
        //i is index but argument is also index so to remove confusion represented by i
        //both element and i are provided by browser in filter method automatically
    }
    
    return(<div>
        <h2>List of Foods</h2>
        <ul>
            {foods.map((food,index) =>
            <li key={index} onClick={() => handleRemoveFood(index)}>
                {food}
            </li>
            )}
        </ul>
        <input type="text" id="foodInput" placeholder="Enter food name"/>
        <button onClick={handleAddFood}>Add Food</button>
    </div>)
}


export default UpdateArray;