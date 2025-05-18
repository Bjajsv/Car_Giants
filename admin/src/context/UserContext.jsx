import { useState } from "react";
import { createContext } from "react";

export const UserContext = createContext()

const UserContextProvider = (props)=>{

    const backendUrl = import.meta.env.VITE_BACKEND_URL
    const [dToken, setDToken] = useState(localStorage.getItem('dToken')? localStorage.getItem('dToken'):'')
  
    const value = {
        dToken,setDToken,backendUrl
    }

    return(
        <UserContext.Provider value={value}>
            {props.children}
        </UserContext.Provider>
    )
}

export default UserContextProvider