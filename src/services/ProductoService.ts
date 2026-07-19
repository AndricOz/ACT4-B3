import { Producto } from "../models/Producto";
import { ProductoRepository } from "../data/ProductoRepository";

export class ProductoService {
  private repository = new ProductoRepository();

  async listar(): Promise<Producto[]> {
    return await this.repository.obtenerProductos();
  }

  async buscarPorId(id: number): Promise<Producto> {
    const productos = await this.repository.obtenerProductos();
    const producto = productos.find(p => p.id === id);
    if (!producto) throw new Error(`No existe un producto con el id ${id}`);
    return producto;
  }

  async agregar(nombre: string, precio: number, stock: number): Promise<Producto> {
    const productos = await this.repository.obtenerProductos();
    const nuevoId = productos.length > 0 ? Math.max(...productos.map(p => p.id)) + 1 : 1;
    const nuevoProducto: Producto = { id: nuevoId, nombre, precio, stock };

    productos.push(nuevoProducto);
    await this.repository.guardarProductos(productos);
    return nuevoProducto;
  }

  async actualizar(id: number, nombre: string, precio: number, stock: number): Promise<Producto> {
    const productos = await this.repository.obtenerProductos();
    const indice = productos.findIndex(p => p.id === id);
    if (indice === -1) throw new Error(`No existe un producto con el id ${id}`);

    productos[indice] = { id, nombre, precio, stock };
    await this.repository.guardarProductos(productos);
    return productos[indice];
  }

  async eliminar(id: number): Promise<void> {
    const productos = await this.repository.obtenerProductos();
    const nuevos = productos.filter(p => p.id !== id);
    if (nuevos.length === productos.length) throw new Error(`No existe un producto con el id ${id}`);
    await this.repository.guardarProductos(nuevos);
  }
}