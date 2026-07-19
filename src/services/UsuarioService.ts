import { Usuario } from "../models/Usuario.js";
import { RolUsuario } from "../models/RolUsuario.js";
import { EstadoUsuario } from "../models/EstadoUsuario.js";
import { UsuarioRepository } from "../data/UsuarioRepository.js";

const DOMINIOS_VALIDOS = ["gmail.com", "yahoo.com", "outlook.com", "hotmail.com"];

export class UsuarioService {
  private repository = new UsuarioRepository();

  private validarCorreo(correo: string): void {
    const dominio = correo.split("@")[1]?.toLowerCase();
    if (!dominio || !DOMINIOS_VALIDOS.includes(dominio)) {
      throw new Error(`El correo debe ser de alguno de estos dominios: ${DOMINIOS_VALIDOS.join(", ")}`);
    }
  }

  async listar(): Promise<Usuario[]> {
    return await this.repository.obtenerUsuarios();
  }

  async buscarPorId(id: number): Promise<Usuario> {
    const usuarios = await this.repository.obtenerUsuarios();
    const usuario = usuarios.find((u: Usuario) => u.id === id);
    if (!usuario) throw new Error(`No existe un usuario con el id ${id}`);
    return usuario;
  }

  async buscarPorCorreo(correo: string): Promise<Usuario | undefined> {
    const usuarios = await this.repository.obtenerUsuarios();
    return usuarios.find((u: Usuario) => u.correo === correo);
  }

  async registrar(
    nombre: string, edad: number, correo: string, contrasena: string,
    rol: RolUsuario, estado: EstadoUsuario
  ): Promise<Usuario> {
    this.validarCorreo(correo);
    const usuarios = await this.repository.obtenerUsuarios();

    if (usuarios.some((u: Usuario) => u.correo === correo)) {
      throw new Error("Ya existe un usuario registrado con ese correo.");
    }

    const nuevoId = usuarios.length > 0 ? Math.max(...usuarios.map((u: Usuario) => u.id)) + 1 : 1;
    const nuevoUsuario: Usuario = { id: nuevoId, nombre, edad, correo, contrasena, rol, estado };

    usuarios.push(nuevoUsuario);
    await this.repository.guardarUsuarios(usuarios);
    return nuevoUsuario;
  }

async login(correo: string, contrasena: string): Promise<Usuario> {
  const usuario = await this.buscarPorCorreo(correo);
  if (!usuario || usuario.contrasena !== contrasena) {
    throw new Error("Correo o contraseña incorrectos.");
  }
  if (usuario.estado === "inactivo") {
    throw new Error("Tu usuario está inactivo.");
  }
  return usuario;
}

  async actualizar(
    id: number, nombre: string, edad: number, correo: string, contrasena: string,
    rol: RolUsuario, estado: EstadoUsuario
  ): Promise<Usuario> {
    this.validarCorreo(correo);
    const usuarios = await this.repository.obtenerUsuarios();
    const indice = usuarios.findIndex((u: Usuario) => u.id === id);
    if (indice === -1) throw new Error(`No existe un usuario con el id ${id}`);

    usuarios[indice] = { id, nombre, edad, correo, contrasena, rol, estado };
    await this.repository.guardarUsuarios(usuarios);
    return usuarios[indice];
  }

  async eliminar(id: number): Promise<void> {
    const usuarios = await this.repository.obtenerUsuarios();
    const nuevos = usuarios.filter((u: Usuario) => u.id !== id);
    if (nuevos.length === usuarios.length) throw new Error(`No existe un usuario con el id ${id}`);
    await this.repository.guardarUsuarios(nuevos);
  }
}