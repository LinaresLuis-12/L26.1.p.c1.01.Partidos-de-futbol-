export default class Cl_vJuego {
    vista;
    inResultado;
    btnAceptar;
    btnCancelar;
    constructor() {
        this.vista = document.getElementById("vista_juego");
        this.inResultado = document.getElementById("in_resultado");
        this.btnAceptar = document.getElementById("btn_aceptar");
        this.btnCancelar = document.getElementById("btn_cancelar");
    }
    get resultado() {
        return Number(this.inResultado?.value);
    }
    mostrar() {
        if (this.vista)
            this.vista.hidden = false;
    }
    ocultar() {
        if (this.vista)
            this.vista.hidden = true;
    }
    controlador(controlador) {
        if (this.btnAceptar) {
            this.btnAceptar.onclick = () => controlador.aceptar();
        }
        if (this.btnCancelar) {
            this.btnCancelar.onclick = () => controlador.cancelar();
        }
    }
}
//# sourceMappingURL=Cl_vJuego.js.map