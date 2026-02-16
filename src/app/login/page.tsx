'use client'
import React,{ReactHTMLElement, useState} from 'react'
// import { setToken } from '@/lib/auth';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/Context/AuthContext';

function Login() {
  
    const[email,setEmail] = useState("")
    const[password,setPassword] = useState("")
    const router = useRouter()
    const{setToken} = useAuth()


     const handleLogin = (e:React.ChangeEvent) => {
        e.preventDefault()
        const token = "authToken"
        localStorage.setItem("Token", token)
          setToken(token);
    router.push("/");
  };
   

   
    return (
        <div className='min-h-screen flex items-center justify-center bg-black text-white px-4'>
            <div className='w-full max-w-md border-2 border-white rounded-2xl p-8 shadow-lg bg-gray-900'>
                <h1 className='text-2xl font-semibold text-center mb-6'>Login</h1>
                <form className='space-y-6' onSubmit={handleLogin}>
                    <div>
                        <label className='block mb-1 font-medium'>Email</label>
                        <input type="text" value={email} placeholder='Enter your email' className='w-full border-b border-white py-2 px-1 bg-gray-900 text-white outline-none placeholder-gray-400' onChange={(e)=>setEmail(e.target.value)}/>
                    </div>
                    <div>
                        <label className='block mb-1 font-medium'>Password</label>
                        <input type="password" value={password} placeholder='Enter your password' className='w-full border-b border-white py-2 px-1 bg-gray-900 text-white outline-none placeholder-gray-400' onChange={(e)=>setPassword(e.target.value)}/>
                    </div>
                    {/* <p className='text-sm text-center mt-1' onClick={()=>router.push('/register')}>Don't have an account ? <span className='text-blue-400 cursor-pointer'>Register</span></p> */}

                    <button className='w-full py-2 px-4 bg-white text-black font-semibold rounded-lg hover:bg-gray-200 transition-colors'>Login</button>

                </form>
            </div>
        </div>
    )
}

export default Login