import React from 'react'
import { Routes, Route, Navigate  } from 'react-router-dom'
import Results from './Results'

const AppRoutes = () => {
  return (
    <div>
      <Routes>
        <Route path='/' element={<Navigate to="/search" replace/>} />
        <Route path='/:type' element={<Results/>}/>
      </Routes>
    </div>
  )
}

export default AppRoutes