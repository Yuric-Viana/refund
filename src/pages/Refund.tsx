import { useNavigate, useParams } from "react-router"

import { Controller, useForm } from "react-hook-form"

import { CATEGORIES_KEYS, CATEGORIES } from "../utils/categories"

import { Input } from "../components/Input"
import { Select } from "../components/Select"
import { useState } from "react"
import { Upload } from "../components/Upload"
import { Button } from "../components/Button"

import { yupResolver } from "@hookform/resolvers/yup"
import * as yup from "yup"

import fileSvg from "../assets/file.svg"

const schema: yup.ObjectSchema<FormData> = yup.object({
    name: yup.string().required("Nome é obrigatório."),
    category: yup.string().required("Selecione uma categoria."),
    value: yup.number().required().positive("O valor deve ser positivo.").transform((value, originalValue) => originalValue === "" ? undefined : value),
    upload: yup.mixed<File>().nullable().optional().test("fileSize", "O arquivo é muito grande", (value) => {
        return value ? value.size <= (5 * 1024 * 1024) : true
    })
})

type FormData = {
    name: string
    category: string
    value: number
    upload?: File | null
}

export function Refund() {
    const [isLoading, setIsLoading] = useState(false)
    const params = useParams<{ id: string }>()

    const { control, watch, handleSubmit, formState: { errors } } = useForm<FormData>({
        defaultValues: {
            name: "",
            category: "",
            value: 0,
            upload: null
        },
        resolver: yupResolver(schema)
    })

    const navigate = useNavigate()

    const uploadValue = watch("upload")

    function onSubmit(data: FormData) {
        if (params.id) {
            return navigate(-1)
        }

        navigate("/confirm", { state: { fromSubmit: true } })
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="w-full bg-gray-500 rounded-xl p-10 gap-6 flex flex-col lg:min-w-[512px]">
            <header>
                <h1 className="font-bold text-gray-100 text-xl">Solicitação de reembolso</h1>
                <p className="text-gray-200 text-sm mt-2 mb-4">Dados da despesa para solicitar reembolso. </p>
            </header>

            <div>
                <Controller
                    control={control}
                    name="name"
                    render={({ field }) => <Input legend="Nome da Solicitação" {...field} disabled={!!params.id} />}
                />

                {errors.name?.message && <span className="text-red-400 text-sm">{errors.name.message}</span>}
            </div>


            <div className="flex gap-4">
                <div className="flex-1">
                    <Controller
                        name="category"
                        control={control}
                        render={({ field }) => (
                            <Select legend="Categoria" {...field} disabled={!!params.id}>
                                {
                                    CATEGORIES_KEYS.map((category) => (
                                        <option key={category} value={category}>
                                            {CATEGORIES[category].name}
                                        </option>
                                    ))
                                }
                            </Select>
                        )}
                    />

                    {errors.category?.message && <span className="text-red-400 text-sm">{errors.category.message}</span>}
                </div>

                <div>
                    <Controller
                        name="value"
                        control={control}
                        render={({ field }) => <Input legend="Valor" {...field} disabled={!!params.id} />}
                    />

                    {errors.value?.message && <span className="text-red-400 text-sm">{errors.value.message}</span>}
                </div>
            </div>

            {
                params.id ? (
                    <a href={`${uploadValue && URL.createObjectURL(uploadValue)}`} target="_blank" rel="noopener noreferrer" className="text-green-100 text-sm flex justify-center items-center gap-2 my-6">
                        <img src={fileSvg} alt="Ícone de arquivo" />
                        Visualizar comprovante
                    </a>
                ) : (
                    <div>
                        <Controller
                            name="upload"
                            control={control}
                            render={({ field: { onChange } }) => (
                                <Upload
                                    filename={uploadValue ? uploadValue.name : undefined}
                                    disabled={!!params.id}
                                    onChange={(e) => {
                                        const file = e.target.files?.[0] ?? null

                                        onChange(file)
                                    }}
                                />
                            )}
                        />

                        {errors.upload?.message && <span className="text-red-400 text-sm">{errors.upload.message}</span>}
                    </div>
                )
            }


            <Button type="submit" isLoading={isLoading}>
                {
                    params.id ? "Voltar" : "Enviar"
                }
            </Button>
        </form>
    )
}