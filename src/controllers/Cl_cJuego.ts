import Cl_mJuego from "../models/Cl_mJuego.js";
import Cl_vJuego from "../views/Cl_vJuego.js";

export default class Cl_cJuego {
    private vista: Cl_vJuego;
    private lugarRetorno: any;

    constructor(lugarRetorno: any) {
        this.vista = new Cl_vJuego();
        this.vista.controlador(this);
        this.lugarRetorno = lugarRetorno;
        this.vista.mostrar(); 
    }

    aceptar(): void {
        let juego = new Cl_mJuego(this.vista.resultado);
        this.vista.ocultar();
        this.lugarRetorno.procesarJuego(juego);
    }

    cancelar(): void {
        this.vista.ocultar();
        this.lugarRetorno.procesarJuego(null);
    }
}