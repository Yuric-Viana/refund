import { useState } from "react"

import { Controller, useForm } from "react-hook-form"
import { Input } from "../components/Input"
import { Button } from "../components/Button"

import { yupResolver } from "@hookform/resolvers/yup"
import * as yup from "yup"

type FormData = {
    email: string
    password: string
}

const schema = yup.object({
    email: yup.string().email("Insira um e-mail válido.").required(),
    password: yup.string().required()
})

export function SignIn() {
    const [isLoading, setIsLoading] = useState(false)

    const { control, handleSubmit } = useForm<FormData>({
        defaultValues: {
            email: "",
            password: ""
        },
        resolver: yupResolver(schema)
    })

    function onSubmit(data: FormData) {
        console.log(data.email, data.password);
    }

    return (
        <form className="w-full flex flex-col gap-4" onSubmit={handleSubmit(onSubmit)}>
            <Controller
                name="email"
                control={control}
                render={({ field }) => <Input legend="E-mail" placeholder="seu@email.com" {...field} />}
            />

            <Controller
                name="password"
                control={control}
                render={({ field }) => <Input type="password" placeholder="123456" legend="Senha" {...field} />}
            />

            <Button type="submit" isLoading={isLoading} >Entrar</Button>

            <a
                href="/signup"
                className="font-semibold text-gray-100 mt-10 mb-4 text-sm text-center hover:text-green-800 transition ease-linear"
            >Criar conta</a>
        </form>
    )
}