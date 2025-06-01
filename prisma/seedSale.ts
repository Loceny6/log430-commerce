import { prisma } from '../src/lib/prisma'
// import { prisma } from '@/lib/prisma'


async function main() {
    await prisma.sale.create({
        data: {
            date: new Date(),
            userId: 1,
            storeId: 3,
            total: 39,
            items: {
                create: [
                    {
                        productId: 5,
                        quantity: 3,
                        price: 13.0
                    }
                ]
            }
        }
    });
    await prisma.sale.create({
        data: {
            date: new Date(),
            userId: 1,
            storeId: 3,
            total: 36,
            items: {
                create: [
                    {
                        productId: 2,
                        quantity: 2,
                        price: 18.0
                    }
                ]
            }
        }
    });
    await prisma.sale.create({
        data: {
            date: new Date(),
            userId: 1,
            storeId: 3,
            total: 32,
            items: {
                create: [
                    {
                        productId: 3,
                        quantity: 2,
                        price: 16.0
                    }
                ]
            }
        }
    });
    await prisma.sale.create({
        data: {
            date: new Date(),
            userId: 1,
            storeId: 2,
            total: 48,
            items: {
                create: [
                    {
                        productId: 1,
                        quantity: 3,
                        price: 16.0
                    }
                ]
            }
        }
    });
    await prisma.sale.create({
        data: {
            date: new Date(),
            userId: 1,
            storeId: 2,
            total: 60,
            items: {
                create: [
                    {
                        productId: 4,
                        quantity: 5,
                        price: 12.0
                    }
                ]
            }
        }
    });
    await prisma.sale.create({
        data: {
            date: new Date(),
            userId: 1,
            storeId: 1,
            total: 36,
            items: {
                create: [
                    {
                        productId: 5,
                        quantity: 3,
                        price: 12.0
                    }
                ]
            }
        }
    });
    await prisma.sale.create({
        data: {
            date: new Date(),
            userId: 1,
            storeId: 1,
            total: 30,
            items: {
                create: [
                    {
                        productId: 1,
                        quantity: 5,
                        price: 6.0
                    }
                ]
            }
        }
    });
    await prisma.sale.create({
        data: {
            date: new Date(),
            userId: 1,
            storeId: 3,
            total: 19,
            items: {
                create: [
                    {
                        productId: 4,
                        quantity: 1,
                        price: 19.0
                    }
                ]
            }
        }
    });
    await prisma.sale.create({
        data: {
            date: new Date(),
            userId: 1,
            storeId: 1,
            total: 20,
            items: {
                create: [
                    {
                        productId: 5,
                        quantity: 4,
                        price: 5.0
                    }
                ]
            }
        }
    });
    await prisma.sale.create({
        data: {
            date: new Date(),
            userId: 1,
            storeId: 2,
            total: 24,
            items: {
                create: [
                    {
                        productId: 2,
                        quantity: 2,
                        price: 12.0
                    }
                ]
            }
        }
    });

}

main()
    .then(() => prisma.$disconnect())
    .catch((e) => {
        console.error(e)
        prisma.$disconnect()
        process.exit(1)
    });
