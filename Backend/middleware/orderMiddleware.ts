import { Request, Response, NextFunction } from 'express';

export const requireAdmin = (req: Request & { user?: any }, res: Response, next: NextFunction) => {
  if (req.user?.role === 'admin') {
    return next();
  }
  return res.status(403).json({ message: 'Access denied: Admins only.' });
};

