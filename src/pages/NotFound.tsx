export function NotFound() {
    return (
        <div className="w-full h-screen flex flex-col justify-center items-center gap-4">
            <h1 className="font-bold text-4xl">Op's! Essa página não existe.</h1>
            <a className="text-2xl text-green-200 hover:text-green-100 transition ease-linear" href="/">Voltar ao início.</a>
        </div>
    )
}