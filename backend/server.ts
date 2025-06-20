import express from "express";
import cors from "cors";
import swaggerUi from "swagger-ui-express";
import { swaggerSpec } from "@/lib/swagger.config";
import reportsRoutes from "./routes/reports.routes";
import storeRoutes from "./routes/stores.routes";
import productRoutes from "./routes/products.routes";
import authenticateToken from "./middlewares/auth.middleware";
import { loggerMiddleware } from "./middlewares/logger.middleware";
import {
  metricsHandler,
  metricsMiddleware,
} from "./middlewares/metrics.middleware";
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
