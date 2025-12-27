import axios from 'axios'
import React, { useEffect, useState } from 'react'
import Card from './components/Card';

const App = () => {

  const [userData, setUserData] = useState([])

  const [index, setIndex] = useState(1);

  const getData= async()=>{
   const response= await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=35`);
 
   setUserData(response.data);
  
  }

  useEffect(function(){
getData()
  },[index])





  let printUserData = <h3 className='text-gray-400 text-xs absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-semibold'>Loading...</h3>

if(userData.length>0){
  printUserData = userData.map(function(el,idx){
    return <div key={idx}>
     <Card el={el}/>
    </div>
  })
}


  return (
    <div className='min-h-screen bg-[radial-gradient(ellipse_at_top,_#1f3f36_0%,_#0d0f0f_60%,_#000_100%)] p-4 overflow-auto '>
  

      <div className='flex flex-wrap gap-6 p-2 h-[80%]'>
         {printUserData}
      </div>
      <div className='flex justify-center items-center p-4 gap-6'>
        <button
       style={{ opacity:index==1? 0.6 : 1 }}
         className='bg-amber-400 cursor-pointer active:scale-95 text-black text-sm  rounded px-4 py-2 font-semibold'
         onClick={()=>{
if(index>1){
setIndex(index-1);
setUserData([])
}
         }}
         >
          Prev
          </button>
          <h4>Page {index}</h4>
        <button 
        className='bg-amber-400 cursor-pointer active:scale-95 text-black text-sm rounded px-4 py-2 font-semibold'
        onClick={()=>{
          setUserData([])
setIndex(index+1);
        }}
        >
          Next
          </button>

      </div>
    </div>
  )
}

export default App
