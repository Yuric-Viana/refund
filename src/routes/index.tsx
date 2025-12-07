import { BrowserRouter } from "react-router";

import { AuthRoute } from "./auth-routes";

export function Routes() {
    return (
        <BrowserRouter>
            <AuthRoute />
        </BrowserRouter>
    )
}