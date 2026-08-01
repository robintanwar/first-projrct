import React from 'react'
import GoldenBoy from "./assets/GoldenBoy.png";
import { useNavigate } from 'react-router-dom';
const Banner = () => {
  const navigate=useNavigate();
  return (
    <div>
    <div className='flex bg-black'>
    <div className="w-full rounded-2xl bg-black flex flex-col-reverse md:flex-row justify-between items-center px-5 py-8 lg:ml-15">
        <div>
        <h1 className='font-bold text-[clamp(35px,2.5vw,60px)]  pl-8 pt-4 text-white'>Study Today<span className='text-yellow-400 '><br/>Lead </span>Tommorow</h1>
        <p className='pl-8 mt-2 max-w-lg text-[clamp(18px,1.2vw,20px)]  text-slate-300'>Get access to quality study matrials,Notes<br/>And Video Lectures For Your Academic success</p>
        <button className='bg-amber-400 mt-6 ml-8 rounded-sm text-sm h-8 w-38 mt-3 text-black'onClick={()=>navigate('/AllCards')}>View More Subjects</button>
      </div>
      <div className='md:h-80 h-60 w-full rounded-2xl overflow-hidden'>
        <img src={GoldenBoy} className='w-full h-full object-contain lg:ml-50 bg-black'/>
      </div></div>
    </div>
    </div>
  )
}

export default Banner
