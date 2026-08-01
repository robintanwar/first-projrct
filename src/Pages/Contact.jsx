import React from 'react'
import {Mail,MapPin} from 'lucide-react'
  import { Instagram,Linkedin } from '@boxicons/react'
const Contact = () => {
  return (
    <div className='bg-black '>
      <div className=' h-200 w-full'>
        <div className='ml-4 mt-5'>
        <div className='h-130 max-width-xl rounded-2xl content-center'>
        <h1  className='text-slate-100 text-4xl font-bold'>We're Here to Help!</h1>
        <h2 className='text-slate-300 mt-5'>Have a question or suggestion?<br/>
        Feel free to reach out to us.
        </h2>
       <h1 className='text-slate-200 text-2xl font-medium mt-5'>Other Ways to Reach Us.</h1>

      <div className='bg-slate-800 flex items-center w-80 h-20 justify-evenly mt-7 rounded-xl  hover:border-amber-400 border-2 hover:shadow-amber-300 shadow-2xl transition-all duration-300 hover:-translate-y-2 shadow-2xl'onClick={()=>window.open("mailto:robintanwar9495@gmail.com","_blank")}>
      <div className='h-15 w-15 flex items-center content-center ml-5'><Mail size={45} color="#fcba03" /></div>
      <div className='mb-5'>
       <h1 className='text-slate-100 font-medium mt-5'>Email</h1>
       <h2 className='text-slate-300'>robintanwar9495@gmail.com</h2>
      </div>

      <div></div>
      </div>

<div className='bg-slate-800 flex items-center w-80 h-20 justify-evenly mt-7 rounded-xl  hover:border-amber-400 border-2 hover:shadow-amber-300 shadow-2xl transition-all duration-300 hover:-translate-y-2 shadow-2xl'onClick={()=>window.open("https://www.linkedin.com/in/robin-tanwar-6885243a9?utm_source=share_via&utm_content=profile&utm_medium=member_android","_blank")}>
      <div className='h-15 w-15 flex items-center content-center ml-5 object-contain'><Linkedin fill="#fcba03" size={256} className='h-15 w-15 mr-3'  /></div>
      <div className='mb-5 mr-23'>
       <h1 className='text-slate-100 font-medium mt-5'>Linkdin</h1>
       <h2 className='text-slate-300'>Robin Tanwar</h2>
      </div>
      <div></div>
      </div>

<div className='bg-slate-800 flex items-center w-80 h-20 justify-evenly mt-7 rounded-xl  hover:border-amber-400 border-2 hover:shadow-amber-300 shadow-2xl transition-all duration-300 hover:-translate-y-2 shadow-2xl'onClick={()=>window.open("https://www.instagram.com/robintanwar_official?utm_source=qr&igsh=Z2g3NGFjenlrYWVm","_blank")}>
      <div className='h-15 w-15 flex items-center content-center ml-5'><Instagram fill="#fcba03" size={128} className='h-15 w-15 mr-3' /></div>
      <div className='mb-5 mr-18'>
       <h1 className='text-slate-100 font-medium mt-5'>Instagram</h1>
       <h2 className='text-slate-300'>robintanwar_official</h2>
      </div>
      <div></div>
      </div>

<div className='bg-slate-800 flex items-center w-80 h-20 justify-evenly mt-7 rounded-xl hover:border-amber-400 border-2 hover:shadow-amber-300 shadow-2xl transition-all duration-300 hover:-translate-y-2 shadow-2xl'>
      <div className='h-15 w-15 flex items-center content-center ml-5'><MapPin size={45} color="#fcba03" /></div>
      <div className='mb-5 mr-15'>
       <h1 className='text-slate-100 font-medium mt-5'>Address</h1>
       <h2 className='text-slate-300'>Ambala,Haryana,India</h2>
      </div>
      <div></div>
      </div>

       <h1  className='text-slate-100 font-medium mt-5 text-2xl'>We value your feedback!</h1>
       <h2 className='text-slate-300 mt-5'>Your suggestions help us to improve and <br/>
       provide better content for you.</h2>

      </div></div></div>
    </div>
  )
}

export default Contact
