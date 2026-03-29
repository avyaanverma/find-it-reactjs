import React from 'react'

const Search = () => {
  return (
    <div className='my-4 bg-[#1b1b1f] h-12 text-white p-5 rounded-xl w-1/3 flex justify-center items-center'>
      <span className='text-right'>🔎</span>
      <input className='mx-4 p-2 w-full outline-none border-none' type="text" placeholder='Ask Anything Find Anything.....' />
    </div>
  )
}

export default Search