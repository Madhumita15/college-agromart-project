import { useAppSeletor } from "../../services/helper/redux"
import AdminDashboard from "../../components/AdminDashboard"
import FarmerDashboard from "../../components/FarmerDashboard"


const Dashboard = () => {
  const {token, role} = useAppSeletor((state)=>  state.auth)
  return token && role === "admin" ? <AdminDashboard /> : <FarmerDashboard />
}

export default Dashboard