import React, { useState } from "react";

const StateBasics = () => {
   console.log(useState())
   const [title , setTitle] = useState("salam")
   
const handleclick = ()=>{
    if(title == "salam"){

      setTitle("Walikum Salam")
    }
    else{
      
      setTitle("salam")
    }

}

  
  return (
    <div>
      <div className="text-center">
        <h1 className="text-center text-black text-3xl">{title}</h1>
        <button onClick={handleclick} className="px-5 my-10 border-2 text-center rounded-5 bg-black text-white active:scale-95 cursor-pointer">
          Update
        </button>
      </div>
    </div>
  );
};

export default StateBasics;
