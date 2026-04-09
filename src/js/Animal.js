class Animal {
    constructor(id, nombre, especie, claseDelAnimal) {
        this.id = id;
        this.nombre= nombre;
        this.especie = especie;
        this.claseDelAnimal = claseDelAnimal;
    }
    mostrarInformacion(){
        console.log(`ID: ${this.id} | Nombre: ${this.nombre} 
        | Especie: ${this.especie} | Clase: ${this.claseDelAnimal}`);
    }
    getNombre(){
        return this.nombre;
    }
    getEspecie(){
        return this.especie;
    }
    getClase(){
        return this.claseDelAnimal;
    }
    
}