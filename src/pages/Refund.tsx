import { CATEGORIES_KEYS, CATEGORIES } from "../utils/categories"

import { Input } from "../components/Input"
import { Select } from "../components/Select"
import { useState } from "react"
import { Upload } from "../components/Upload"

export function Refund() {
    const [category, setCategory] = useState("")
    console.log(CATEGORIES);

    return (
        <form className="w-full bg-gray-500 rounded-xl p-10 gap-6 flex flex-col lg:min-w-[512px]">
            <header>
                <h1 className="font-bold text-gray-100 text-xl">Solicitação de reembolso</h1>
                <p className="text-gray-200 text-sm mt-2 mb-4">Dados da despesa para solicitar reembolso. </p>
            </header>

            <Input required legend="Nome da Solicitação" />

            <div className="flex gap-4">
                <Select required legend="Categoria" value={category} onChange={(e) => setCategory(e.target.value)}>
                    {
                        CATEGORIES_KEYS.map((category) => (
                            <option key={category} value={category}>
                                {CATEGORIES[category].name}
                            </option>
                        ))
                    }
                </Select>

                <Input required legend="Valor" />
            </div>

            <Upload />
        </form>
    )
}