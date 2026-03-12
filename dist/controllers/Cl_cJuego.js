import Cl_mJuego from "../models/Cl_mJuego.js";
import Cl_vJuego from "../views/Cl_vJuego.js";
export default class Cl_cJuego {
    vista;
    lugarRetorno;
    constructor(lugarRetorno) {
        this.vista = new Cl_vJuego();
        this.vista.controlador(this);
        this.lugarRetorno = lugarRetorno;
        this.vista.mostrar(); // Muestra la pantallita de pedir datos
    }
    aceptar() {
        let juego = new Cl_mJuego(this.vista.resultado);
        this.vista.ocultar();
        this.lugarRetorno.procesarJuego(juego);
    }
    cancelar() {
        this.vista.ocultar();
        this.lugarRetorno.procesarJuego(null);
    }
}
//# sourceMappingURL=Cl_cJuego.js.map