import { Request, Response, NextFunction } from 'express';

const requestCounts = new Map<string, number>();

const rateLimitMiddleware = (req: Request, res: Response, next: NextFunction) => {
  const ip = req.ip || 'unknown';
  const now = Date.now();

  if (!requestCounts.has(ip)) {
    requestCounts.set(ip, 1);
  } else {
    const count = (requestCounts.get(ip) || 0) + 1;
    requestCounts.set(ip, count);

    if (count > 100) {
      return res.status(429).json({ error: 'Too many requests' });
    }
  }

  // Reset counts every minute
  setTimeout(() => {
    requestCounts.delete(ip);
  }, 60000);

  next();
};

export default rateLimitMiddleware;
