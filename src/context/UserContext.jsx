import { createContext, useContext, useState } from "react";

const UserContext = createContext();

export function UserProvider({ children }) {
  const [userName, setUserName] = useState(
    () => localStorage.getItem("studyhub-username") || ""
  );

  const saveName = (name) => {
    localStorage.setItem("studyhub-username", name);
    setUserName(name);
  };

  return (
    <UserContext.Provider value={{ userName, saveName }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  return useContext(UserContext);
}