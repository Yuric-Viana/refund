import { useActionState } from "react"

import { Input } from "../components/Input"
import { Button } from "../components/Button"

import { api } from "../services/api"
import { AxiosError } from "axios"

import { z, ZodError } from "zod"

import { useAuth } from "../hooks/useAuth"

const signInSchema = z.object({
    email: z.string().email({ message: "O e-mail e/ou senha estão iconrretos." }),
    password: z.string().trim().min(6, { message: "O e-mail e/ou senha estão iconrretos." }),
})

export function SignIn() {
    const [state, formAction, isLoading] = useActionState(signIn, null)

    const auth = useAuth()

    async function signIn(prevState: any, formData: FormData) {
        try {
            const data = signInSchema.parse({
                email: formData.get("email"),
                password: formData.get("password"),
            })

            const response = await api.post("/sessions", data)

            auth.save(response.data)


        } catch (error) {
            if (error instanceof ZodError) {
                return { message: error.issues[0].message }
            }

            if (error instanceof AxiosError) {
                return { message: error.response?.data.message }
            }

            return { message: "Erro ao tentar entrar na aplicação. Tente novamente mais tarde." }
        }
    }

    return (
        <form className="w-full flex flex-col gap-4" action={formAction}>
            <Input name="email" legend="E-mail" placeholder="seu@email.com" />

            <Input name="password" type="password" placeholder="123456" legend="Senha" />

            {
                <span className="text-red-600 text-sm text-center my-4">
                    {state?.message}
                </span>
            }

            <Button type="submit" isLoading={isLoading}>Entrar</Button>


            <a
                href="/signup"
                className="font-semibold text-gray-100 mt-10 mb-4 text-sm text-center hover:text-green-800 transition ease-linear"
            >
                Criar conta
            </a>
        </form >
    )
}