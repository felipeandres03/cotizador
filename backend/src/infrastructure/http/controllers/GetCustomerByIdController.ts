import { GetCustomerById } from "../../../application/customer/GetCustomerById.js";
import { CustomerId } from "../../../domain/customer/CustomerId.js";
import { type Request, type Response } from "express";

export class GetCustomerByIdController {
  constructor(private readonly getCustomerById: GetCustomerById) {}

  async handleGetCustomerById(
    req: Request<{ id: string }>,
    res: Response,
  ): Promise<void> {
    const id = CustomerId.fromValue(req.params.id);

    const customer = await this.getCustomerById.execute(id);

    res.status(200).json({ customer: customer.getValue() });
  }
}
