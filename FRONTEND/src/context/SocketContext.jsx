import { createContext, useContext, useState, useEffect } from "react";
import { useAuth } from './Authprovider';
import { io } from "socket.io-client";

const SocketContext = createContext();

export const SocketProvider = ({ children }) => {
  const [socket, setSocket] = useState(null);
  const [onlineUser, setOnlineUser] = useState([]);
  const { authUser } = useAuth();

  useEffect(() => {
    if (authUser) {
      const newSocket = io("http://localhost:4000", {
        query: { userId: authUser.user._id },
        withCredentials: true
      });

      setSocket(newSocket);

      newSocket.on("getOnlineUser", (users) => {
        setOnlineUser(users);
      });

      // Cleanup on unmount or when authUser changes
      return () => {
        newSocket.disconnect();
      };
    } else {
      // If authUser becomes null (logout), disconnect existing socket
      if (socket) {
        socket.disconnect();
        setSocket(null);
        setOnlineUser([]);
      }
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  },[authUser]);

  return (
    <SocketContext.Provider value={{ socket, onlineUser }}>
      {children}
    </SocketContext.Provider>
  );
};

// Hook to use SocketContext
// eslint-disable-next-line react-refresh/only-export-components
export const useSocketContext = () => useContext(SocketContext);
