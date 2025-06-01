import { prisma } from '../src/lib/prisma'
// import { prisma } from '@/lib/prisma'

async function main() {
    await prisma.$transaction(async (tx) => {
        const headOffice = await tx.headOffice.create({
            data: {
                name: 'MultiPOS Inc.',
                adresse: '1000 Rue Principale, Montréal, QC',
            },
        });
        await tx.store.createMany({
            data: [
                { name: 'Magasin 1', adresse: '10 Rue A', headOfficeId: headOffice.id},
                { name: 'Magasin 2', adresse: '20 Rue B', headOfficeId: headOffice.id },
                { name: 'Magasin 3', adresse: '30 Rue C', headOfficeId: headOffice.id },
            ],
        });
        await tx.user.createMany({
            data: [
                { firstName: 'Jean', lastName: 'Martin', email: 'jean.m@example.com', password: 'jean123', isConnected: false, role: 'EMPLOYEE', storeId: 1, headOfficeId: headOffice.id },
                { firstName: 'Anne', lastName: 'Lemoine', email: 'anne.l@example.com', password: 'anne123', isConnected: false, role: 'EMPLOYEE', storeId: 2, headOfficeId: headOffice.id },
                { firstName: 'Bob', lastName: 'Lee', email: 'bob.l@example.com', password: 'bob123', isConnected: false, role: 'MANAGER', storeId: 2, headOfficeId: headOffice.id },
            ],
        });
    })

}

main()
    .then(() => prisma.$disconnect())
    .catch((e) => {
        console.error(e);
        prisma.$disconnect();
        process.exit(1);
    });
