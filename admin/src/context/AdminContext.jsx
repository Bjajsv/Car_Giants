import { createContext, useState } from "react";
import { format } from 'date-fns';

export const AdminContext = createContext()

const AdminContextProvider = (props) => {
    const [aToken, setAToken] = useState(localStorage.getItem('aToken') ? localStorage.getItem('aToken') : '');
    const backendUrl = import.meta.env.VITE_BACKEND_URL;
    const frontendUrl = import.meta.env.VITE_FRONTEND_URL;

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


    const formatWithOrdinal = (dateString) => {
        const date = new Date(dateString);
        const day = date.getDate();

        const ordinal = (d) => {
            if (d > 3 && d < 21) return 'th';
            switch (d % 10) {
                case 1: return 'st';
                case 2: return 'nd';
                case 3: return 'rd';
                default: return 'th';
            }
        };

        return `${day}${ordinal(day)} ${format(date, 'MMMM yyyy hh:mm a')}`;
    };


    const value = {
        aToken, setAToken, backendUrl,frontendUrl, formatWithOrdinal, formatDateTime
    }

    return (
        <AdminContext.Provider value={value}>
            {props.children}
        </AdminContext.Provider>
    )
}

export default AdminContextProvider