"use client"

import { createContext, useContext, useEffect, useState } from "react"

interface AuthContextType {
  token: string | null
  setToken: (token: string | null) => void
  theme:string | null
  toggleTheme:any

}

const AuthContext = createContext<AuthContextType | null>(null)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [token, setToken] = useState<string | null>(null)
  const [theme, setTheme] = useState<string>(
    localStorage.getItem("theme") || "light"
  );
   useEffect(() => {
    if (theme === "dark") {
      document.body.classList.add("dark");
    } else {
     document.body.classList.remove("dark");
    }

    localStorage.setItem("theme", theme);
  }, [theme]);

   const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };


  useEffect(() => {
    const storedToken = localStorage.getItem("Token")
    if (storedToken){
        setToken(storedToken)
    } 
  }, [])

  return (
    <AuthContext.Provider value={{ token, setToken, theme, toggleTheme  }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider")
  }
  return context
}
