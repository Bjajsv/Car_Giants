import React from 'react'
import TopNavbar from './components/TopNavbar'
import BottomNavbar from './components/BottomNavbar'
import InspectionReport from './components/InspectionReport'

const App = () => {
  return (
    <div className='app'>
      <TopNavbar/>
      <InspectionReport />
      <BottomNavbar/>
    </div>
  )
}

export default App
