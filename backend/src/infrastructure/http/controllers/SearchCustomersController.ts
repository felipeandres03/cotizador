import { type Request, type Response } from "express";
import { type SearchCustomers } from "../../../application/customer/SearchCustomers.js";

function firstStringParam(value: unknown): string | undefined {
  if (typeof value === "string") {
    return value;
  }

  if (Array.isArray(value) && typeof value[0] === "string") {
    return value[0];
  }

  return undefined;
}

export class SearchCustomersController {
  constructor(private readonly searchCustomers: SearchCustomers) {}

  async handle(req: Request, res: Response): Promise<void> {
    const identification = firstStringParam(req.query.identification);
    const name = firstStringParam(req.query.name);

    const customers = await this.searchCustomers.execute({
      identification,
      name,
    });

    res
      .status(200)
      .json({ customers: customers.map((customer) => customer.getValue()) });
  }
}
