import express from "express";
import cors from "cors";
import swaggerUi from "swagger-ui-express";
import { swaggerSpec } from "@/lib/swagger.config";
import reportsRoutes from "@/interfaces/api/routes/report.routes";
import storeRoutes from "@/interfaces/api/routes/store.routes";
import productRoutes from "@/interfaces/api/routes/product.routes";
import authenticateToken from "@/interfaces/api/middlewares/auth.middleware";
import { loggerMiddleware } from "@/interfaces/api/middlewares/logger.middleware";
import {
  metricsHandler,
  metricsMiddleware,
} from "@/interfaces/api/middlewares/metrics.middleware";
import { connectRedis } from "@/lib/redis";

const port = 5000;
const app = express();

app.use(express.json());
app.use(loggerMiddleware);
app.use(metricsMiddleware);

app.get("/metrics", metricsHandler);
app.use(cors({ origin: "http://localhost:3000" }));

app.use("/api/v1", (req, res, next) => {
  authenticateToken(req, res, next);
});

// Swagger
app.use("/api/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
//les autres routes
app.use("/api/v1/reports", reportsRoutes);
app.use("/api/v1/stores", storeRoutes);
app.use("/api/v1/products", productRoutes);

async function bootstrap() {
  await connectRedis();
  app.listen(app.listen(process.env.PORT ?? 5000), () => {
    console.log(`API backend running at http://localhost:${port}`);
  });
}
bootstrap();

export default app;
