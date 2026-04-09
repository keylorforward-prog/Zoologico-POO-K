class Reptil extends Animal{
    constructor(id, nombre, especie) {
        super (id, nombre, especie, "Reptil")

        this.esUnReptil = true;
    }
    
    emitirSonido(){
        console.log("Hace como reptil");
        
    }
    tipoDesplazamiento(){
        return("Reptación o caminata sobre extremidades cortas");
        
    }

    mostrarInformacion(){
        console.log(`ID: ${this.id} | Su Nombre es: ${this.nombre}
            | Especie es: ${this.especie} | Desplazamiento es: ${this.tipoDesplazamiento()}`);
        
    }

}