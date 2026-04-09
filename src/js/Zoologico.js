class Zoologico {
    constructor(nombreZoo, animales=[]) {
        this.nombreZoo = nombreZoo;
        this.animales = animales;
    }

    agregarAnimal(animal){
        this.animales.push(animal);

    }
    eliminarAnimal(id){
        this.animales = this.animales.filter(animal => animal.id !== id);
        //El pop no acepta parametros
    }
    listarAnimales(){
        this.animales.forEach(animal => {
            console.log(`-${animal.nombre} (${animal.especie})`);
        })

    }
    buscarAnimal(id){ //Por Id 
        return this.animales.find(animal => animal.id === id) || null;

    }
    mostrarInformacion(){
        this.animales.forEach(animal => {
            console.log(`(${animal.especie}) (${animal.claseDelAnimal})`);
            
        })

    }

}