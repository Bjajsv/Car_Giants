import TopNavbar from '../components/TopNavbar'
import BottomNavbar from '../components/BottomNavbar'
import InspectionReport from '../components/InspectionReport'


const HomePage = () => {
  return (
    <div className='flex flex-col h-screen overflow-hidden'>
      <TopNavbar/>
      <InspectionReport />
      <BottomNavbar/>
    </div>
  )
}

export default HomePage
