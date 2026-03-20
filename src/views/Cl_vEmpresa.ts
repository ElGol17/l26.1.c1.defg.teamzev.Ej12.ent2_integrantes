import Cl_mEmpresa from "../models/Cl_mEmpresa.js";

export default class Cl_vEmpresa{
    btAgregarEmpleado: HTMLButtonElement;
    lblCantidadHombres: HTMLLabelElement;
    lblCantidadMujeres: HTMLLabelElement;
    lblPrctMujeres: HTMLLabelElement;
    lblNombreMayor: HTMLLabelElement;
    lblEdadMayor: HTMLLabelElement;
    lblSexoMenosComun: HTMLLabelElement;
    constructor(){
        this.btAgregarEmpleado = document.getElementById("body_btAgregarEmpleado") as HTMLButtonElement;
        this.lblCantidadHombres = document.getElementById("body_lblCantidadHombres") as HTMLLabelElement;
        this.lblCantidadMujeres = document.getElementById("body_lblCantidadMujeres") as HTMLLabelElement;
        this.lblPrctMujeres = document.getElementById("body_lblPrctMujeres") as HTMLLabelElement;
        this.lblNombreMayor = document.getElementById("body_lblNombreMayor") as HTMLLabelElement;
        this.lblEdadMayor = document.getElementById("body_lblEdadMayor") as HTMLLabelElement;
        this.lblSexoMenosComun = document.getElementById("body_lblSexoMenosComun") as HTMLLabelElement;
    }
    reportar({empresa}: { empresa: Cl_mEmpresa}): void{
        this.lblCantidadHombres!.innerHTML = `${empresa.cantHombres}`;
        this.lblCantidadMujeres!.innerHTML = `${empresa.cantMujeres}`;
        this.lblPrctMujeres!.innerHTML = `${empresa.prctMujeres()}`;
        this.lblNombreMayor!.innerHTML = `${empresa.mayorEmpleado}`;
        this.lblEdadMayor!.innerHTML = `${empresa.edadMayor}`;
        this.lblSexoMenosComun!.innerHTML = `${empresa.sexoMenosComun()}`;
    }
}
