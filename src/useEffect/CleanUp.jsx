import React, { useEffect, useState } from 'react'

const CleanUp = () => {
    const [change,setChange] = useState(window.innerWidth)

   const handleClick = ()=>{
   setChange(window.innerWidth)
   }
   useEffect(()=>{
    window.addEventListener("resize",handleClick);
    console.log("use affect ran");

    return(()=>{
       window.removeEventListener("resize",handleClick);
       console.log("clean up ho rahee.")
    })
   })
  return (
    <>
      <div className="text-3xl text-center">Window-Width:{change}</div>
    </>
  )
}

export default CleanUp
