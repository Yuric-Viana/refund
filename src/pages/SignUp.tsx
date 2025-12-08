import { useState } from "react"

import { Controller, useForm } from "react-hook-form"
import { Input } from "../components/Input"
import { Button } from "../components/Button"

import { yupResolver } from "@hookform/resolvers/yup"
import * as yup from "yup"

type FormData = {
    email: string
    password: string
    name: string
}

const schema = yup.object({
    email: yup.string().email("Insira um e-mail válido.").required(),
    password: yup.string().required(),
    name: yup.string().min(3, "Nome é obrigatório").required()
})

export function SignUp() {
    const [isLoading, setIsLoading] = useState(false)

    const { control, handleSubmit } = useForm<FormData>({
        defaultValues: {
            email: "",
            password: "",
            name: ""
        },
        resolver: yupResolver(schema)
    })

    function onSubmit(data: FormData) {
        console.log(data);
    }

    return (
        <form className="w-full flex flex-col gap-4" onSubmit={handleSubmit(onSubmit)}>
            <Controller
                name="name"
                control={control}
                render={({ field }) => <Input legend="Nome" placeholder="User" {...field} />}
            />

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

            <Controller
                name="password"
                control={control}
                render={({ field }) => <Input type="password" placeholder="123456" legend="Confirme a senha" {...field} />}
            />

            <Button type="submit" isLoading={isLoading} >Cadastrar</Button>

            <a
                href="/"
                className="font-semibold text-gray-100 mt-10 mb-4 text-sm text-center hover:text-green-800 transition ease-linear"
            >Já tenho uma conta</a>
        </form>
    )
}