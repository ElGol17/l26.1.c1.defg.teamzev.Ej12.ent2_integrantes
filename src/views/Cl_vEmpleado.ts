export default class Cl_vEmpleado{
    inNombre: HTMLInputElement;
    inSexo: HTMLInputElement;
    inEdad: HTMLInputElement;
    btAceptar: any;
    btCancelar: any;
    vista: HTMLElement;
    constructor(){
        this.vista = document.getElementById("empleado") as HTMLElement;
        this.inNombre = document.getElementById("empleado_inNombre") as HTMLInputElement;
        this.inSexo = document.getElementById("empleado_inSexo") as HTMLInputElement;
        this.inEdad = document.getElementById("empleado_inEdad") as HTMLInputElement;
        this.btAceptar = document.getElementById("empleado_btAceptar");
        this.btCancelar = document.getElementById("empleado_btCancelar");
        this.mostrar();
    }
    get nombre(): string{
        return this.inNombre.value;
    }
    get sexo(): string{
        return this.inSexo.value.toUpperCase();
    }
    get edad(): number{
        return +this.inEdad.value;
    }
    mostrar(): void{
        if(this.vista === null) return;
        this.vista.hidden = false;
    }
    ocultar(): void{
        if(this.vista === null) return;
        this.vista.hidden = true;
    }
}