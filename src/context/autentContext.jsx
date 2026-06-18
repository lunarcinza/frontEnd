import { createContext, useState } from "react";

export const autentContext = createContext();

export function AutentProvider({ children }) {
const [user, setUser] = useState(null);

const login = (userData) => {
    setUser(userData);
};

const logout = () => {
    setUser(null);
};

return (
    <autentContext.Provider
        value={{
            user,
            login,
            logout
        }}
    >
        {children}
    </autentContext.Provider>
);

}
