//updater Function  = A function passed as an argument to setState() usually
//                    ex. setYear(arrow function) (y => y+1)
//                    Allow for safe updates based on previous state
//                    Used with multiple state updates and asynchronous functions
//                    Good practice to use updater functions

import React , {useState} from 'react';

function UpdaterFunc(){
 
    const[count, setCount] = useState(0);

    function increment(){

        //Uses the CURRENT state to calculate the NEXT state.
        //set functions do not trigger an update
        //React batches together state updates for performance reasons.
        //NEXT state becomes the CURRENT state after an update.
        /*setCount(count+1);
        setCount(count+1);
        setCount(count+1);*/



        //with updater function
        //Takes the PENDING state to calculate NEXT state.
        //React puts your updater function in a queue(waiting in line)
        //During the next render, it will call them in the same order

        setCount(c=> c+1); //first letter of state variable which is count
        setCount(c=> c+1);// c represents previous count not the current count
        setCount(c=> c+1);

        //UPDATE
    }
    function decrement(){

        setCount(c=> c-1); //or (count => count-1) but first letter of state variable we use which is c
        setCount(c=> c-1);
        setCount(c=> c-1);
    }
    function reset(){
        setCount(0);
    }
    return(
        <div>
            <p>Count: {count}</p>
            <button onClick={decrement}>Decrement</button>
            <button onClick={reset}>Reset</button>
            <button onClick={increment}>Increment</button>
        </div>
    )
}

export default UpdaterFunc;