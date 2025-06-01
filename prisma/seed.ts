import { prisma } from '../src/lib/prisma'
// import { prisma } from '@/lib/prisma'

async function main() {
    await prisma.$transaction(async (tx) => {

        await tx.product.createMany({
            data: [
                { name: 'Chaise', description: 'Confortable', category: 'Maison', price: 75.0 },
                { name: 'T-shirt', description: 'Coton bio', category: 'Vêtements', price: 25.0 },
                { name: 'Casque', description: 'Bluetooth', category: 'Électronique', price: 120.0 },
                { name: 'Ballon', description: 'Football', category: 'Sport', price: 30.0 },
                { name: 'Lego', description: 'Boîte créative', category: 'Jouets', price: 40.0 },
            ],
        });

        await tx.stock.createMany({
            data: [
                { storeId: 1, productId: 1, quantity: 20 },
                { storeId: 1, productId: 2, quantity: 35 },
                { storeId: 2, productId: 3, quantity: 15 },
                { storeId: 2, productId: 4, quantity: 10 },
                { storeId: 3, productId: 5, quantity: 25 },
            ],
        });

        const sale = await tx.sale.create({
            data: {
                userId: 3,
                storeId: 1,
                total: 150.0,
                items: {
                    create: [
                        { productId: 1, quantity: 2, price: 75.0 },
                        { productId: 1, quantity: 3, price: 75.0 },
                        { productId: 1, quantity: 10, price: 75.0 },
                        { productId: 1, quantity: 1, price: 75.0 },
                        { productId: 1, quantity: 1, price: 75.0 },
                    ],
                },
                payment: {
                    create: {
                        amount: 150.0,
                        method: 'CARD',
                    },
                },
            },
            include: { items: true },
        });

        await tx.return.create({
            data: {
                saleId: sale.id,
                items: {
                    create: [
                        {
                            saleItem: {
                                connect: { id: sale.items[0].id },
                            },
                            quantity: 1,
                        },
                    ],
                },
            },
        });
    });
}

main()
    .then(() => prisma.$disconnect())
    .catch((e) => {
        console.error(e);
        prisma.$disconnect();
        process.exit(1);
    });
