import express from 'express'
import cors from 'cors'
import swaggerUi from 'swagger-ui-express'
import { swaggerSpec } from '@/lib/swagger.config'
import reportsRoutes from '@/routes/reports.routes'
import stockRoutes from '@/routes/stock.routes'
const port = 5000
const app = express()

app.use(cors({
    origin: 'http://localhost:3000', // autorise les appels depuis le frontend
}))
app.use(express.json())
// Swagger
app.use('/api/v1/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec))

//les autres routes
app.use('/api/v1/reports', reportsRoutes)
app.use('/api/v1/stores', stockRoutes)

app.listen(port, () => {
    console.log(`API backend running at http://localhost:${port}`)
})
