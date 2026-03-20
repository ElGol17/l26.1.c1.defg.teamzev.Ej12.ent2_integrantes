export default class Cl_mEmpleado{
    private _nombre: string = "";
    private _sexo: string = "";
    private _edad: number = 0;
    constructor({nombre, sexo, edad}: {nombre: string, sexo: "M" | "F", edad: number}){
        this._nombre = nombre;
        this._sexo = sexo;
        this._edad = edad;
    }
    get nombre(): string{
        return this._nombre;
    }
    set nombre(nombre: string){
        this._nombre = nombre;
    }
    get sexo(): string{
        return this._sexo;
    }
    set sexo(sexo: string){
        this._sexo = sexo;
    }
    get edad(): number{
        return this._edad;
    }
    set edad(edad: number){
        this._edad = edad;
    }
}