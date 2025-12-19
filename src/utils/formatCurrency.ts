export function formatCurrency(value: number) {
    const formatted = Intl.NumberFormat("pt-br", {
        style: "currency",
        currency: "BRL"
    })

    return formatted.format(value).replace("R$", "")
}