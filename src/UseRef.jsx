
import React, {useState, useEffect, useRef}from "react";

function UseRef(){

    //let[number, setNumber] = useState(0);// re rendering therefore use ref

    const inputRef1 = useRef(null);
    const inputRef2 = useRef(null);
    const inputRef3 = useRef(null);

        useEffect(() => {
            console.log("COMPONENT RENDERED");

        })

    function handleClick1(){
        //setNumber(n => n+1);
        /*ref.current = ref.current + 1;
        console.log(ref.current);*/

        inputRef1.current.focus();
        inputRef1.current.style.backgroundColor = "yellow";
        inputRef2.current.style.backgroundColor = "";
        inputRef3.current.style.backgroundColor = "";
    }

    function handleClick2(){
        inputRef2.current.focus();
        inputRef2.current.style.backgroundColor = "yellow";
        inputRef1.current.style.backgroundColor = "";
        inputRef3.current.style.backgroundColor = "";
    }

    function handleClick3(){
        inputRef3.current.focus();
        inputRef3.current.style.backgroundColor = "yellow";
        inputRef2.current.style.backgroundColor = "";
        inputRef1.current.style.backgroundColor = "";
    }

    return(<>
        <button onClick = {handleClick1}>Click ME 1!</button><br></br>

        <input ref={inputRef1}/><br></br>

        <button onClick = {handleClick2}>Click ME 2!</button><br></br>

        <input ref={inputRef2}/><br></br>

        <button onClick = {handleClick3}>Click ME 3!</button><br></br>

        <input ref={inputRef3}/><br></br>
    </>)
}

export default UseRef;