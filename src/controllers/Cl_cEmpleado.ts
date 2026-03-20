import Cl_mEmpleado from "../models/Cl_mEmpleado.js";
import vista from "../views/Cl_vEmpleado.js";

export default class Cl_cEmpleado{
    private vista = new vista();
    callback: (empleado: Cl_mEmpleado | null) => void;
    constructor({callback}: {callback: (empleado: Cl_mEmpleado | null) => void}) {
        this.callback = callback;
        this.vista.btCancelar.onclick = () => this.btCancelarOnClick();
        this.vista.btAceptar.onclick = () => this.btAceptarOnClick();
    }
    btCancelarOnClick(){
        this.callback(null);
        this.vista.ocultar();
     }
    btAceptarOnClick(){
        this.callback(new Cl_mEmpleado({ nombre: this.vista.nombre, sexo: this.vista.sexo as 'M' | 'F', edad: this.vista.edad}));
        this.vista.ocultar();
    }
}