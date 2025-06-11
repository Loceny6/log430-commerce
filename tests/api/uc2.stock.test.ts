import request from 'supertest'
import app from '@/server'
import * as storeService from '@/lib/services/store.service'

jest.mock('@/lib/services/store.service')

const mockedService = storeService as jest.Mocked<typeof storeService>

describe('UC2 - Stock d’un magasin', () => {
    it('retourne le stock avec succès', async () => {
        mockedService.getStoreStockByStoreId.mockResolvedValue({
            totalItems: 1,
            data: [
                {
                    id: 62,
                    quantity: 54,
                    storeId: 5,
                    productId: 37,
                    product: {
                        id: 37,
                        name: "Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops",
                        price: 109.95,
                        category: "men's clothing"
                    }
                },
            ]
        })


        const res = await request(app).get('/api/v1/stores/1/stock?page=1&size=10')

        expect(res.status).toBe(200)
        expect(res.body.status).toBe(200)
        expect(res.body.data.length).toBeGreaterThan(0)
        expect(res.body.data[0].product.name).toBe("Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops")
        expect(res.body.pagination).toBeDefined()
        expect(res.body.pagination.totalItems).toBe(1)
    })

    it('retourne 404 si aucun stock trouvé', async () => {
        mockedService.getStoreStockByStoreId.mockResolvedValue({totalItems: 0, data: []})

        const res = await request(app).get('/api/v1/stores/1/stock')

        expect(res.status).toBe(404)
        expect(res.body.message).toMatch(/Aucun stock trouvé pour ce magasin./i)
    })

    it('retourne 400 si l’ID magasin est invalide', async () => {
        const res = await request(app).get('/api/v1/stores/abc/stock')

        expect(res.status).toBe(400)
        expect(res.body.message).toMatch(/invalide/i)
    })

    it('retourne 500 si le service échoue', async () => {
        mockedService.getStoreStockByStoreId.mockRejectedValue(new Error('DB error'))

        const res = await request(app).get('/api/v1/stores/1/stock')

        expect(res.status).toBe(500)
        expect(res.body.error).toMatch(/DB error/)
    })
})
