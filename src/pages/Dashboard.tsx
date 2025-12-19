import { Controller, useForm } from "react-hook-form";

import searchSvg from "../assets/search.svg"

import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup"

import { Input } from "../components/Input";
import { Button } from "../components/Button";
import { RefundItem } from "../components/RefundItem";
import { CATEGORIES } from "../utils/categories";
import { formatCurrency } from "../utils/formatCurrency";

const REFUND_EXAMPLE = {
    id: "1",
    name: "Yuri",
    category: "Alimentação",
    amount: formatCurrency(150.00),
    categoryIcon: CATEGORIES["food"].icon
}

const schema = yup.object({
    name: yup.string().trim().min(3).required()
})

type FormData = {
    name: string
}

export function Dashboard() {
    const { control, handleSubmit } = useForm<FormData>(
        {
            defaultValues: {
                name: ""
            },
            resolver: yupResolver(schema)
        })

    function fetchRefund(data: FormData) {
        console.log(data.name);

    }

    return (
        <div className="bg-gray-500 rounded-xl p-10 md:min-w-[768px]">
            <h1 className="text-gray-100 font-bold text-xl flex-1">Solicitações</h1>

            <form onSubmit={handleSubmit(fetchRefund)} className="flex flex-1 items-center justify-between pb-6 border-b border-b-gray-400 md:flex-row gap-2 mt-6">
                <Controller
                    name="name"
                    control={control}
                    render={({ field }) => <Input placeholder="Pesquisar pelo nome" onChange={field.onChange} value={field.value} />}
                />
                <Button type="submit" variant="icon">
                    <img src={searchSvg} alt="Ícone de pesquisar" />
                </Button>
            </form>

            <div className="mt-6 flex flex-col gap-4 max-h-[342px] overflow-y-scroll">
                <RefundItem data={REFUND_EXAMPLE} />
            </div>
        </div>
    )
}