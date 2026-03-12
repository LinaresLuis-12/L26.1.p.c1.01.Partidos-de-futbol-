export default class Cl_vEquipo {
    lblPorcentaje;
    lblTotalJuegos;
    btnNuevoJuego;
    constructor() {
        this.lblPorcentaje = document.getElementById("lbl_porcentaje");
        this.lblTotalJuegos = document.getElementById("lbl_totalJuegos");
        this.btnNuevoJuego = document.getElementById("btn_nuevoJuego");
    }
    reportar(porcentaje, totalJuegos) {
        if (this.lblPorcentaje)
            this.lblPorcentaje.innerHTML = porcentaje.toFixed(2);
        if (this.lblTotalJuegos)
            this.lblTotalJuegos.innerHTML = totalJuegos.toString();
    }
    controlador(controlador) {
        if (this.btnNuevoJuego) {
            this.btnNuevoJuego.onclick = () => controlador.nuevoJuego();
        }
    }
}
//# sourceMappingURL=Cl_vEquipo.js.map