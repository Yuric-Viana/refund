import { Outlet } from "react-router";

import logoSvg from "../assets/logo.svg"

export function AuthLayout() {
    return (
        <div className="bg-gray-400 w-screen min-h-screen px-10 md:flex md:justify-center text-gray-100 py-6">
            <main className="bg-gray-500 rounded-md p-8 flex justify-center flex-col items-center md:min-w-[462px] h-max">
                <img src={logoSvg} alt="Logo" className="my-8" />

                <Outlet />
            </main>
        </div>
    )
}