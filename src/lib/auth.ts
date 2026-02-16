
export const setToken =(token:string)=>{
localStorage.setItem("Token",token)
}
export const getToken =()=>{
    if(typeof window === "undefined") return null;
return localStorage.getItem("Token")
}

export const logout=()=>{
    localStorage.removeItem("Token")
}