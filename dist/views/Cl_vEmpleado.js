export default class Cl_vEmpleado {
    inNombre;
    inSexo;
    inEdad;
    btAceptar;
    btCancelar;
    vista;
    constructor() {
        this.vista = document.getElementById("empleado");
        this.inNombre = document.getElementById("empleado_inNombre");
        this.inSexo = document.getElementById("empleado_inSexo");
        this.inEdad = document.getElementById("empleado_inEdad");
        this.btAceptar = document.getElementById("empleado_btAceptar");
        this.btCancelar = document.getElementById("empleado_btCancelar");
        this.mostrar();
    }
    get nombre() {
        return this.inNombre.value;
    }
    get sexo() {
        return this.inSexo.value.toUpperCase();
    }
    get edad() {
        return +this.inEdad.value;
    }
    mostrar() {
        if (this.vista === null)
            return;
        this.vista.hidden = false;
    }
    ocultar() {
        if (this.vista === null)
            return;
        this.vista.hidden = true;
    }
}
//# sourceMappingURL=Cl_vEmpleado.js.map