import React from 'react'

const LectureCard = (props) => {
    const vid=[
        {
        image:"https://img.youtube.com/vi/irqbmMNs2Bo/hqdefault.jpg",
        txt:'Complete C Language Course: Beginner to Advanced ',
        url:'https://youtu.be/irqbmMNs2Bo?si=ijLt97wK8v1gyA6-'
    },
     {
        image:"https://img.youtube.com/vi/ZzRT6pyROz4/hqdefault.jpg",
        txt:'C++ Full Tutorial in One Shot Video',
        url:'https://youtu.be/ZzRT6pyROz4?si=zgLGWtTab7I4KNMf'
    },
     {
        image:"https://img.youtube.com/vi/32DLasxoOiM/hqdefault.jpg",
        txt:'Java Programming for Beginners – Full Course',
        url:'https://youtu.be/32DLasxoOiM?si=ZIJcIiJB7n1sADBi'
    },
     {
        image:"https://img.youtube.com/vi/UrsmFxEIp5k/hqdefault.jpg",
        txt:'Complete Python Course: Beginner to Advanced ',
        url:'https://youtu.be/UrsmFxEIp5k?si=U713TNkByHL89Sye'
    },
     {
        image:"https://img.youtube.com/vi/hCrO_cR7kno/hqdefault.jpg",
        txt:'DSA Full Course with Practical in 9 Hours',
        url:'https://youtu.be/hCrO_cR7kno?si=DLjCdPKZg4c1ObBN'
    },
     {
        image:"https://img.youtube.com/vi/RY32wSQDekE/hqdefault.jpg",
        txt:'Computer Networking Full Course ',
        url:'https://youtu.be/RY32wSQDekE?si=mpLkb1eA-XL64S6m'
    },
     {
        image:"https://img.youtube.com/vi/yE6tIle64tU/hqdefault.jpg",
        txt:'SQL Tutorial for Beginners (Complete Course using MySQL)',
        url:'https://youtu.be/yE6tIle64tU?si=Kte6xTvW_2DO6GMV'
    },
     {
        image:"https://img.youtube.com/vi/vfaRzV3P92o/hqdefault.jpg",
        txt:'Backend Development FULL Course - In 6 Hours',
        url:'https://youtu.be/vfaRzV3P92o?si=5aIyD19oWm6elzQn'
    },
]
  return (
    <div className='flex flex-row justify-evenly grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-4 mt-5'>
    {vid.map((props,idx)=>(
    <div key={idx}>
      <div className='h-75 w-70 bg-black rounded-2xl border-1 border-yellow-400  transition-all duration-300 hover:-translate-y-2  hover:shadow-amber-300 shadow-2xl overflow-hidden flex flex-col items-center mt- mb-6'>
        <div className='object-contain overflow-hidden h-full m-3 mt-5 mb-3'>
            <img src={props.image} className='h-full'/>
        </div>
        <h1 className='text-slate-300 m-3'>{props.txt}</h1>
            <button className= 'rounded-sm text-sm h-12 w-20 mt-3 bg-amber-400 text-black border-1 mb-2' onClick={()=>window.open(props.url,"_blank")}>Play Now</button>
      </div>
    </div>))}</div>
  )
}

export default LectureCard
