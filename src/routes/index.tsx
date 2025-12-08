import { BrowserRouter } from "react-router";

import { AuthRoute } from "./AuthRoutes";

export function Routes() {
    return (
        <BrowserRouter>
            <AuthRoute />
        </BrowserRouter>
    )
}