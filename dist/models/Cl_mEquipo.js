export default class Cl_mEquipo {
    cntPartidos;
    cntGanados;
    constructor() {
        this.cntPartidos = 0;
        this.cntGanados = 0;
    }
    procesarJuego(j) {
        this.cntPartidos++;
        if (j.resultado === 1) {
            this.cntGanados++;
        }
    }
    porcentajeGanados() {
        if (this.cntPartidos === 0)
            return 0;
        return (this.cntGanados / this.cntPartidos) * 100;
    }
    obtenerTotalJuegos() {
        return this.cntPartidos;
    }
}
//# sourceMappingURL=Cl_mEquipo.js.map