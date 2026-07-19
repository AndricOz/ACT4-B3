import {RolUsuario} from "./RolUsuario";
import {EstadoUsuario} from "./EstadoUsuario";

export interface Usuario {
  id: number;
  nombre: string;
  edad: number;
  correo: string;
  contrasena: string;
  rol: RolUsuario;
  estado: EstadoUsuario;
}