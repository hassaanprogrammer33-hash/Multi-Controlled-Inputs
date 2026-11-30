import React, { useState } from "react";

const CounterApp = () => {
    const [count,setCount] = useState(0)
    const handleClick = (e)=>{
      if(e.target.innerText == "Increase"){
        setCount (count + 1);
      }
      else if(e.target.innerText == "Decrease"){
        setCount(count - 1)
      }
      else{
       setCount (0)
      }
    }
  return (
    <div>
      <div className="text-center">
        <div className={`text-center text-7xl ${count < 0 ? 'text-green-500' : count == 0 ? 'text-amber-400' :'text-red-500' }`}>{count}</div>
        <button onClick={handleClick} className="px-4 py-2 my-10 rounded-md mx-3 bg-green-500 active:scale-95 hover:bg-green-300  text-black text-center cursor-pointer">
          Decrease
        </button>
        <button onClick={handleClick} className="px-4 py-2 my-10 rounded-md bg-yellow-500 mx-3 active:scale-95 hover:bg-yellow-300  text-black text-center cursor-pointer">
          Reset
        </button>
        <button onClick={handleClick} className="px-4 py-2 my-10 rounded-md bg-red-500 mx-3 active:scale-95 hover:bg-red-300  text-black text-center cursor-pointer">
          Increase
        </button>
      </div>
    </div>
  );
};

export default CounterApp;
