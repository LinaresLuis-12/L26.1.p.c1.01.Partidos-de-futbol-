export default class Cl_vJuego {
    private vista: HTMLElement | null;
    private inResultado: HTMLInputElement | null;
    private btnAceptar: HTMLButtonElement | null;
    private btnCancelar: HTMLButtonElement | null;

    constructor() {
        this.vista = document.getElementById("vista_juego");
        this.inResultado = document.getElementById("in_resultado") as HTMLInputElement;
        this.btnAceptar = document.getElementById("btn_aceptar") as HTMLButtonElement;
        this.btnCancelar = document.getElementById("btn_cancelar") as HTMLButtonElement;
    }

    get resultado(): number {
        return Number(this.inResultado?.value);
    }

    mostrar(): void {
        if (this.vista) this.vista.hidden = false;
    }

    ocultar(): void {
        if (this.vista) this.vista.hidden = true;
    }

    controlador(controlador: any): void {
        if (this.btnAceptar) {
            this.btnAceptar.onclick = () => controlador.aceptar();
        }
        if (this.btnCancelar) {
            this.btnCancelar.onclick = () => controlador.cancelar();
        }
    }
}