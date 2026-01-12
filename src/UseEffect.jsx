//useEffect() = React Hook that tells React DO SOME CODE WHEN(pick one):
//              This component re-renders
//              This component mounts 
//              The state of a value

//useEffect(function, [dependencies])

//1. useEffect(() =>{})               //Runs after every re-render
//2. useEffect(() =>{}, [])           //Runs only on mount
//3. useEffect(() =>{}, [value])      //Runs on mount + when value changes

//USES
// #1 Event Listeners
// #2 DOM manipulation
// #3 Subscriptions (real-time updates)
// #4 Fetching Data from an API
// #5 Clean up when a component unmounts - unmount is removing component from DOM

import React, {useState,useEffect} from 'react';


function UseEffect(){

    const[width, setWidth] = useState(window.innerWidth);
    const[height, setHeight] = useState(window.innerHeight);

    function handleResize(){
        setWidth(window.innerWidth);
        setHeight(window.innerHeight);
    }

    useEffect(()=>{
                window.addEventListener("resize", handleResize);
                console.log("Event listener added"); //without useeffect, it runs the event listener multiple times before final render

                return() =>{ //return to do any sort of cleanup, not necessary to use
                    window.removeEventListener("resize", handleResize);
                    console.log("Event Listener Removed");
                } //before next re-render(if no dependencies) or when the componenet unmounts
                //if you don't can lead to unexpected behaviour
    }, [])

    //within a component we can have more than one use effect hook

    useEffect(() =>{
        document.title = `Size: ${width} x ${height}`;
    }, [width, height]);

    

    return(
        <>
        <p>Window Width: {width}px</p>
        <p>Window Height: {height}px</p>
        </>
    )
}

export default UseEffect;