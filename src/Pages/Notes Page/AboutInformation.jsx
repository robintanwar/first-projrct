import React from 'react'
import {NotebookPen,MonitorPlay,Users} from 'lucide-react'

const AboutInformation = () => {
  return (
    <div className='bg-black h-165'>
    <div className='ml-4'>
      <div className='pt-5'>
    <h1 className='text-slate-100 text-4xl font-bold mt-4'>About Us</h1>
      <p className='text-slate-300 mt-5'>BCA Hub is a platform for BCA students to<br/>
      learn, grow and succeed. We provide easy<br/>
      access to notes, lectures and resourses to <br/>
      Help you in your academic journey.
      </p>
      <div className=' rounded-2xl flex gap-2 mt-8 max-w-[440px] h-20 items-center'>
        <div className='h-15 w-15 flex items-center content-center ml-5'><NotebookPen size={45} color="#fcba03" /></div>
      <div>
      <h2 className='text-slate-100 text-2xl font-medium'>Quality Notes</h2>
      <h3 className='text-slate-300 mt-1'>Well-structured and easy to understand notes.</h3></div></div>

      <div className=' rounded-2xl flex gap-2 mt-8 max-w-[440px] h-20 items-center'>
        <div className='h-15 w-15 flex items-center content-center ml-5'><MonitorPlay size={45} color="#fcba03" /></div>
        <div>
      <h2 className='text-slate-100 text-2xl font-medium'>Video Lectures</h2>
      <h3 className='text-slate-300 mt-1'>Learn from expert and recorded lectures.</h3></div></div>

      <div className=' rounded-2xl flex gap-2 mt-8 max-w-[440px] h-20 items-center'>
        <div className='h-15 w-15 flex items-center content-center ml-5'><Users size={45} color="#fcba03" /></div>
        <div>
      <h2 className='text-slate-100 text-2xl font-medium'>Student Focused</h2>
      <h3 className='text-slate-300 mt-1'>Everything made for BCA Students.</h3></div></div>
      <h1 className='text-slate-100 mt-8 font-medium text-2xl'>Our goal is <span className='text-yellow-400'> your success</span></h1>
       </div>
     </div>
    </div>
  )
}

export default AboutInformation
