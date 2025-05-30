import { useState } from "react";
import { createContext } from "react";

export const ClientContext = createContext()

const ClientContextProvider = (props)=>{

    const backendUrl = import.meta.env.VITE_BACKEND_URL
    const value = {
        backendUrl
    }

    return(
        <ClientContext.Provider value={value}>
            {props.children}
        </ClientContext.Provider>
    )
}

export default ClientContextProvider;