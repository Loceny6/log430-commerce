import express from 'express'
import cors from 'cors'
import swaggerUi from 'swagger-ui-express'
import { swaggerSpec } from '@/lib/swagger.config'
import reportsRoutes from '@/routes/reports.routes'
const port = 5000
const app = express()

// Middleware CORS
app.use(cors({
    origin: 'http://localhost:3000', // autorise les appels depuis le frontend
}))
app.use(express.json())
// Swagger
app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec))
app.use('/api/reports', reportsRoutes)

app.listen(port, () => {
    console.log(`🚀 API backend running at http://localhost:${port}`)
})
