import React from 'react'

const InstagramDesign = ({albumId,url,title,thumbnailUrl}) => {
  return (
    <div>
      <div className=" mx-auto items-center flex flex-col justify-center ">
        <img src={url} alt="" className='w-full '/>
        <h2 className='text-sm text-blue-500 mt-3'>{title}</h2>
      
      </div>
    </div>
  )
}

export default InstagramDesign
