import { Request, Response, NextFunction } from "express";
import redis from "@/lib/redis";
const cacheEnabled = process.env.CACHE_ENABLED === "true";
export function cache(keyGenerator: (req: Request) => string, expiration = 60) {
  return async (req: Request, res: Response, next: NextFunction) => {
    if (!cacheEnabled || req.query.noCache === "true") {
      return next();
    }
    const key = keyGenerator(req);
    try {
      const cached = await redis.get(key);
      if (cached) {
        res.status(200).json(JSON.parse(cached));
        return;
      }

      const originalJson = res.json.bind(res);
      res.json = (body: any): Response => {
        redis
          .set(key, JSON.stringify(body), { EX: expiration })
          .catch(console.error);
        return originalJson(body);
      };

      next();
    } catch (err) {
      console.error("Redis cache error:", err);
      next();
    }
  };
}
