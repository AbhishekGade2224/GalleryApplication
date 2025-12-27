import React from 'react'

const Card = (props) => {
  return (
    <div>
       <a href={props.el.url} target='_blank'>
        <div className='h-40 w-44 rounded-xl overflow-hidden'>
      <img className='h-full w-full object-cover cursor-pointer' src={props.el.download_url} alt=''/>
    </div>
    <h2 className='font-[sans-serif] text-lg font-extralight'>{props.el.author}</h2>
      </a>
    </div>
  )
}

export default Card
