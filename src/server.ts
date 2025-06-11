import express, {Request, Response, NextFunction} from 'express'
import cors from 'cors'
import swaggerUi from 'swagger-ui-express'
import {swaggerSpec} from '@/lib/swagger.config'
import reportsRoutes from '@/routes/reports.routes'
import storeRoutes from '@/routes/stores.routes.ts'
import productRoutes from './routes/products.routes'
import authenticateToken from "@/middlewares/auth.middleware.ts";

const port = 5000
const app = express()

app.use(cors({
    origin: 'http://localhost:3000', // autorise les appels depuis le frontend
}))
app.use(express.json())
// Swagger
app.use('/api/v1/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec))

//les autres routes
app.use('/api/v1', (req: Request, res: Response, next: NextFunction) => {
    authenticateToken(req, res, next)
})
app.use('/api/v1/reports', reportsRoutes)
app.use('/api/v1/stores', storeRoutes)
app.use('/api/v1/products', productRoutes)

app.listen(port, () => {
    console.log(`API backend running at http://localhost:${port}`)
})
export default app