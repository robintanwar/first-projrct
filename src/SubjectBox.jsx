import React from 'react'
import { MonitorCog ,DatabaseZap,GlobeLock,Bird } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const SubjectContainer = (props) => {
const navigate=useNavigate();
const subjects = [
  {
    title: "Software Engineering",
    description: (
      <>
        Build reliable software with
        <br />
        modern engineering principles
      </>
    ),
    code: "B23-CAP-501",
    image: <MonitorCog size={48} strokeWidth={2.25} />,
    notes: "https://www.vssut.ac.in/lecture_notes/lecture1428551142.pdf",
    book: "https://mrcet.com/downloads/digital_notes/CSE/III%20Year/Software%20Engineering.pdf",
    video: "https://youtu.be/uJpQlyT_CK4?si=R8To0ib747QpJt3s",
  },
  {
    title: "Back-End Development",
    description: (
      <>
        Master server-side programming
        <br />
        and database management
      </>
    ),
    code: "B23-CAP-502",
    image: <DatabaseZap size={48} strokeWidth={2.25} />,
    notes: "https://kpmoran.cs.gmu.edu/swe-432-f22/lectures/Week-4-Lecture-Backend-Development.pdf",
    book: "https://www.scribd.com/document/688647504/Back-End-Web-Development",
    video: "https://youtu.be/vfaRzV3P92o?si=5aIyD19oWm6elzQn",
  },
  {
    title: "Computer Networking",
    description: (
      <>
        Connect Devices, Share
        <br />
        Information Securely
      </>
    ),
    code: "B23-CAP-503",
    image: <GlobeLock size={48} strokeWidth={2.25} />,
    notes: "https://www.vssut.ac.in/lecture_notes/lecture1423905560.pdf",
    book: "https://www.cs.sjtu.edu.cn/~linghe.kong/CS339/Download/ComputerNetworking.pdf",
    video: "https://youtu.be/RY32wSQDekE?si=mpLkb1eA-XL64S6m",
  },
  {
    title: "Animation",
    description: (
      <>
        Create engaging visuals with
        <br />
        creative animation techniques.
      </>
    ),
    code: "B23-VOC-101",
    image: <Bird size={48} strokeWidth={2.25} />,
    notes: "https://bec.ac.in/pdf3/Visual%20Effects_Unit-1_Final.pdf",
    book: "https://cbseacademic.nic.in/web_material/Curriculum25/publication/srsec/821_Animator_XI.pdf",
    video: "https://youtu.be/tckUwqorS4Y?si=HxRAxjfPfeE84LhY",
  },
];
  return (
    <div className='flex flex-col justify-around grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4'>
    {subjects.map((props,index)=>(
     <div key={index} className='flex justify-around'>
            <div className='h-55 w-88 rounded-2xl shadow-2xl bg-black  transition-all duration-300 hover:-translate-y-2 hover:shadow-amber-300 justify-center pt-7 border-1 border-yellow-400'>
        <div className='flex flex-row gap-4 justify-center'>
            <div className='h-20 w-20 rounded-full bg-amber-300 flex items-center justify-center'>{props.image}</div>
            <div><h1 className='font-bold text-slate-100'>{props.title}</h1>
                <h2 className='pt-2 text-slate-300 w-60'>{props.description}</h2>
                <h1 className='pt-3 text-yellow-400'>Code : {props.code}</h1>
                </div>
        </div>
     <div className='w-full flex justify-center'>  <button className='bg-amber-400 rounded-sm text-sm h-8 w-20 mt-3 text-black'onClick={()=>navigate('/StudyElements',{ state:{title: props.title,
      code: props.code,
      notes: props.notes,
      book: props.book,
      video: props.video, from: "SubjectBox",} })}>Study Now</button></div>
        </div>
      </div>
    ))}
  </div>
);}

export default SubjectContainer

