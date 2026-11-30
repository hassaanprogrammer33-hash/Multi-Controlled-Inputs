import React from 'react'

const Singlechart = ({avatar_url,login,url}) => {
  return (
    <>
      <div className="p-2 rounded-md shadow-lg shadow-gray-400">
         <img className='w-full' src= {avatar_url} alt="" />
         <h2 className="text-xl capitalize p-2">{login}</h2>
         <a href={url} target='_blank' className='text-blue-500 decoration-0 cursor-pointer'>View Profile</a>
      </div>
    </>
  )
}

export default Singlechart
