export default class Cl_mEmpresa {
    _cantHombres;
    _cantMujeres;
    _mayorEmpleado;
    _edadMayor;
    constructor() {
        this._cantHombres = 0;
        this._cantMujeres = 0;
        this._mayorEmpleado = "";
        this._edadMayor = 0;
    }
    get cantHombres() {
        return this._cantHombres;
    }
    get cantMujeres() {
        return this._cantMujeres;
    }
    get mayorEmpleado() {
        return this._mayorEmpleado;
    }
    get edadMayor() {
        return this._edadMayor;
    }
    prctHombres() {
        const total = this._cantHombres + this._cantMujeres;
        if (total === 0) {
            return 0;
        }
        else {
            const prct = (this._cantHombres / total) * 100;
            return Math.floor(prct * 100) / 100;
        }
    }
    prctMujeres() {
        const total = this._cantHombres + this._cantMujeres;
        if (total === 0) {
            return 0;
        }
        else {
            const prct = (this._cantMujeres / total) * 100;
            return Math.floor(prct * 100) / 100;
        }
    }
    procesarEmpleado(emp) {
        if (emp.sexo === "M") {
            this._cantHombres++;
        }
        else {
            if (emp.sexo === "F") {
                this._cantMujeres++;
            }
        }
        if (emp.edad > this._edadMayor) {
            this._edadMayor = emp.edad;
            this._mayorEmpleado = emp.nombre;
        }
    }
    sexoMenosComun() {
        const s = (this._cantHombres - this.cantMujeres);
        switch (true) {
            case s > 0:
                return "Mujeres";
            case s < 0:
                return "Hombres";
            case s === 0:
                return "Ambos son iguales";
            default:
                return "Error";
        }
    }
}
//# sourceMappingURL=Cl_mEmpresa.js.map