import React from 'react'
import Banner from '../Banner'
import SubjectBox from '../SubjectBox'
import Tools from '../Tools'
import Footer from '../Footer'
const Home = () => {
  return (
    <div className= 'bg-black w-full overflow-x-hidden'>
      <Banner/>
      <h1 className='font-bold text-2xl ml-7 mt-3 mb-3  text-slate-300'>Explore Subjects</h1>
      <SubjectBox/> 
      <h1 className='font-bold text-2xl ml-7 mt-3 mb-3  text-slate-300'>Quick Access</h1>    
      <Tools/>
      <Footer/>
    </div>
      
  )
}

export default Home



