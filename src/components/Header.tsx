import logoSvg from "../assets/logo.svg"
import logout from "../assets/logout.svg"

export function Header() {
    return (
        <header className="w-full flex justify-between">
            <img src={logoSvg} alt="Logo" />

            <div className="flex items-center gap-3">
                <span className="text-sm font-semibold text-gray-200">Olá, Yuri</span>

                <img className="my-8 cursor-pointer hover:opacity-75 transition ease-linear" src={logout} alt="Ícone de sair" />
            </div>
        </header>
    )
}