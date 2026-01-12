import React, {useState} from 'react';

function MyComponent(){

    const [name, setName] = useState("Guest"); //Guest is initial value
    const[age, setAge] = useState(0);
    const[isEmployed, setIsEmployed] = useState(true);

    function updateName(){
        setName("Spongebob");
    }

    function updateAge(){
        setAge(age+1);
    }

    function toggleEmployedStatus(){
        setIsEmployed(!isEmployed);
    }

    return(
        <div>
            <p>Name: {name}</p>
            <button onClick={updateName}>Update Name</button>
            <p>Age: {age}</p>
            <button onClick={updateAge}>Update Age</button>
            <p>Is Employed: {isEmployed? "Yes":"No"}</p>
            <button onClick={toggleEmployedStatus}>Toggle Status</button>
        </div>
    )
}

export default MyComponent;