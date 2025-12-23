import { useNavigate, useParams } from "react-router"
import { Controller, useForm } from "react-hook-form"

import { CATEGORIES_KEYS, CATEGORIES } from "../utils/categories"

import { AxiosError } from "axios"

import { Input } from "../components/Input"
import { Select } from "../components/Select"
import { useEffect, useState } from "react"
import { Upload } from "../components/Upload"
import { Button } from "../components/Button"

import { zodResolver } from "@hookform/resolvers/zod"
import { set, z } from "zod"

import { api } from "../services/api"

import fileSvg from "../assets/file.svg"
import { fi } from "zod/locales"

const refundSchema = z.object({
    name: z.string().min(3, "Nome da solicitação é obrigatório."),
    category: z.string().min(1, "Categoria é obrigatória."),
    amount: z
        .preprocess((value) => {
            if (typeof value === "string") {
                return Number(value.replace(",", "."))
            }

            return value
        },
            z.coerce.number().positive("O valor deve ser maior que zero.")
        ),
})

type FormInput = z.input<typeof refundSchema>
type FormOutput = z.output<typeof refundSchema>

export function Refund() {
    const [isLoading, setIsLoading] = useState(false)
    const [file, setFile] = useState<File | null>(null)
    const [fileURL, setFileURL] = useState<string | null>(null)

    const params = useParams<{ id: string }>()

    const { control, handleSubmit, formState: { errors }, setValue } = useForm<FormInput>({
        defaultValues: {
            name: "",
            category: "",
            amount: "",
        },
        resolver: zodResolver(refundSchema)
    })

    const navigate = useNavigate()

    async function onSubmit(data: FormInput) {
        if (params.id) {
            return navigate(-1)
        }

        try {
            setIsLoading(true)

            if (!file) {
                return alert("Comprovante é obrigatório.")
            }

            const fileUploadForm = new FormData()
            fileUploadForm.append("file", file)

            const response = await api.post("/uploads", fileUploadForm)

            const parsed: FormOutput = refundSchema.parse(data)

            await api.post("/refunds/create-refunds", { ...parsed, filename: response.data })

            navigate("/confirm", { state: { fromSubmit: true } })

        } catch (error) {
            console.log(error);

            if (error instanceof AxiosError) {
                return alert(error.response?.data.message)
            }

            if (error instanceof z.ZodError) {
                return alert("Erro de validação")
            }

        } finally {
            setIsLoading(false)
        }
    }

    async function fetchRefundDetails() {
        try {
            const { data } = await api.get(`/refunds/${params.id}`)

            setValue("name", data.name)
            setValue("category", data.category)
            setValue("amount", String(data.amount))   
            setFileURL(data.filename)

        } catch (error) {
            console.log(error);
            
            if (error instanceof AxiosError) {
                return alert(error.response?.data.message)
            }
        }
    }


    useEffect(() => {
        if (params.id) {
            fetchRefundDetails()
        }

    }, [params.id])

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
                        name="amount"
                        control={control}
                        render={({ field }) => <Input legend="Valor" {...field} value={typeof field.value === "number" || typeof field.value === "string" ? field.value : ""} disabled={!!params.id} />}
                    />

                    {errors.amount?.message && <span className="text-red-400 text-sm">{errors.amount.message}</span>}
                </div>
            </div>

            {
                params.id && fileURL ? (
                    <a href={`http://localhost:3333/uploads/${fileURL}`} target="_blank" rel="noopener noreferrer" className="text-green-100 text-sm flex justify-center items-center gap-2 my-6">
                        <img src={fileSvg} alt="Ícone de arquivo" />
                        Visualizar comprovante
                    </a>
                ) : (
                    <div>
                        <Upload
                            filename={file && file.name}
                            onChange={(e) => e.target.files && setFile(e.target.files[0])}
                        />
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