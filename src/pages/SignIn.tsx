import { Input } from "../components/Input"
import { Button } from "../components/Button"

export function SignIn() {
    return (
        <form className="w-full flex flex-col gap-4 ">
            <Input legend="E-mail" placeholder="seu@email.com" />

            <Input type="password" placeholder="123456" legend="Senha" />

            <Button>Entrar</Button>
        </form>
    )
}