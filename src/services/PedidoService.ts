import { Pedido } from "../models/Pedido";
import { PedidoRepository } from "../data/PedidoRepository";
import { UsuarioService } from "./UsuarioService";
import { ProductoService } from "./ProductoService";

export class PedidoService {
  private repository = new PedidoRepository();
  private usuarioService = new UsuarioService();
  private productoService = new ProductoService();

  async listar(): Promise<Pedido[]> {
    return await this.repository.obtenerPedidos();
  }

  async buscarPorId(id: number): Promise<Pedido> {
    const pedidos = await this.repository.obtenerPedidos();
    const pedido = pedidos.find(p => p.id === id);
    if (!pedido) throw new Error(`No existe un pedido con el id ${id}`);
    return pedido;
  }

  async agregar(usuarioId: number, productoId: number, cantidad: number, fecha: string): Promise<Pedido> {
    await this.usuarioService.buscarPorId(usuarioId);   // valida que exista el usuario
    await this.productoService.buscarPorId(productoId); // valida que exista el producto

    const pedidos = await this.repository.obtenerPedidos();
    const nuevoId = pedidos.length > 0 ? Math.max(...pedidos.map(p => p.id)) + 1 : 1;
    const nuevoPedido: Pedido = { id: nuevoId, usuarioId, productoId, cantidad, fecha };

    pedidos.push(nuevoPedido);
    await this.repository.guardarPedidos(pedidos);
    return nuevoPedido;
  }

  async actualizar(id: number, usuarioId: number, productoId: number, cantidad: number, fecha: string): Promise<Pedido> {
    await this.usuarioService.buscarPorId(usuarioId);
    await this.productoService.buscarPorId(productoId);

    const pedidos = await this.repository.obtenerPedidos();
    const indice = pedidos.findIndex(p => p.id === id);
    if (indice === -1) throw new Error(`No existe un pedido con el id ${id}`);

    pedidos[indice] = { id, usuarioId, productoId, cantidad, fecha };
    await this.repository.guardarPedidos(pedidos);
    return pedidos[indice];
  }

  async eliminar(id: number): Promise<void> {
    const pedidos = await this.repository.obtenerPedidos();
    const nuevos = pedidos.filter(p => p.id !== id);
    if (nuevos.length === pedidos.length) throw new Error(`No existe un pedido con el id ${id}`);
    await this.repository.guardarPedidos(nuevos);
  }
}