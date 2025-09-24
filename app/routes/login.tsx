import { Form, Link, redirect, useFetcher } from "react-router";
import type { Route } from "./+types/login";

export function meta({ }: Route.MetaArgs) {
    return [
        { title: "Login" },
        { name: "description", content: "Login to your account" },
    ];
}

export async function action({ request }: Route.ActionArgs) {
    const formData = await request.formData()


    console.log("data", formData)


    await new Promise(resolve => setTimeout(resolve, 3000));

    return redirect("/loaders")

}

export default function Login({ actionData }: Route.ComponentProps) {
    console.log(actionData)


    const fetcher = useFetcher()
    const busy = fetcher.state !== "idle"
    return (
        <main className="container mx-auto max-w-md px-4 py-16">
            <h1 className="text-3xl font-bold mb-6">Entrar</h1>
            <fetcher.Form method="post" className="space-y-4">
                <div className="flex flex-col gap-1">
                    <label htmlFor="email" className="text-sm font-medium">E-mail</label>
                    <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        className="border rounded-md px-3 py-2 bg-white/90 dark:bg-gray-900/90 outline-none focus:ring-2 focus:ring-purple-600"
                        placeholder="seu@email.com"
                        value={"antjacinto11672@gmail.com"}
                    />
                </div>

                <div className="flex flex-col gap-1">
                    <label htmlFor="password" className="text-sm font-medium">Senha</label>
                    <input
                        id="password"
                        name="password"
                        type="password"
                        required
                        autoComplete="current-password"
                        className="border rounded-md px-3 py-2 bg-white/90 dark:bg-gray-900/90 outline-none focus:ring-2 focus:ring-purple-600"
                        placeholder="••••••••"
                        value={"123456"}
                    />
                </div>

                <button
                    disabled={busy}
                    type="submit"
                    className="disabled:opacity-50  disabled:bg-gray-700 w-full bg-purple-700 hover:bg-purple-800 text-white font-medium py-2.5 rounded-md transition-colors"
                >
                    Entrar
                </button>
            </fetcher.Form>

            <p className="text-sm text-gray-600 dark:text-gray-300 mt-4">
                Esqueceu sua senha? {" "}
                <Link to="#" className="text-purple-700 hover:underline">Recuperar</Link>
            </p>
        </main>
    );
}


