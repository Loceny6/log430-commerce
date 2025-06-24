export const prismaClient = {
    product: {
        findUnique: jest.fn(),
        update: jest.fn(),
    },
    store: {
        findUnique: jest.fn(),
    },
    replenishmentRequest: {
        create: jest.fn(),
        findUnique: jest.fn(),
        update: jest.fn(),
    }
};
