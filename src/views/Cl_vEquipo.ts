export default class Cl_vEquipo {
    private lblPorcentaje: HTMLElement | null;
    private lblTotalJuegos: HTMLElement | null;
    private btnNuevoJuego: HTMLButtonElement | null;

    constructor() {
        this.lblPorcentaje = document.getElementById("lbl_porcentaje");
        this.lblTotalJuegos = document.getElementById("lbl_totalJuegos");
        this.btnNuevoJuego = document.getElementById("btn_nuevoJuego") as HTMLButtonElement;
    }

    reportar(porcentaje: number, totalJuegos: number): void {
        if (this.lblPorcentaje) this.lblPorcentaje.innerHTML = porcentaje.toFixed(2);
        if (this.lblTotalJuegos) this.lblTotalJuegos.innerHTML = totalJuegos.toString();
    }

    controlador(controlador: any): void {
        if (this.btnNuevoJuego) {
            this.btnNuevoJuego.onclick = () => controlador.nuevoJuego();
        }
    }
}