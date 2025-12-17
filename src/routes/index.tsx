import { BrowserRouter } from "react-router";

import { AuthRoute } from "./AuthRoutes";
import { EmployeeRoutes } from "./EmployeeRoutes";

export function Routes() {
    return (
        <BrowserRouter>
            <EmployeeRoutes />
        </BrowserRouter>
    )
}