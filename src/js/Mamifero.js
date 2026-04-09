class Mamifero extends Animal {
    constructor(id, nombre, especie) {
       super(id, nombre, especie, "Mamifero");
       this.esMamifero = true;
    }

    emitirSonido(){
        console.log("Hace como un Mamifero");
        
    }
    tipoMovimiento(){
        return "Camina sobre cuatro patas";
    }
    mostrarInformacion(){
        console.log(`ID: ${this.id} | Nombre: ${this.nombre} | Especie: ${this.especie} |
           Tipo de movimiento es: ${this.tipoMovimiento()} `);
    }

}

// Pensar en el constructor de Mamifero como una ventanilla de entrada. Cuando tú creas
//un nuevo mamífero, le entregas el id, el nombre y la especie.

//Pero, como Mamifero hereda de Animal, la clase Animal es la que realmente "dueña" de
//esas propiedades. Por eso usas super(): para pasar esos datos hacia arriba por un
//túnel.