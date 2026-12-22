import { Router } from "express";
import { CreateCustomerController } from "../controllers/CreateCustomerController.js";
import { SearchCustomersController } from "../controllers/SearchCustomersController.js";
import { GetCustomerByIdController } from "../controllers/GetCustomerByIdController.js";
import { UpdateCustomerController } from "../controllers/UpdateCustomerController.js";

export function CustomerRoutes(
  createCustomerController: CreateCustomerController,
  searchCustomersController: SearchCustomersController,
  getCustomerByIdController: GetCustomerByIdController,
  updateCustomerController: UpdateCustomerController,
): Router {
  const router = Router();

  router.post(
    "/customers",
    createCustomerController.handleCreateCustomer.bind(
      createCustomerController,
    ),
  );
  router.get(
    "/customers/:id",
    getCustomerByIdController.handleGetCustomerById.bind(
      getCustomerByIdController,
    ),
  );
  router.get(
    "/customers",
    searchCustomersController.handle.bind(searchCustomersController),
  );
  router.put(
    "/customers/:id",
    updateCustomerController.handleUpdateCustomer.bind(
      updateCustomerController,
    ),
  );

  return router;
}
