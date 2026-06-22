import { Navigate, Outlet } from "react-router-dom"
import { useAppSeletor } from "../services/helper/redux"

const PublicRoute = () => {

    const {token, role} = useAppSeletor((state)=> state.auth)
    
    if(token && (role === "admin" || role === "farmer")){
      return  <Navigate to={"/admin/dashboard"} replace/>

    }
    if(token && role === "user"){
     return   <Navigate to={"/"} replace/>
    }
  return <Outlet />
}

export default PublicRoute