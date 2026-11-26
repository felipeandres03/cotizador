export class NotFoundError extends Error {
  readonly status = 404;

  constructor(method: string, path: string) {
    super(`La ruta ${method} ${path} no existe`);
    this.name = "NotFoundError";
  }
}
