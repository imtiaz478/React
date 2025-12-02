import { useState } from "react"

export default function Component(){

    const [count,setCount]= useState(0); 

    const handleAdd = () => {
        setCount(5);
    }

    const CounterStyle = {
        border:'2px solid yellow'
    }
    return(
        <div>
            <h3>Count:{count} </h3>
            <button onClick={handleAdd}>Add</button>
        </div>
    )
}