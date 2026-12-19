
import React, { useState } from "react";
import './../styles/App.css';

const App = () => {
  const [count,setCount] = useState(1);
  const [inputElearr,setInputEllArr] = useState([
    {
      id:count
    }
  ]);

  const handleRemove = (id) => {
    let updatedInputEll = inputElearr.filter((inp)=>{
      return inp.id !== id;
    })
    setInputEllArr(updatedInputEll);
  }

  const handleAdd = () => {
    let inc = count + 1;
    setCount(inc);
    setInputEllArr([...inputElearr,{id:inc}]);
  }

  const handleData = (name,age) => {
    let obj = [];
    for(let i = 0; i < name.length; i++){
      obj = [...obj,{name:name[i].value,age:age[i].value}];
    }
    console.log(obj);
  }

  return (
    <div>
        {inputElearr.map((inp)=>(
          <div key={inp.id}>
            <input type='text' id="name" name='name' placeholder='Name'/>
            <input type='text' id="age" name='age' placeholder='Age'/>
            <button onClick={()=>handleRemove(inp.id)}>Remove</button>
          </div>
        ))}
        <div><button onClick={()=>handleAdd()}>Add More..</button><button onClick={()=>{handleData(document.getElementsByName("name"),document.getElementsByName("age"))}}>Submit</button></div>
    </div>
  )
}

export default App
