export type RefundItemProps = {
    id: string
    name: string
    description: string
    amount: string
    categoryIcon: string
}

type Props = React.ComponentProps<"a"> & {
    data: RefundItemProps
}

export function RefundItem({ data, ...rest }: Props) {
    return (
        <a className="flex gap-3 items-center hover:bg-green-100/5 cursor-pointer rounded-md p-2" {...rest} >
            <img className="w-8 h-8" src={data.categoryIcon} alt="Ícone da categoria" />
            
            <div className="flex flex-col flex-1">
                <strong className="text-gray-100">{data.name}</strong>
                <span className="text-gray-200">{data.description}</span>
            </div>

            <span className="flex gap-1 text-gray-100 items-center font-bold">
                <small className="font-medium text-gray-200">R$</small>
                {data.amount}
            </span>
        </a>
    )
}

