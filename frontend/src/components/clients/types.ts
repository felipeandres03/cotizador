export interface ClienteRegistrado {
  id: string;
  name: string;
  email: string;
  identification: string;
  address: {
    city: string;
    neighborhood: string;
    street: string;
  };
  phoneNumber: {
    countryCode: string;
    number: string;
  };
  nit?: string;
}

/** Cuerpo que devuelve el backend al crear un cliente: { mesage, customer } */
export interface CreateCustomerResponse {
  mesage?: string;
  customer?: ClienteRegistrado;
}

/** Cuerpo que devuelve el backend al buscar clientes: { customers } */
export interface SearchCustomersResponse {
  customers?: ClienteRegistrado[];
}

/** Cuerpo que devuelve el backend al consultar un cliente: { customer } */
export interface GetCustomerByIdResponse {
  customer?: ClienteRegistrado;
}

/** Cuerpo que devuelve el backend al actualizar un cliente: { message, customer } */
export interface UpdateCustomerResponse {
  message?: string;
  customer?: ClienteRegistrado;
}
