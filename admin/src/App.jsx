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


import { useContext } from 'react'
import { AdminContext } from './context/AdminContext'
import { UserContext } from './context/UserContext'
import AddClient from './pages/user/AddClient'
import Clients from './pages/user/Clients'
import Cars from './pages/user/Cars'
import Quotations from './pages/user/Quotations'
import AddInspection from './pages/user/AddInspection'
import Inspections from './pages/user/Inspections'
import QuoteView from './pages/user/QuoteView'
import AddMakeModel from './pages/Admin/AddMakeModel'

const App = () => {

  const { aToken } = useContext(AdminContext);
  const { dToken } = useContext(UserContext);



  return aToken || dToken ? (
    <div className='bg-[#F8F9FD]'>
      <ToastContainer />
      <Navbar />
      <div className='flex items-start'>

        <Sidebar />
        <div className='flex-1 overflow-auto'>
          <Routes>
            {/*Admin Route*/}


            <Route
              path="/"
              element={
                aToken ? (
                  <Dashboard />
                ) : dToken ? (
                  <UserDashboard />
                ) : (
                  <>
                    <Login />
                    <ToastContainer />
                  </>
                )
              }
            />
            <Route path='/admin-dashboard' element={<Dashboard />} />
            <Route path='/users-list' element={<UsersList />} />

            {/*User Route*/}
            <Route path='/cars' element={<Cars />} />
            <Route path='/inspections' element={<Inspections />} />
            <Route path='/quotations' element={<Quotations />} />
            <Route path='/clients' element={<Clients />} />
            <Route path="/quotations/:id/view" element={<QuoteView />} />
            <Route path='/make-and-model' element={<AddMakeModel />} />

          </Routes>
        </div>

      </div>
    </div>
  ) : (
    <>
      <Login />
      <ToastContainer />
    </>
  )
}

export default App
