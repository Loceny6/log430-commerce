import { Request, Response, NextFunction } from 'express';
import redis from '@/lib/redis';

export function cache(
  keyGenerator: (req: Request) => string,
  expiration = 60
) {
  return async (req: Request, res: Response, next: NextFunction) => {
    const key = keyGenerator(req);

    try {
      const cached = await redis.get(key);
      if (cached) {
        res.status(200).json(JSON.parse(cached));
        return;
      }

      // On remplace res.json sans utiliser async ici
      const originalJson = res.json.bind(res);
      res.json = (body: any): Response => {
        redis.set(key, JSON.stringify(body), { EX: expiration }).catch(console.error);
        return originalJson(body);
      };

      next();
    } catch (err) {
      console.error('Redis cache error:', err);
      next(); // on continue malgré l’erreur
    }
  };
}
