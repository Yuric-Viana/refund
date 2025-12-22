import { BrowserRouter } from "react-router";

import { useAuth } from "../hooks/useAuth";

import { AuthRoute } from "./AuthRoutes";
import { ManagerRoutes } from "./ManagerRoutes";
import { EmployeeRoutes } from "./EmployeeRoutes";
import { Loading } from "../components/Loading";

export function Routes() {
    const { session, isLoading } = useAuth();    

    function Routes() {
        switch (session?.user.role) {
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