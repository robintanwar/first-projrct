import React from 'react'
import { BookOpenCheck,TableOfContents,Volleyball,CalendarDays} from 'lucide-react';
const Tools = () => {
    const linkcard = [
  {
    title: "Check Result",
    description: (
      <>
        Stay updated with your KUK
        <br />
        academic results
      </>
    ),
    image:<BookOpenCheck size={48} strokeWidth={2.25} />,
       color: "border-yellow-400",
       url:"https://iums.kuk.ac.in/anon_affiliatedInstituteUserSignup.htm?studType=aflStud"
  },
  {
    title: "Exam Date Sheet",
    description: (
      <>
        View the latest KUK
        <br />
        examination date sheet
      </>
    ),
    image:<CalendarDays size={48} />,
       color: "border-yellow-400",
       url:"https://kuk.ac.in/date-sheet/index.html"
  },
  {
    title: "Syllabus",
    description: (
      <>
        View the latest KUK
        <br />
        Syllabus
      </>
    ),
    image:<TableOfContents size={48} strokeWidth={2.25} />,
       color: "border-yellow-400",
       url:"https://kuk.ac.in/syllabi/index.html"
  },
  {
    title: "Holidays",
    description: (
      <>
        Stay updated with official
        <br />
        university holidays
      </>
    ),
    image:<Volleyball size={48} strokeWidth={2.25} />,
       color: "border-yellow-400",
       url:"https://kuk.ac.in/wp-content/uploads/2025/12/List-of-Holidays-2026.pdf"
  },
];
  return (
    <div className='flex justify-evenly grid sm:grid-cols-2 md:grid-cols-4 gap-4'>
    {linkcard.map((props,index)=>
     <div key={index}className='flex justify-around'>
      <div className={`h-50 w-88 rounded-2xl  shadow-2xl bg-black justify-center transition-all duration-300 hover:-translate-y-2  hover:shadow-amber-300 pt-7 border-1 ${props.color}`}>
        <div className='flex flex-row gap-4 justify-center'>
            <div className='h-20 w-20 rounded-full  bg-amber-300 flex items-center justify-center'>{props.image}</div>
            <div><h1 className='font-bold text-slate-200'>{props.title}</h1>
                <h1 className='pt-3 w-50 text-slate-300'>{props.description}</h1>
                </div>
        </div>
             <div className='w-full flex justify-center'> <button className='bg-yellow-400 rounded-sm text-sm h-8 w-20 mt-3 text-black' onClick={()=>window.open(props.url,"_blank")}>Check Now</button></div>

    </div>
      
    </div>)}
    </div>
  )
}

export default Tools
