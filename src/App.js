
import { useState,useRef } from 'react';
import './App.css';


function App() {
  const [x,setx]=useState([])
const valueRef=useRef();
const add=()=>{
  const value=valueRef.current.value;
  setx([...x,value])
valueRef.current.value=""
}
const rest=()=>{
  setx([])
}
  return (
    <div className="App">
      <h2>To Do List</h2>
      <ul>
        {
            x.map((item)=>{
              return <li>{item}</li>
            })
        }
      </ul>

      <input ref={valueRef} placeholder="Enter Your Task" />
      <button onClick={add} >Add</button>
      <button onClick={rest} >Rest</button>
    </div>
  );
}

export default App;
