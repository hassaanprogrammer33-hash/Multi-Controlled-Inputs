import React from "react";
import Singlechats from "./Singlechats";
import {chats} from './Data.jsx'

const Screen = () => {
  return (
    <div className="shadow-lg md:w-1/2 md:mx-auto my-2 w-full">
      <h1 className="text-green-500 text-3xl text-center my-5">Whatsapp</h1>

      {
        chats.map((item,index)=>{
          return <Singlechats {...item}/>

        })
      }
    </div>
  );
};

export default Screen;
