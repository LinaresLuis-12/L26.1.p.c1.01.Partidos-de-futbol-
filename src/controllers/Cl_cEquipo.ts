import Cl_mEquipo from "../models/Cl_mEquipo.js";
import Cl_vEquipo from "../views/Cl_vEquipo.js";
import Cl_cJuego from "./Cl_cJuego.js";

export default class Cl_cEquipo {
    private modelo: Cl_mEquipo;
    private vista: Cl_vEquipo;

    constructor() {
        this.modelo = new Cl_mEquipo();
        this.vista = new Cl_vEquipo();
        this.vista.controlador(this);
    }

    nuevoJuego(): void {
        new Cl_cJuego(this);
    }

    procesarJuego(juego: any): void {
        if (juego !== null) {
            this.modelo.procesarJuego(juego);
            this.vista.reportar(
                this.modelo.porcentajeGanados(),
                this.modelo.obtenerTotalJuegos()
            );
        }
    }
}