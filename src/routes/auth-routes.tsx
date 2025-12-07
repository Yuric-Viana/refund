import { Routes, Route } from "react-router";

import { SignIn } from "../pages/SignIn";

export function AuthRoute() {
    return (
        <Routes>
            <Route path="/" element={<SignIn />} />
        </Routes>
    )
}