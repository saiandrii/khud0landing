import React, { createContext, useState } from "react";
const KhudoContext = createContext();
const AppProvider = ({ children }) => {
  const [projects, setProjects] = useState(false);
  const [mainCoord, setMainCoord] = useState(null);

  return (
    <KhudoContext.Provider
      value={{
        projects,
        setProjects,
        mainCoord,
        setMainCoord,
      }}
    >
      {children}
    </KhudoContext.Provider>
  );
};

export { KhudoContext, AppProvider };
