import { Controller, useForm } from "react-hook-form";

import { AxiosError } from "axios";

import { api } from "../services/api";

import searchSvg from "../assets/search.svg"

import { z } from "zod";

import { RefundItem, type RefundItemProps } from "../components/RefundItem";
import { Pagination } from "../components/Pagination";
import { Button } from "../components/Button";
import { Input } from "../components/Input";

import { formatCurrency } from "../utils/formatCurrency";
import { CATEGORIES } from "../utils/categories";

import { useEffect, useState } from "react";

const schema = z.object({
    name: z.string().optional()
})

type FormData = {
    name: string
}

const PER_PAGE = 5;

export function Dashboard() {
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(0);
    const [refunds, setRefunds] = useState<RefundItemProps[]>([]);

    const { control, handleSubmit, watch, reset } = useForm<FormData>(
        {
            defaultValues: {
                name: ""
            },
        })

    const name = watch("name");

    async function fetchRefund(data: FormData) {
        try {
            const response = await api.get<RefundsPaginationAPIResponse>(`/refunds?name=${data.name}&page=${page}&perPage=${PER_PAGE}`);

            setRefunds(
                response.data.refunds.map((refund) => ({
                    id: refund.id,
                    name: refund.user.name,
                    amount: formatCurrency(refund.amount),
                    description: refund.name,
                    categoryIcon: CATEGORIES[refund.category].icon
                }))
            )

            setTotalPages(response.data.pagination.totalPages);

            reset()

        } catch (error) {
            console.log(error);

            if (error instanceof AxiosError) {
                return alert(error.response?.data.message);
            }

            alert("Não foi possível buscar as solicitações.");
        }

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

    useEffect(() => {
        fetchRefund({ name });
    }, [page]);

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

            <div className="my-6 flex flex-col gap-4 max-h-[225px] overflow-y-scroll">
                {
                    refunds.map((item, index) => (
                        <RefundItem key={index} data={item} href={`/refund/${item.id}`} />
                    ))
                }

            </div>

            <Pagination current={page} total={totalPages} onPrevious={() => handlePagination("previous")} onNext={() => handlePagination("next")} />
        </div>
    )
}