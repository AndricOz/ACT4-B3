import {readFile, writeFile} from "fs/promises";
import {Usuario} from "../models/Usuario";

export class UsuarioRepository {

    // Dar la ruta de donde se almacenara mi archivo JSON
    private ruta = "./src/data/usuarios.json";

    //Metodo para obtener todos los usuarios
    async obtenerUsuarios(): Promise<Usuario[]> {
        try {
            const datos = await readFile(this.ruta, "utf-8");
            return JSON.parse(datos);
        } catch (error) {
            return [];
        }
    }

    //Metodo para guardar o actualizar usuarios
    async guardarUsuarios(usuarios: Usuario[]): Promise<void> {
        try {
            await writeFile(this.ruta, JSON.stringify(usuarios, null, 4));
        } catch (error) {
            console.error("Error al guardar el usuario!!!");
            throw error;
        }
}
}
