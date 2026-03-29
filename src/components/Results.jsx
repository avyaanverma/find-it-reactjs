import React from 'react'
import { Navigate, useParams } from 'react-router-dom'

const Results = () => {
  const { type } = useParams();
  const allowed = ['search','videos', 'photos', 'news']
  if(!allowed.includes(type)){
    return <Navigate to="/search" replace/>
  }

  return (
    <div className='p-10 text-center border-b border-t'>
        Results
    </div>
  )
}

export default Results