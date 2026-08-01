import React from 'react'
import { BookOpenText,NotebookPen,MonitorPlay,BookSearch,MoveLeft} from 'lucide-react'
import { useLocation, useNavigate } from "react-router-dom";
const StudyElements = () => {
    const { state } = useLocation();
    const navigate=useNavigate();
    const handleBack = () => {
  if (state?.from === "SubjectBox") {
    navigate("/");
  } else {
    navigate("/AllCards");
  }
};
  return (
    <div className='bg-black flex flex-col pt-10 content-center min-h-screen pb-10'>
       <div className='flex items-center'><h1 className='text-[18px] md:text-2xl ml-8 text-yellow-400 flex gap-2 'onClick={handleBack}><MoveLeft className='' color="#fcba03"/> Back</h1></div>
        <div className='h-60 w-[90%] m-auto bg-black border-2 rounded-2xl flex flex-col items-center justify-center'>
             <div className='h-20 w-20 rounded-full bg-amber-300 flex items-center justify-center mb-4'><BookSearch size={52} /></div>
          <h1 className='text-yellow-400 text-4xl text-center font-bold mb-4'>{state.title}</h1>
          <h1 className='text-white'>Your study matrial in one place</h1>
        </div>
        <div className='w-full grid grid-cols-1 md:grid-cols-3 gap-6 mt-10 px-4'>
            <div className='h-70 w-full max-w-sm mx-auto bg-black border-2 rounded-2xl border-yellow-600 flex flex-col justify-center items-center'>
                <div className='h-20 w-20 rounded-full bg-yellow-400 flex items-center justify-center'><NotebookPen size={48} /></div>
                <h1 className='text-white text-2xl'>Notes</h1>
                <h2 className='text-white'>Read and Download <br/>PDF Notes</h2>
                <button className='bg-amber-400 rounded-sm text-sm h-8 w-20 mt-3 text-black'onClick={() => window.open(state.notes)}>Open</button>
            </div>

              <div className='h-70 w-full max-w-sm mx-auto bg-black border-2 rounded-2xl border-yellow-600 flex flex-col justify-center items-center'>
                <div className='h-20 w-20 rounded-full bg-yellow-400 flex items-center justify-center'><BookOpenText size={48} /></div>
                <h1 className='text-white text-2xl'>Books</h1>
                <h2 className='text-white'>Find refrence books <br/> and study matrial</h2>
                <button className='bg-amber-400 rounded-sm text-sm h-8 w-20 mt-3 text-black'onClick={() => window.open(state.book)}>Open</button>
            </div>

            <div className='h-70 w-full max-w-sm mx-auto bg-black border-2 rounded-2xl border-yellow-600 flex flex-col justify-center items-center'>
                <div className='h-20 w-20 rounded-full bg-yellow-400 flex items-center justify-center'><MonitorPlay size={48} /></div>
                <h1 className='text-white text-2xl'>Video Lecture</h1>
                <h2 className='text-white'>Watch topic-wise <br/>video lectures</h2>
                <button className='bg-amber-400 rounded-sm text-sm h-8 w-20 mt-3 text-black'onClick={() => window.open(state.video)}>Open</button>
            </div>
        </div>
      
    </div>
  )
}

export default StudyElements
