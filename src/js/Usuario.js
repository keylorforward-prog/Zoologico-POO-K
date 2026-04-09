class Usuario {
    constructor(id, username, password, rol, estado= "Activo") {
        this.id = id;
        this.username = username;
        this.password = password;
        this.rol = rol;
        this.estado = estado;
    }

    crearUsuario(){ //Push 
        let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
        usuarios.push(this);
        localStorage.setItem("usuarios", JSON.stringify(usuarios));
    }
    iniciarSesion(){//traer Usuario LocalStorage
        let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
        return usuarios.find(u => u.username === this.username && 
            u.password === this.password) || null;
    }
    cerrarSesion(){// Log ("Cerrar Sesion")
        console.log("Cerrar Sesion");
    }
    mostrarInformacion(){ //INfo
        console.log(`ID: ${this.id} | Usuario: ${this.username} | Rol: ${this.rol} | Estado: ${this.estado}`);
    }
    getRol(){ //
        return this.rol;
    }
    
}