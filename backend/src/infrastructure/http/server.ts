import express from "express";
import cors from "cors";

import { RandomIdGenerator } from "../adapters/shared/RamdonIdGenerator.js";
import { InMemoryCustomerRepository } from "../adapters/customer/InMemoryCustomerRepository.js";

import { CreateCustomer } from "../../application/customer/CreateCustomer.js";

import { CreateCustomerController } from "./controllers/CreateCustomerController.js";
import { SearchCustomers } from "../../application/customer/SearchCustomers.js";
import { CustomerRoutes } from "./routes/CustomerRoutes.js";
import { ErrorHandler } from "./middlewares/ErrorHandler.js";
import { notFoundHandler } from "./middlewares/NotFoundHandler.js";
import { SearchCustomersController } from "./controllers/SearchCustomersController.js";

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
  }),
);

app.use(express.json());

const idGenerator = new RandomIdGenerator();

const customerRepository = new InMemoryCustomerRepository();

const createCustomer = new CreateCustomer(customerRepository, idGenerator);
const searchCustomers = new SearchCustomers(customerRepository);

const createCustomerController = new CreateCustomerController(createCustomer);
const searchCustomersController = new SearchCustomersController(
  searchCustomers,
);

const customerRoutes = CustomerRoutes(
  createCustomerController,
  searchCustomersController,
);

app.use(customerRoutes);

app.use(notFoundHandler);

app.use(ErrorHandler());

const PORT = Number(process.env.PORT ?? 3000);

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});
