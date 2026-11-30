import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Singlechart from './Singlechart';


const Apis = () => {


    const[users,setUsers] = useState([])


    let url = "https://api.github.com/users";

    const getData = async()=>{
      let response = await axios.get(url)
      setUsers(response.data);
      console.log(response.data);

    }
    useEffect(()=>{
        getData()
    },[])
  return (
    <>
      <div className="cantainer grid  lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 gap-3">
        {
            users?.map((item,index)=>{
                return <Singlechart {...item} key={item.id}/>

            })
        }
        
      </div>
    </>
  )
}

export default Apis
