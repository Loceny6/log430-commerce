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
        <main className="p-6">
            <h1 className="text-2xl font-bold mb-4">Connexion utilisateur</h1>
            <form onSubmit={handleLogin} className="space-y-4">
                <label className="block">
                    Email :
                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="ml-2 border px-2 py-1" required />
                </label>
                <label className="block">
                    Mot de passe :
                    <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="ml-2 border px-2 py-1" required />
                </label>
                <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded" disabled={isPending}>Se connecter</button>
                {error && <p className="text-red-600 mt-2">{error}</p>}
            </form>
        </main>
    )
}