import React, { useEffect, useState } from 'react'
import {Link} from 'react-router-dom'
import Search from './Search'


const Navbar = ({theme, setTheme}) => {
  const [time, setTime] = useState(new Date());
  const hours = time.getHours();
  const minutes = time.getMinutes();
  const period = hours >= 12 ? "PM" : "AM";

  const formattedHours = hours % 12 || 12;
  const formattedMinutes = minutes.toString().padStart(2, '0');

  useEffect(()=>{
    const timer = setInterval(()=>{
      setTime(new Date());
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className=' p-5  text-black bg-olive-200 flex flex-wrap justify-center items-center  dark:text-white dark:bg-olive-800'>
        <div className='flex justify-between items-center w-screen'>
          <Link to="/">
            <p className='text-4xl font-semibold flex justify-between gap-2'>
                {formattedHours}:{formattedMinutes} <span className='text-lg'>{period}</span>
            </p>
          </Link>
          <h1 className='font-semibold text-3xl'>Find-It</h1>
          <button className='cursor-pointer  p-2 px-4 rounded-2xl bg-gray-600 text-white' onClick={()=>{
            setTheme((prev)=>!prev)
          }}>
            {theme ? "🌞" : "🌚"}
          </button>
        </div>
          <Search/>
    </div>
  )
}

export default Navbar