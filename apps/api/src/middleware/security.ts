import {Request,Response,NextFunction} from 'express';

/** API responses can include session tokens or private records; never cache them. */
export function noStoreApi(_req:Request,res:Response,next:NextFunction){
  res.setHeader('Cache-Control','private, no-store');
  res.setHeader('X-Content-Type-Options','nosniff');
  return next();
}
