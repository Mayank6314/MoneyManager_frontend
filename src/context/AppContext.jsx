// import { Children, createContext, useState } from "react";

// export const AppContext = createContext();

// export const AppContextProvider = ({ children }) => {

//     const [user, setUser] = useState(null);

//     const clearUser = () => {
//         setUser(null);
//     }

//     const contextValue = {
//         user,
//         setUser,
//         clearUser
//     }

//     return (
//         <AppContext.Provider value={contextValue}>
//             {children}
//         </AppContext.Provider>
//     )
// }


import { createContext, useState, useEffect } from "react";
import axiosConfig from "../util/axiosConfig.jsx";
import { API_ENDPOINTS } from "../util/apiEndpoints.js";

export const AppContext = createContext();

export const AppContextProvider = ({ children }) => {
    const [user, setUser] = useState(null);

    useEffect(() => {
        const token = localStorage.getItem("token");
        if (token) {
            axiosConfig.get(API_ENDPOINTS.GET_USER_INFO)
                .then(res => setUser(res.data.user))
                .catch(() => localStorage.removeItem("token"));
        }
    }, []);

    const clearUser = () => {
        setUser(null);
        localStorage.removeItem("token");
    };

    return (
        <AppContext.Provider value={{ user, setUser, clearUser }}>
            {children}
        </AppContext.Provider>
    );
};