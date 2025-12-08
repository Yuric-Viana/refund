type Props = React.ComponentProps<"button"> & {
    isLoading?: boolean
}

export function Button({ children, isLoading, type="button", ...rest }: Props) {
    return (
        <button disabled={isLoading} type={type} {...rest} className="bg-green-100 text-white h-[3rem] rounded-lg cursor-pointer enabled:hover:bg-green-200 transition ease-linear disabled:cursor-progress disabled:opacity-50" > 
            {children}
        </button>
    )
}