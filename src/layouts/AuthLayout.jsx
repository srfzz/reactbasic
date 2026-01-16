import React from "react";
import { Outlet } from "react-router-dom";
export default function AuthLayout()
{
    return(
        <div>
            <h2>Authentication Module</h2>
            <div>
               <Outlet />
            </div>
        </div>
    )
}
 

