import { Controller, useForm } from "react-hook-form"
import { Input } from "../components/Input"
import { Button } from "../components/Button"

import { yupResolver } from "@hookform/resolvers/yup"
import * as yup from "yup"

import { useNavigate } from "react-router"

import { useState } from "react"

import { AxiosError } from "axios"

import { api } from "../services/api"

type FormData = {
    email: string
    name: string
    password: string
    passwordConfirm: string
}

const signUpSchema = yup.object({
    email: yup.string().email().required("E-mail é obrigatório."),
    name: yup.string().min(3, "Nome é obrigatório").required(),
    password: yup.string().required("Senha é obrigatória").min(6, "A senha deve ter no mínimo 6 caracteres."),
    passwordConfirm: yup.string().required("Confirmação de senha é obrigatória")
        .oneOf([yup.ref('password')], 'As senhas devem ser iguais')
        .required('Confirmação de senha é obrigatória')
})

export function SignUp() {
    const [isLoading, setIsLoading] = useState(false)
    
    const navigate = useNavigate()

    const { control, handleSubmit, formState: { errors } } = useForm<FormData>({
        defaultValues: {
            email: "",
            name: "",
            password: "",
            passwordConfirm: "",
        },
        resolver: yupResolver(signUpSchema)
    })

    async function onSubmit(data: FormData) {
        try {
            setIsLoading(true)

            await api.post("/users", {
                name: data.name,
                email: data.email,
                password: data.password,
            })

            if (confirm("Usuário cadastrado com sucesso! Deseja ir para a tela de login?")) {
                navigate("/")
            }

        } catch (error) {
            if (error instanceof AxiosError) {
                alert(error.response?.data.message)
            }

            if (error instanceof yup.ValidationError) {
                alert(error.inner[0].message)
            }

            alert("Erro ao cadastrar usuário.")
        } finally {
            setIsLoading(false)
        }

    }

    return (
        <form className="w-full h-full flex flex-col gap-4" onSubmit={handleSubmit(onSubmit)}>
            <div>
                <Controller
                    name="name"
                    control={control}
                    render={({ field }) => <Input legend="Nome" placeholder="User" {...field} />}
                />

                { errors.name?.message && <span className="text-red-400 text-sm">{errors.name.message}</span> }
            </div>

            <div>
                <Controller
                    name="email"
                    control={control}
                    render={({ field }) => <Input legend="E-mail" placeholder="seu@email.com" {...field} />}
                />

                { errors.email?.message && <span className="text-red-400 text-sm">{errors.email.message}</span> }
            </div>

            <div>
                <Controller
                    name="password"
                    control={control}
                    render={({ field }) => <Input type="password" placeholder="123456" legend="Senha" {...field} />}
                />

                { errors.password?.message && <span className="text-red-400 text-sm">{errors.password.message}</span> }
            </div>

            <div>
                <Controller
                    name="passwordConfirm"
                    control={control}
                    render={({ field }) => <Input type="password" placeholder="123456" legend="Confirme a senha" {...field} />}
                />

                { errors.passwordConfirm?.message && <span className="text-red-400 text-sm">{errors.passwordConfirm.message}</span> }
            </div>

            <Button type="submit" isLoading={isLoading} >Cadastrar</Button>

            <a
                href="/"
                className="font-semibold text-gray-100 mt-10 mb-4 text-sm text-center hover:text-green-800 transition ease-linear"
            >Já tenho uma conta</a>
        </form>
    )
}