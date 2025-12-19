import { BrowserRouter } from "react-router";

import { AuthRoute } from "./AuthRoutes";
import { ManagerRoutes } from "./ManagerRoutes";
import { EmployeeRoutes } from "./EmployeeRoutes";
import { Loading } from "../components/Loading";

const session = {
    user: {
        role: "manager"
    }
}

const isLoading = false

export function Routes() {
    function Routes() {
        switch (session.user.role) {
            case "manager":
                return <ManagerRoutes />
            case "employee":
                return <EmployeeRoutes />
            default:
                return <AuthRoute />
        }
    }

    if (isLoading) {
        return <Loading />
    }

    return (
        <BrowserRouter>
            <Routes />
        </BrowserRouter>
    )
}