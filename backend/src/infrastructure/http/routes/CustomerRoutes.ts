import { Router } from "express";
import { CreateCustomerController } from "../controllers/CreateCustomerController.js";
import { SearchCustomersController } from "../controllers/SearchCustomersController.js";

export function CustomerRoutes(
  createCustomerController: CreateCustomerController,
  searchCustomersController: SearchCustomersController,
): Router {
  const router = Router();

  router.post(
    "/customer",
    createCustomerController.handleCreateCustomer.bind(
      createCustomerController,
    ),
  );
  router.get(
    "/customers",
    searchCustomersController.handle.bind(searchCustomersController),
  );

  return router;
}
