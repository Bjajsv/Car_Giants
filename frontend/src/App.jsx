import React from 'react'
import { Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import CompletePage from './pages/CompletePage';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';


const App = () => {
  return (
    <>
      <ToastContainer />
      <Routes>
        <Route  path='/:id' element={<HomePage />}/>
        <Route  path='*' element={<div>NOT FOUND</div>}/>
      </Routes>
    </>
  )
}

export default App
