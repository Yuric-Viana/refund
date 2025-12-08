import { Outlet } from "react-router";

import logoSvg from "../assets/logo.svg"

export function AuthLayout() {
    return (
        <div className="bg-gray-400 w-screen h-screen flex justify-center items-center text-gray-100">
            <main className="bg-gray-500 rounded-md p-[2rem] flex justify-center flex-col items-center md:min-w-[462px]">
                <img src={logoSvg} alt="Logo" className="my-8" />

                <Outlet />
            </main>
        </div>
    )
}