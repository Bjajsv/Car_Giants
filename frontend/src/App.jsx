import React from 'react'
import { Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import CompletePage from './pages/CompletePage';


const App = () => {
  return (
    <>
      <Routes>
        <Route  path='/:id' element={<HomePage />}/>
        <Route  path='/:id/complete-page' element={<CompletePage />}/>
        <Route  path='*' element={<div>NOT FOUND</div>}/>
      </Routes>
    </>
  )
}

export default App
