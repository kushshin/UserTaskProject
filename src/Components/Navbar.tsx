"use client"
import React, { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter } from 'next/navigation'
import { useAuth } from "@/Context/AuthContext"




function Navbar() {
  const { token, setToken, theme, toggleTheme } = useAuth()
  const router = useRouter()



  // if (loading) return null

  return (
    <div>
      <div className="h-20 flex px-32 justify-between items-center gap-4 dark:bg-black dark:text-white">
        <div>
          <img src="../imgs/logo.png" alt="" className="w-[131px] h-[34px]" />
        </div>
        <div className="flex gap-4 items-center">
          <div
            onClick={toggleTheme}
            className="px-4 py-2 bg-black text-white rounded cursor-pointer"
          >
            {theme === "light" ? "🌙" : "☀️"}

          </div>
          <Link href="/">Home</Link>
         <Link href="/dashboard">DashBoard</Link> 
          {token ? <button onClick={() => {
            localStorage.removeItem("Token")
            setToken(null)
            router.replace("/")
          }}>Logout</button> : <Link href="/login">Login</Link>}
        </div>
      </div>

    </div>
  )
}

export default Navbar