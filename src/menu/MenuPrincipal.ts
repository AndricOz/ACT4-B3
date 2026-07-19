import { rl } from "../utils/Readline.js";
import { UsuarioService } from "../services/UsuarioService.js";
import { ProductoService } from "../services/ProductoService.js";
import { PedidoService } from "../services/PedidoService.js";
import { Usuario } from "../models/Usuario.js";
import { RolUsuario } from "../models/RolUsuario.js";
import { EstadoUsuario } from "../models/EstadoUsuario.js";

const usuarioService = new UsuarioService();
const productoService = new ProductoService();
const pedidoService = new PedidoService();

let usuarioActual: Usuario | null = null;

// ------------------ HELPERS ------------------

async function pedirRol(): Promise<RolUsuario> {
  console.log("1. Admin  2. Usuario");
  const opcion = await rl.question("Rol: ");
  return opcion === "1" ? RolUsuario.ADMIN : RolUsuario.USUARIO;
}

async function pedirEstado(): Promise<EstadoUsuario> {
  console.log("1. Activo  2. Inactivo");
  const opcion = await rl.question("Estado: ");
  return opcion === "1" ? "activo" : "inactivo";
}

// ------------------ AUTENTICACION ------------------

async function login(): Promise<void> {
  const correo = await rl.question("Correo: ");
  const contrasena = await rl.question("Contraseña: ");

  try {
    usuarioActual = await usuarioService.login(correo, contrasena);
    console.log(`\nBienvenido, ${usuarioActual.nombre}!`);
  } catch (error) {
    console.log("\nError:", (error as Error).message);
  }
}

async function registrar(): Promise<void> {
  const nombre = await rl.question("Nombre: ");
  const edad = Number(await rl.question("Edad: "));
  const correo = await rl.question("Correo: ");
  const contrasena = await rl.question("Contraseña: ");
  const rol = await pedirRol();
  const estado = await pedirEstado();

  try {
    const nuevo = await usuarioService.registrar(nombre, edad, correo, contrasena, rol, estado);
    console.log("\nUsuario registrado correctamente:", nuevo);
  } catch (error) {
    console.log("\nError:", (error as Error).message);
  }
}

async function menuAuth(): Promise<void> {
  while (!usuarioActual) {
    console.log("\n------------ BIENVENIDO ------------");
    console.log("1. Login");
    console.log("2. Registrarse");
    console.log("3. Salir");

    const opcion = await rl.question("\nElige una opcion: ");

    if (opcion === "1") {
      await login();
    } else if (opcion === "2") {
      await registrar();
    } else if (opcion === "3") {
      rl.close();
      process.exit(0);
    } else {
      console.log("\nOpcion invalida");
    }
  }
}

// ------------------ MENU PRINCIPAL ------------------

export async function menuPrincipal(): Promise<void> {
  await menuAuth();

  let salir = false;

  while (!salir) {
    console.log("\n------------ MENU ------------");
    console.log(`Sesion: ${usuarioActual!.nombre}`);
    console.log("1. Usuarios");
    console.log("2. Productos");
    console.log("3. Pedidos");
    console.log("4. Salir");

    const opcion = await rl.question("\nElige una opcion: ");

    if (opcion === "1") {
      await menuUsuarios();
    } else if (opcion === "2") {
      await menuProductos();
    } else if (opcion === "3") {
      await menuPedidos();
    } else if (opcion === "4") {
      salir = true;
      console.log("\nBye Bye, nos vemos otro dia\n");
      rl.close();
    } else {
      console.log("\nOpcion invalida");
    }
  }
}

// ------------------ MENU USUARIOS ------------------

async function menuUsuarios(): Promise<void> {
  let volver = false;

  while (!volver) {
    console.log("\n------- USUARIOS -------");
    console.log("1. Crear");
    console.log("2. Ver todos");
    console.log("3. Buscar por id");
    console.log("4. Actualizar");
    console.log("5. Eliminar");
    console.log("6. Volver");

    const opcion = await rl.question("\nElige una opcion: ");

    try {
      if (opcion === "1") {
        const nombre = await rl.question("Nombre: ");
        const edad = Number(await rl.question("Edad: "));
        const correo = await rl.question("Correo: ");
        const contrasena = await rl.question("Contraseña: ");
        const rol = await pedirRol();
        const estado = await pedirEstado();
        const usuario = await usuarioService.registrar(nombre, edad, correo, contrasena, rol, estado);
        console.log("\nUsuario creado:", usuario);
      } else if (opcion === "2") {
        console.log(await usuarioService.listar());
      } else if (opcion === "3") {
        const id = Number(await rl.question("ID: "));
        console.log(await usuarioService.buscarPorId(id));
      } else if (opcion === "4") {
        const id = Number(await rl.question("ID a actualizar: "));
        const nombre = await rl.question("Nuevo nombre: ");
        const edad = Number(await rl.question("Nueva edad: "));
        const correo = await rl.question("Nuevo correo: ");
        const contrasena = await rl.question("Nueva contraseña: ");
        const rol = await pedirRol();
        const estado = await pedirEstado();
        console.log("\nActualizado:", await usuarioService.actualizar(id, nombre, edad, correo, contrasena, rol, estado));
      } else if (opcion === "5") {
        const id = Number(await rl.question("ID a eliminar: "));
        await usuarioService.eliminar(id);
        console.log("\nUsuario eliminado");
      } else if (opcion === "6") {
        volver = true;
      } else {
        console.log("\nOpcion invalida");
      }
    } catch (error) {
      console.log("\nError:", (error as Error).message);
    }
  }
}

