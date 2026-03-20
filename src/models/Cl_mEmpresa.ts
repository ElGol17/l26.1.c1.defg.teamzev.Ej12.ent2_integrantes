import Cl_mEmpleado from "./Cl_mEmpleado.js";

export default class Cl_mEmpresa{
    private _cantHombres: number;
    private _cantMujeres: number;
    private _mayorEmpleado: string;
    private _edadMayor: number;

    constructor() {
        this._cantHombres = 0;
        this._cantMujeres = 0;
        this._mayorEmpleado = "";
        this._edadMayor = 0;
    }
    get cantHombres(): number{
        return this._cantHombres;
    }
    get cantMujeres(): number{
        return this._cantMujeres;
    }
    get mayorEmpleado(): string{
        return this._mayorEmpleado;
    }
    get edadMayor(): number{
        return this._edadMayor;
    }
    prctHombres(): number{
        const total = this._cantHombres + this._cantMujeres;
        if (total === 0) {
            return 0;
        }
        else{
            const prct = (this._cantHombres / total) * 100;
            return Math.floor(prct * 100) / 100;
        }
    }
    prctMujeres(): number{
        const total = this._cantHombres + this._cantMujeres;
        if (total === 0) {
            return 0;
        }
        else{
            const prct = (this._cantMujeres / total) * 100;
            return Math.floor(prct * 100) / 100;
        }
    }
    procesarEmpleado(emp: Cl_mEmpleado): void{
        if(emp.sexo === "M"){
            this._cantHombres++;
        }
        else{
            if(emp.sexo === "F"){
                this._cantMujeres++;
            }
        }
        if(emp.edad > this._edadMayor){
            this._edadMayor = emp.edad;
            this._mayorEmpleado = emp.nombre;
        }
    }
    sexoMenosComun(): string{
        const s = (this._cantHombres - this.cantMujeres);
        switch (true){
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
