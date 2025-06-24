'use server'
import { cookies } from 'next/headers'
import { prismaClient } from '@/infrastructure/prisma/prisma-client.ts'

export async function loginUser(email: string, password: string): Promise<boolean> {
    const user = await prismaClient.user.findUnique({ where: { email } })
    if (!user || user.password !== password) return false
    const token = await cookies()
    token.set('userEmail', String(user.email), { path: '/' })
    token.set('storeId', String(user.storeId), { path: '/' })
    return true
}
export async function logoutUser(): Promise<boolean> {
    (await cookies()).delete('userEmail')
    const token = await cookies()
    token.delete('userEmail')
    token.delete('storeId')
    return true
}