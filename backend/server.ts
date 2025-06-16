import express, {Request, Response, NextFunction} from 'express'
import client from 'prom-client';
import cors from 'cors'
import swaggerUi from 'swagger-ui-express'
import {swaggerSpec} from '@/lib/swagger.config'
import reportsRoutes from './routes/reports.routes'
import storeRoutes from './routes/stores.routes'
import productRoutes from './routes/products.routes'
import authenticateToken from "./middlewares/auth.middleware";
import fs from 'fs';
const port = 5000
const app = express()
const register = new client.Registry();

app.use(express.json())

// Collecte des métriques par défaut (CPU, mémoire, etc.)
client.collectDefaultMetrics({ register });

// Exemple de compteur personnalisé
const httpRequestCounter = new client.Counter({
    name: 'http_requests_total',
    help: 'Nombre total de requêtes HTTP',
    labelNames: ['method', 'route', 'status_code'],
});
register.registerMetric(httpRequestCounter);

app.use((req, res, next) => {
    res.on('finish', () => {
        httpRequestCounter.inc({
            method: req.method,
            route: req.path,
            status_code: res.statusCode,
        });
    });
    next();
});

app.get('/metrics', async (req, res) => {
    res.set('Content-Type', register.contentType);
    res.end(await register.metrics());
});

app.use(cors({
    origin: 'http://localhost:3000', // autorise les appels depuis le frontend
}))

app.use('/api/v1', (req: Request, res: Response, next: NextFunction) => {
    authenticateToken(req, res, next)
})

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