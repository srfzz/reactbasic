import { Navigate, Route,Routes } from "react-router-dom"
import Login from "./pages/Login"
import Register from "./pages/Register"
import ForgetPassword from "./pages/ForgetPassword"
import AuthLayout from "../../layouts/AuthLayout"
export default function AuthRoutes()
{
    return(
        <Routes>
            <Route element={<AuthLayout />}>
                <Route path="/" element={<Login/>}/>
                <Route path="login" element={<Navigate to="/" replace/>}/>  
                <Route path="register" element={<Register/>}/>
                <Route path="forget-password" element={<ForgetPassword/>}/>
            </Route>
        </Routes>
    )
}

