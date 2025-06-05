import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Admin/Dashboard';
import AddUser from './pages/Admin/AddUser';
import UsersList from './pages/Admin/UsersList';
import UserDashboard from './pages/user/UserDashboard';
import Login from './pages/Login';
import ResetPassword from './pages/Admin/ResetPassword';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import { useContext } from 'react';
import { AdminContext } from './context/AdminContext';
import { UserContext } from './context/UserContext';
import AddClient from './pages/user/AddClient';
import Clients from './pages/user/Clients';
import Cars from './pages/user/Cars';
import Quotations from './pages/user/Quotations';
import AddInspection from './pages/user/AddInspection';
import Inspections from './pages/user/Inspections';
import QuoteView from './pages/user/QuoteView';
import AddMakeModel from './pages/Admin/AddMakeModel';

const App = () => {
  const { aToken } = useContext(AdminContext);
  const { dToken } = useContext(UserContext);
  const location = useLocation();

  // Check if current route is public (unauthenticated)
  const isPublicRoute = location.pathname.startsWith('/reset-password');

  if (!aToken && !dToken && !isPublicRoute) {
    return (
      <>
        <Login />
        <ToastContainer />
      </>
    );
  }

  return (
    <div className='bg-[#F8F9FD]'>
      <ToastContainer />
      {aToken || dToken ? <Navbar /> : null}
      <div className='flex items-start'>
        {aToken || dToken ? <Sidebar /> : null}
        <div className='flex-1 h-screen w-full overflow-x-auto overflow-y-auto'>
          <Routes>
            {/* Public route */}
            <Route path="/reset-password/:token" element={<ResetPassword />} />

            {/* Protected routes */}
            <Route path="/" element={aToken ? <Dashboard /> : <Inspections />} />
            <Route path="/admin-dashboard" element={<Dashboard />} />
            <Route path="/users-list" element={<UsersList />} />
            <Route path="/cars" element={<Cars />} />
            <Route path="/inspections" element={<Inspections />} />
            <Route path="/quotations" element={<Quotations />} />
            <Route path="/clients" element={<Clients />} />
            <Route path="/quotations/:id/view" element={<QuoteView />} />
            <Route path="/make-and-model" element={<AddMakeModel />} />
          </Routes>
        </div>
      </div>
    </div>
  );
};

export default App;
