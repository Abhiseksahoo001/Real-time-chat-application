import React,{createContext,useState,useContext,  } from 'react'
import Cookie from 'js-cookie'

// eslint-disable-next-line react-refresh/only-export-components
export const AuthContext = createContext();
 
 export const AuthProvider=({children})=>{
 
  const initialUserState=Cookie.get('token') || localStorage.getItem('chatAppUser') || null;
  
  
  //parse the user data and srore in  state
  const [authUser,setAuthUser]=useState(initialUserState ? JSON.parse(initialUserState):null);
 
  


  return (
    <AuthContext.Provider value={{authUser,setAuthUser}}>
        {children}
    </AuthContext.Provider>
  );
};
  


// eslint-disable-next-line react-refresh/only-export-components
export const useAuth=()=>useContext(AuthContext);


