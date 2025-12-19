import { Controller, useForm } from "react-hook-form";

import searchSvg from "../assets/search.svg"

import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup"

import { RefundItem, type RefundItemProps } from "../components/RefundItem";
import { Pagination } from "../components/Pagination";
import { Button } from "../components/Button";
import { Input } from "../components/Input";

import { formatCurrency } from "../utils/formatCurrency";
import { CATEGORIES } from "../utils/categories";

import { useState } from "react";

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
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(10);
    const [refunds, setRefunds] = useState<RefundItemProps[]>([REFUND_EXAMPLE]);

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

    function handlePagination(action: "next" | "previous") {
      setPage((prevPage) => {
        if (action === "next" && prevPage < totalPages) {
            return prevPage + 1;
        }

        if (action === "previous" && prevPage > 1) {
            return prevPage - 1;
        }

        return prevPage
      })

        return page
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

            <div className="my-6 flex flex-col gap-4 max-h-[342px] overflow-y-scroll">
                {
                    refunds.map((item) => (
                        <RefundItem data={item} href={`/refund/${item.id}`} />
                    ))
                }

            </div>

            <Pagination current={page} total={totalPages} onPrevious={() => handlePagination("previous")} onNext={() => handlePagination("next")} />
        </div>
    )
}