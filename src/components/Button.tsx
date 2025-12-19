import { classMerge } from "../utils/classMerge"

type Props = React.ComponentProps<"button"> & {
    isLoading?: boolean
    variant?: "base" | "icon"
}

const variants = {
    button: {
        base: "h-12",
        icon: "h-12 w-12"
    }
}

export function Button({ children, isLoading, variant = "base", className, type = "button", ...rest }: Props) {
    return (
        <button disabled={isLoading} type={type} {...rest} className={
            classMerge([
                "bg-green-100 flex items-center justify-center text-white h-12 rounded-lg cursor-pointer enabled:hover:bg-green-200 transition ease-linear disabled:cursor-progress disabled:opacity-50 focus:outline-green-200 focus:ring-1",

                variants.button[variant],

                className
            ])
        } >
            {children}
        </button>
    )
}