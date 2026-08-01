import React from 'react'
import Navbar from './Navbar'
import Home from './Pages/Home'
import Notes from './Pages/Notes'
import Lecture from './Pages/Lecture'
import About from './Pages/About'
import Contact from './Pages/Contact'
import AllCards from "./AllCards";
import StudyElements from './Pages/StudyElements'

import { Routes,Route } from 'react-router-dom'
const App = () => {


  return (
    <div className='bg-black pt-16'>
      <Navbar/>
      <Routes>
          <Route path="/StudyElements" element={<StudyElements />} />
         <Route path="/AllCards" element={<AllCards />} />
        <Route path='/' element={<Home/>}/>
        <Route path='/Notes' element={<Notes/>}/>
        <Route path='/Lecture' element={<Lecture/>}/>
        <Route path='/About' element={<About/>}/>
        <Route path='/Contact' element={<Contact/>}/>
        
      </Routes>
    </div>
      
  )
}

export default App


