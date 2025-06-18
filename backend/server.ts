import express from 'express'
import cors from 'cors'
import swaggerUi from 'swagger-ui-express'
import {swaggerSpec} from '@/lib/swagger.config'
import reportsRoutes from './routes/reports.routes'
import storeRoutes from './routes/stores.routes'
import productRoutes from './routes/products.routes'
import authenticateToken from "./middlewares/auth.middleware";
import fs from 'fs';
import { loggerMiddleware } from './middlewares/logger.middleware';
import { metricsHandler, metricsMiddleware } from './middlewares/metrics.middleware';
import requestId from 'express-request-id';

const port = 5001
const app = express()

app.use(express.json())
// app.use(requestId);
app.use(loggerMiddleware);
app.use(metricsMiddleware);

app.get('/metrics', metricsHandler);
app.use(cors({origin: 'http://localhost:3000'}))

app.use('/api/v1', (req, res, next) => {authenticateToken(req, res, next)})

// Swagger
app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec))
fs.writeFileSync('swagger.yaml', JSON.stringify(swaggerSpec, null, 2));
//les autres routes
app.use('/api/v1/reports', reportsRoutes)
app.use('/api/v1/stores', storeRoutes)
app.use('/api/v1/products', productRoutes)

app.listen(port, () => {
    console.log(`API backend running at http://localhost:${port}`)
})
export default app