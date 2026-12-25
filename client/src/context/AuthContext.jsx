import { createContext, useContext, useState, useEffect } from "react";


const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [accessToken, setAccessToken] = useState(null);
    const [isLoading, setIsLoading] = useState();


    async function verifySession() {

        try{ const res=await axios.post("/rot-token");

            setUser(res.data.user);
            setAccessToken(res.data.accessToken)



        }catch(err){
            setUser(null);
            setAccessToken(null)

        }finally{
            setIsLoading(false)
        }
        
    }

    useEffect(()=>(verifySession()),[])

    const login = (userData, token) => {
        setUser(userData)
        setAccessToken(token)
    }
    const logout = () => {
        setUser(null)
        setAccessToken(null)
    }
    return (
        <AuthContext.Provider value={{ user, accessToken, setAccessToken, login, logout,isLoading }}>
            {children}
        </AuthContext.Provider>
    )

}

export function useAuth() {

    return useContext(AuthContext)
}