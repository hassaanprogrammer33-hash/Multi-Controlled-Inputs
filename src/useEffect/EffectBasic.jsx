import React, { useEffect, useState } from 'react'




const EffectBasic = () => {
    const [count,setCount] = useState(0)
    const [show,setShow] = useState(0)
    useEffect(()=>{
        document.title = `(${count }) (${show }) new message`
    },[show,count])
  return (
   
    <>
    <div className="text-center">

      <div className="text-3xl text-center p-2">{count}</div>
      <button onClick={()=>setCount(count + 1)} className='px-3 py-2 rounded-lg bg-green-500 text-lg hover:scale-95 cursor-pointer'>Add</button>
      <div className="text-3xl text-center p-2">{show}</div>
      <button onClick={()=>setShow(show + 1)} className='px-3 py-2 rounded-lg bg-green-500 text-lg hover:scale-95 cursor-pointer'>Add</button>
    </div>
    </>
  )
}

export default EffectBasic
