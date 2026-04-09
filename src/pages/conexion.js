// ===== ANIMALES =====
const animal1 = new Animal(1, "León", "Panthera leo", "Mamífero");
const animal2 = new Animal(2, "Águila", "Aquila chrysaetos", "Ave");
const animal3 = new Animal(3, "Cocodrilo", "Crocodylus acutus", "Reptil");

// ===== ZOOLOGICO =====
const zoo = new Zoologico("Zoo Nacional");

zoo.agregarAnimal(animal1);
zoo.agregarAnimal(animal2);
zoo.agregarAnimal(animal3);

zoo.listarAnimales();
zoo.buscarAnimal(1);
zoo.eliminarAnimal(2);
zoo.mostrarInformacion();

// ===== USUARIOS =====
const usuario1 = new Usuario(1, "admin", "1234", "Administrador");
const usuario2 = new Usuario(2, "juan", "5678", "Empleado");

usuario1.crearUsuario();
usuario2.crearUsuario();

usuario1.iniciarSesion();
usuario1.cerrarSesion();
usuario1.mostrarInformacion();
usuario1.getRol();