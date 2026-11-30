import axios from 'axios';
import React, { useEffect, useState } from 'react'
import InstagramDesign from './InstagramDesign';

const Instagram = () => {
    const [data,setData] = useState([]);

    let url = "https://jsonplaceholder.typicode.com/photos";

    const getData = async()=>{
        let response = await axios.get(url)
        console.log(response.data);
        setData(response.data);

    }
    useEffect(()=>{
       getData();
    },[])

  return (

      
      <>
          <div className="grid grid-cols-4 gap-3 mx-auto">
      {
        data.map((item,index)=>{

            return <InstagramDesign key={index} {...item}/>

        })
    }
    </div>
        </>
  )
}

export default Instagram
