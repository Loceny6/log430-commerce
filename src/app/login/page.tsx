'use client'
import { useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import {loginUser} from "@/core/services/loginUser";

export default function LoginPage() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const [isPending, startTransition] = useTransition()
    const router = useRouter()

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault()
        startTransition(async () => {
            const success = await loginUser(email, password)
            if (success) router.push('/')
            else setError('Identifiants invalides')
        })
    }

    return (
        <main className=" flex flex-col items-center p-6 ">
            <h1 className="text-2xl font-bold mb-4">Connexion utilisateur</h1>
            <form onSubmit={handleLogin} className="flex bg-gray-100 flex-col w-1/5 border px-20 py-10 space-y-4">
                <div className="flex flex-col">
                    <label htmlFor="email">Email : </label>
                    <input id={"email"} type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                           className="border px-2 py-1 bg-white" required/>
                </div>
                <div className="flex flex-col">
                    <label className="block" htmlFor="password">Mot de passe :</label>
                    <input id={'password'} type="password" value={password}
                           onChange={(e) => setPassword(e.target.value)}
                           className="border px-2 py-1 bg-white" required/>
                </div>
                <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded" disabled={isPending}>Se
                    connecter
                </button>
                {error && <p className="text-red-600 mt-2">{error}</p>}
            </form>
        </main>
    )
}