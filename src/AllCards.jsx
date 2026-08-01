import React from 'react'
import { } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { MoveLeft,GlobeLock,MonitorCog  } from 'lucide-react';
import { C,CPlusPlus,Java,Android,Database,Javascript} from '@boxicons/react';
const AllCards = (props) => {
const navigate=useNavigate();
const subjects = [
  {
    title: "C Programming",
    description: (
      <>
        Learn programming basics with
        <br />
        structured coding techniques.
      </>
    ),
    code: "B23-CAP-101",
    image: <C size={36} className="h-15 w-15 ml-1" />,
    notes: "https://www.vssut.ac.in/lecture_notes/lecture1424354156.pdf",
    book: "https://www.cimat.mx/ciencia_para_jovenes/bachillerato/libros/%5BKernighan-Ritchie%5DThe_C_Programming_Language.pdf",
    video: "https://youtu.be/irqbmMNs2Bo?si=ijLt97wK8v1gyA6-",
  },
  {
    title: "C++ Programming",
    description: (
      <>
        Build efficient programs using
        <br />
        object-oriented concepts.
      </>
    ),
    code: "B23-CAP-201",
    image: <CPlusPlus className="h-15 w-15" />,
    notes: "https://icsvvu.in/eresource/MSc_MCA_BCA-CPP-Lokesh%20Rathore.pdf",
    book: "https://www.idpoisson.fr/volkov/C++.pdf",
    video: "https://youtu.be/ZzRT6pyROz4?si=zgLGWtTab7I4KNMf",
  },
  {
    title: "Java Programming",
    description: (
      <>
        Develop robust applications with
        <br />
        modern Java programming.
      </>
    ),
    code: "B23-CAP-301",
    image: <Java className="h-15 w-15" />,
    notes: "https://www.jsscacs.edu.in/sites/default/files/Department%20Files/JAVA%20NOTES.pdf",
    book: "https://iitk.ac.in/esc101/share/downloads/javanotes5.pdf",
    video: "https://youtu.be/32DLasxoOiM?si=ZIJcIiJB7n1sADBi",
  },
  {
    title: "DBMS",
    description: (
      <>
        Manage relational databases with
        <br />
        efficient SQL queries.
      </>
    ),
    code: "B23-CAP-303",
    image: <Database className="h-15 w-15" />,
    notes: "https://mrcet.com/downloads/digital_notes/CSE/II%20Year/DBMS.pdf",
    book: "https://mrcet.com/downloads/digital_notes/ECE/III%20Year/DATABASE%20MANAGEMENT%20SYSTEMS.pdf",
    video: "https://youtu.be/yE6tIle64tU?si=Kte6xTvW_2DO6GMV",
  },
  {
    title: "Operating System",
    description: (
      <>
        Understand system resources,
        <br />
        process management concepts.
      </>
    ),
    code: "B23-CAP-203",
    image: <Android className="h-15 w-15" />,
    notes: "https://sriindu.ac.in/wp-content/uploads/2023/10/R20CSE2202-OPERATING-SYSTEMS.pdf",
    book: "https://mrcet.com/downloads/digital_notes/CSE/II%20Year/OPERATING%20SYSTEMS%20[R20A0504].pdf",
    video: "https://youtu.be/bkSWJJZNgf8?si=QudC0BoNrjdPuIch",
  },
  {
    title: "Web Technology",
    description: (
      <>
        Design responsive websites with
        <br />
        modern web technologies.
      </>
    ),
    code: "B23-CAP-202",
    image: <Javascript className="h-15 w-15" />,
    notes: "https://www.rgmcet.edu.in/assets/img/departments/CSE/materials/R15/3-2/Web%20Technologies.pdf",
    book: "https://mrcet.com/downloads/digital_notes/IT/(R18A0517)%20Web%20Technologies.pdf",
    video: "https://youtu.be/1pcikNlDB-4?si=MyPTThTyBCE-nNUY",
  },
  {
    title: "Software Engineering",
    description: (
      <>
        Build reliable software with
        <br />
        modern engineering principles.
      </>
    ),
    code: "B23-CAP-501",
    image: <MonitorCog size={48} strokeWidth={2.25} />,
    notes: "https://www.vssut.ac.in/lecture_notes/lecture1428551142.pdf",
    book: "https://mrcet.com/downloads/digital_notes/CSE/III%20Year/Software%20Engineering.pdf",
    video: "https://youtu.be/uJpQlyT_CK4?si=R8To0ib747QpJt3s",
  },
  {
    title: "Computer Networking",
    description: (
      <>
        Connect devices securely with
        <br />
        modern networking technologies.
      </>
    ),
    code: "B23-CAP-503",
    image: <GlobeLock size={48} strokeWidth={2.25} />,
    notes: "https://www.vssut.ac.in/lecture_notes/lecture1423905560.pdf",
    book: "https://www.cs.sjtu.edu.cn/~linghe.kong/CS339/Download/ComputerNetworking.pdf",
    video: "https://youtu.be/RY32wSQDekE?si=mpLkb1eA-XL64S6m",
  },
];
  return (
    <div>
        <h1 className=' text-2xl ml-8 text-yellow-400 mt-10 flex gap-2 'onClick={()=>navigate('/')}><MoveLeft className='m-1' color="#fcba03"/> Back</h1>
    <div className='flex flex-col justify-around grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 pt-12 pb-20'>
    {subjects.map((props,index)=>(
     <div key={index} className='flex justify-around'>
            <div className='h-55 w-88 rounded-2xl shadow-2xl bg-black  transition-all duration-300 hover:-translate-y-2 hover:shadow-amber-300 justify-center pt-7 border-1 border-yellow-600'>
        <div className='flex flex-row gap-4 justify-center'>
            <div className='h-20 w-20 rounded-full bg-amber-300 flex items-center justify-center'>{props.image}</div>
            <div><h1 className='font-bold text-slate-100'>{props.title}</h1>
                <h2 className='pt-2 text-slate-300 w-60'>{props.description}</h2>
                <h1 className='pt-3 text-yellow-400'>Code : {props.code}</h1>
                </div>
        </div>
     <div className='w-full flex justify-center'> <button className='bg-amber-400 rounded-sm text-sm h-8 w-20 mt-3 text-black'onClick={()=>navigate('/StudyElements',{ state:{title: props.title,
      code: props.code,
      notes: props.notes,
      book: props.book,
      video: props.video, from: "AllCards",} })}>Study Now</button></div>
        </div>
      </div>
    ))}
  </div></div>
);}

export default AllCards

