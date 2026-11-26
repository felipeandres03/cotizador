import { type NextFunction, type Request, type Response } from "express";
import { NotFoundError } from "../errors/NotFoundError.js";

export function notFoundHandler(
  req: Request,
  _res: Response,
  next: NextFunction,
): void {
  next(new NotFoundError(req.method, req.originalUrl));
}
