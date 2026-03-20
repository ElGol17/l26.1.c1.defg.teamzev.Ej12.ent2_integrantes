export default class Cl_vEmpresa {
    btAgregarEmpleado;
    lblCantidadHombres;
    lblCantidadMujeres;
    lblPrctMujeres;
    lblNombreMayor;
    lblEdadMayor;
    lblSexoMenosComun;
    constructor() {
        this.btAgregarEmpleado = document.getElementById("body_btAgregarEmpleado");
        this.lblCantidadHombres = document.getElementById("body_lblCantidadHombres");
        this.lblCantidadMujeres = document.getElementById("body_lblCantidadMujeres");
        this.lblPrctMujeres = document.getElementById("body_lblPrctMujeres");
        this.lblNombreMayor = document.getElementById("body_lblNombreMayor");
        this.lblEdadMayor = document.getElementById("body_lblEdadMayor");
        this.lblSexoMenosComun = document.getElementById("body_lblSexoMenosComun");
    }
    reportar({ empresa }) {
        this.lblCantidadHombres.innerHTML = `${empresa.cantHombres}`;
        this.lblCantidadMujeres.innerHTML = `${empresa.cantMujeres}`;
        this.lblPrctMujeres.innerHTML = `${empresa.prctMujeres()}`;
        this.lblNombreMayor.innerHTML = `${empresa.mayorEmpleado}`;
        this.lblEdadMayor.innerHTML = `${empresa.edadMayor}`;
        this.lblSexoMenosComun.innerHTML = `${empresa.sexoMenosComun()}`;
    }
}
//# sourceMappingURL=Cl_vEmpresa.js.map