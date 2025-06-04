import { useState } from "react";
import { createContext } from "react";

export const ClientContext = createContext()

const ClientContextProvider = (props)=>{

    const backendUrl = import.meta.env.VITE_BACKEND_URL

    
  const formatDateTime = (date) => {
  const day = date.getDate();
  const month = date.toLocaleString('default', { month: 'long' }); // "May"
  const year = date.getFullYear();

  const hours = date.getHours();
  const minutes = String(date.getMinutes()).padStart(2, '0');
  const ampm = hours >= 12 ? 'PM' : 'AM';
  const formattedHour = hours % 12 || 12;

  const suffix = getDaySuffix(day);

  return `${day}${suffix} ${month} ${year} ${formattedHour}:${minutes} ${ampm}`;
}

function getDaySuffix(day) {
  if (day >= 11 && day <= 13) return 'th';
  const lastDigit = day % 10;
  switch (lastDigit) {
    case 1: return 'st';
    case 2: return 'nd';
    case 3: return 'rd';
    default: return 'th';
  }
}


    const value = {
        backendUrl,formatDateTime
    }

    return(
        <ClientContext.Provider value={value}>
            {props.children}
        </ClientContext.Provider>
    )
}

export default ClientContextProvider;