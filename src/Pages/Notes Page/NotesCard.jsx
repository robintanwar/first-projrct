import React from 'react'

const NotesCard = () => {
    const PdfContainer=[
        
        {
          title:'Software Engineering',
          url:'https://www.vssut.ac.in/lecture_notes/lecture1428551142.pdf'
        },
         {
          title:'Computer Networks',
          url:'https://www.vssut.ac.in/lecture_notes/lecture1423905560.pdf'
        },
         {
          title:'Back End Devlopment',
          url:'https://kpmoran.cs.gmu.edu/swe-432-f22/lectures/Week-4-Lecture-Backend-Development.pdf'

        },
         {
          title:'Java Programing',
          url:'https://www.jsscacs.edu.in/sites/default/files/Department%20Files/JAVA%20NOTES.pdf'
        },
         {
          title:'Oprating System',
          url:'https://sriindu.ac.in/wp-content/uploads/2023/10/R20CSE2202-OPERATING-SYSTEMS.pdf'
        },
         {
          title:'DSA Complete Notes',
        },
         {
          title:'Web Technology',
          url:'https://www.rgmcet.edu.in/assets/img/departments/CSE/materials/R15/3-2/Web%20Technologies.pdf'
        },
         {
          title:'C++ Programing ',
          url:'https://icsvvu.in/eresource/MSc_MCA_BCA-CPP-Lokesh%20Rathore.pdf'
        },
         {
          title:'C Programing',
          url:'https://www.vssut.ac.in/lecture_notes/lecture1424354156.pdf'
        },
]
  return (
    <div className='mt-4'>
    {PdfContainer.map((props,idx)=>(
    <div key={idx}>
      <div className='h-15 w-full sm:w-130 md:w-150 lg:w-180 rounded-xl flex justify-between items-center mb-8  bg-black border-1 border-yellow-400 mt-4 hover:bg-slate-800 hover:border-4 hover:border-yellow-600'>
        <h1 className='text-slate-300 ml-5'>{props.title}</h1>
        <button className='bg-yellow-400 text-black h-8 w-22 rounded-sm mr-5' onClick={()=>window.open(props.url,"_blank")}>Open PDF</button>
      </div>
      
    </div>))}
    </div>
  )
}

export default NotesCard
