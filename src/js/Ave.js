class Ave extends Animal {
    constructor(id, nombre, especie) {
        super (id, nombre, especie, "Ave")

        this.esUnaAve = true;
    }
    emitirSonido(){
        console.log("Hace como Ave");
        
    }
    volar(){
        return("Si vuela")
    }
    mostrarInformacion(){
        console.log(`ID: ${this.id} | Nombre: ${this.nombre} | Especie: 
            ${this.especie} | Puede volar: ${this.volar()}`);
    }
    
}