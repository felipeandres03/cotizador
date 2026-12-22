import type { UpdateCustomer } from "../../../application/customer/UpdateCustomer.js";
import { CustomerId } from "../../../domain/customer/CustomerId.js";
import { parseUpdateCustomerBody } from "../validation/customerBody.js";
import { type Request, type Response } from "express";

export class UpdateCustomerController {
  constructor(private readonly updateCustomer: UpdateCustomer) {}

  async handleUpdateCustomer(
    req: Request<{ id: string }>,
    res: Response,
  ): Promise<void> {
    const customerId = CustomerId.fromValue(req.params.id);
    const customerData = parseUpdateCustomerBody(req.body);

    const updatedCustomer = await this.updateCustomer.execute(
      customerId,
      customerData,
    );

    const data = updatedCustomer.getValue();

    res.status(200).json({
      message: `Usuario ${data.id} actualizado`,
      customer: data,
    });
  }
}
