type Props = React.ComponentProps<"select"> & {
    legend?: string
}

export function Select({ legend, children, ...rest }: Props) {
    return (
        <fieldset className="w-full flex flex-col gap-4 focus-within:text-green-100 text-gray-200 ">
            {
                legend && <legend className="text-xxs text-inherit uppercase">
                    {legend}
                </legend> 
            }

            <select className="border border-gray-300 w-full rounded-lg h-12 text-sm bg-transparent pl-1.5 mt-[8px] outline-none focus:border-2 focus:border-green-100 placeholder-gray-300 text-gray-100 cursor-pointer" {...rest} >
                <option value="" disabled hidden>
                    Selecione
                </option>
                {children}
            </select>
        </fieldset>
    )
}