// ------------------ MENU PRODUCTOS ------------------

async function menuProductos(): Promise<void> {
  let volver = false;

  while (!volver) {
    console.log("\n------- PRODUCTOS -------");
    console.log("1. Crear");
    console.log("2. Ver todos");
    console.log("3. Buscar por id");
    console.log("4. Actualizar");
    console.log("5. Eliminar");
    console.log("6. Volver");

    const opcion = await rl.question("\nElige una opcion: ");

    try {
      if (opcion === "1") {
        const nombre = await rl.question("Nombre: ");
        const precio = Number(await rl.question("Precio: "));
        const stock = Number(await rl.question("Stock: "));
        console.log("\nProducto creado:", await productoService.agregar(nombre, precio, stock));
      } else if (opcion === "2") {
        console.log(await productoService.listar());
      } else if (opcion === "3") {
        const id = Number(await rl.question("ID: "));
        console.log(await productoService.buscarPorId(id));
      } else if (opcion === "4") {
        const id = Number(await rl.question("ID a actualizar: "));
        const nombre = await rl.question("Nuevo nombre: ");
        const precio = Number(await rl.question("Nuevo precio: "));
        const stock = Number(await rl.question("Nuevo stock: "));
        console.log("\nActualizado:", await productoService.actualizar(id, nombre, precio, stock));
      } else if (opcion === "5") {
        const id = Number(await rl.question("ID a eliminar: "));
        await productoService.eliminar(id);
        console.log("\nProducto eliminado");
      } else if (opcion === "6") {
        volver = true;
      } else {
        console.log("\nOpcion invalida");
      }
    } catch (error) {
      console.log("\nError:", (error as Error).message);
    }
  }
}

// ------------------ MENU PEDIDOS ------------------

async function menuPedidos(): Promise<void> {
  let volver = false;

  while (!volver) {
    console.log("\n------- PEDIDOS -------");
    console.log("1. Crear");
    console.log("2. Ver todos");
    console.log("3. Buscar por id");
    console.log("4. Actualizar");
    console.log("5. Eliminar");
    console.log("6. Volver");

    const opcion = await rl.question("\nElige una opcion: ");

    try {
      if (opcion === "1") {
        const usuarioId = Number(await rl.question("ID de usuario: "));
        const productoId = Number(await rl.question("ID de producto: "));
        const cantidad = Number(await rl.question("Cantidad: "));
        const fecha = await rl.question("Fecha (YYYY-MM-DD): ");
        console.log("\nPedido creado:", await pedidoService.agregar(usuarioId, productoId, cantidad, fecha));
      } else if (opcion === "2") {
        console.log(await pedidoService.listar());
      } else if (opcion === "3") {
        const id = Number(await rl.question("ID: "));
        console.log(await pedidoService.buscarPorId(id));
      } else if (opcion === "4") {
        const id = Number(await rl.question("ID a actualizar: "));
        const usuarioId = Number(await rl.question("Nuevo ID de usuario: "));
        const productoId = Number(await rl.question("Nuevo ID de producto: "));
        const cantidad = Number(await rl.question("Nueva cantidad: "));
        const fecha = await rl.question("Nueva fecha: ");
        console.log("\nActualizado:", await pedidoService.actualizar(id, usuarioId, productoId, cantidad, fecha));
      } else if (opcion === "5") {
        const id = Number(await rl.question("ID a eliminar: "));
        await pedidoService.eliminar(id);
        console.log("\nPedido eliminado");
      } else if (opcion === "6") {
        volver = true;
      } else {
        console.log("\nOpcion invalida");
      }
    } catch (error) {
      console.log("\nError:", (error as Error).message);
    }
  }
}