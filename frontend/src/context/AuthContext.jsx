import React, {
    createContext,
    useState
} from "react";


// CREATE CONTEXT
const AuthContext =
    createContext(null);


// PROVIDER
export const AuthProvider = ({
    children
}) => {

    // USER STATE
    const [user, setUser] = useState(() => {
        const storedUser =
            localStorage.getItem("user");

        return storedUser ? JSON.parse(storedUser) : null;
    });


    // LOGIN FUNCTION
    const login = (
        userData,
        token
    ) => {

        localStorage.setItem(
            "user",
            JSON.stringify(userData)
        );

        localStorage.setItem(
            "token",
            token
        );

        setUser(userData);
    };


    // LOGOUT FUNCTION
    const logout = () => {

        localStorage.removeItem("user");

        localStorage.removeItem("token");

        setUser(null);
    };


    // RETURN
    return (

        <AuthContext.Provider
            value={{
                user,
                login,
                logout
            }}
        >

            {children}

        </AuthContext.Provider>
    );
};