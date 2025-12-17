type Props = React.ComponentProps<"button"> & {
    isLoading?: boolean
}

export function Button({ children, isLoading, type="button", ...rest }: Props) {
    return (
        <button disabled={isLoading} type={type} {...rest} className="bg-green-100 text-white h-12 rounded-lg cursor-pointer enabled:hover:bg-green-200 transition ease-linear disabled:cursor-progress disabled:opacity-50 focus:outline-green-200 focus:ring-1" > 
            {children}
        </button>
    )
}