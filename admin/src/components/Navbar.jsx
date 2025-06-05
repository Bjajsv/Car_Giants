import { useContext } from 'react'
import { AdminContext } from '../context/AdminContext'
import { useNavigate } from 'react-router-dom'
import { UserContext } from '../context/UserContext';

const Navbar = () => {

    const {aToken, setAToken} = useContext(AdminContext);
    const {dToken, setDToken} = useContext(UserContext);

    const navigate = useNavigate();

    const logout =  () => {
        navigate('/')
        aToken && setAToken('');
        aToken && localStorage.removeItem('aToken')
        dToken && setDToken('');
        dToken && localStorage.removeItem('dToken')
    }


    return (
        <div  className='fixed top-0 z-50'>
            <div className='flex justify-between items-center px-4 sm:px-10 py-3 border-b bg-white'>
                <div className='flex items-center gap-2 text-xs'>
                    <img className='w-[200px] h-auto cursor-pointer ' src='/alpha-logo.svg' alt="alphacargiants-logo" />
                    <p className='border px-2.5 py-0.5 rounded-full border-gray-500 text-gray-600'>{aToken ? 'Admin' : 'User'}</p>
                </div>
                <button onClick={logout}   className='bg-red-600 text-white text-sm px-10 py-2 rounded-full cursor-pointer'>Logout</button>
            </div>

        </div>
    )
}

export default Navbar
