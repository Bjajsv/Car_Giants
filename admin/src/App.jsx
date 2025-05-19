import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import Dashboard from './pages/Admin/Dashboard'
import AddUser from './pages/Admin/AddUser'
import UsersList from './pages/Admin/UsersList'
import UserDashboard from './pages/user/UserDashboard'
import Login from './pages/Login'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Routes, Route } from 'react-router-dom';
import AddCar from './pages/user/AddCar'
import Inspection from './pages/user/Inspection'
import Quotation from './pages/user/Quotation'
import { useContext } from 'react'
import { AdminContext } from './context/AdminContext'
import { UserContext } from './context/UserContext'
import AddClient from './pages/user/AddClient'
import Clients from './pages/user/Clients'

const App = () => {

  const {aToken} = useContext(AdminContext);
  const {dToken} = useContext(UserContext);



  return aToken || dToken ? (
    <div className='bg-[#F8F9FD]'>
      <ToastContainer/>
      <Navbar />
      <div className='flex items-start'>

        <Sidebar />
        <Routes>
          {/*Admin Route*/}
          <Route path='/' element={<></>} />
          <Route path='/admin-dashboard' element={<Dashboard />} />
          <Route path='/add-user' element={<AddUser />} />
          <Route path='/users-list' element={<UsersList />} />

          {/*User Route*/}

          <Route path='/user-dashboard' element={<UserDashboard/>} />
          <Route path='/add-client' element={<AddClient/>} />
          <Route path='/add-car' element={<AddCar />} />
          <Route path='/do-inspection' element={<Inspection />} />
          <Route path='/quotations' element={<Quotation />} />
          <Route path='/clients' element={<Clients />} />
        </Routes>
      </div>
    </div>
  ) : (
    <>
      <Login />
       <ToastContainer/>
    </>
  )
}

export default App
