import { BrowserRouter, Route, Routes } from "react-router-dom";
import AuthRoutes from "../modules/auth/auth.routes.jsx";
export default function AppRoutes()
{
    return (
        <BrowserRouter>

        {/* Authentication Routes */}

           <Routes>
            <Route path="/*" element={<AuthRoutes/>}/>
           </Routes>
        </BrowserRouter>
    )
}