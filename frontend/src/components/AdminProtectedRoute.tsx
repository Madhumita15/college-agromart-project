
import { Navigate, Outlet } from "react-router-dom"
import { useAppSeletor } from "../services/helper/redux"



const AdminProtectedRoute = () => {
    const {token, role} = useAppSeletor((state)=> state.auth)
   

    if(!token){
       return <Navigate  to={"/login"} replace/>

    }
    if(role !== "admin" && role !== "farmer"){
      return <Navigate to={"/"} replace/>
    }

    
  return <Outlet />
}

export default AdminProtectedRoute