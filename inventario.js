class Inventario {
    constructor() {
        this.productos = [];
    }

    agregar(producto) {
        this.productos.push(producto);
    }

    agregarInicio(producto) {
        for (let i = this.productos.length; i > 0; i--) {
            this.productos[i] = this.productos[i - 1];
        }
        this.productos[0] = producto;
    }

    buscar(codigo) {
        for (let i = 0; i < this.productos.length; i++) {
            if (this.productos[i].codigo === codigo) {
                return this.productos[i];
            }
        }
        return null;
    }

    eliminar(codigo) {
        let indiceAEliminar = -1;
        for (let i = 0; i < this.productos.length; i++) {
            if (this.productos[i].codigo === codigo) {
                indiceAEliminar = i;
                break;
            }
        }
        if (indiceAEliminar !== -1) {
            for (let i = indiceAEliminar; i < this.productos.length - 1; i++) {
                this.productos[i] = this.productos[i + 1];
            }
            this.productos.pop();
        }
    }

    insertar(producto, posicion) {
        if (posicion >= 0 && posicion <= this.productos.length) {
            for (let i = this.productos.length; i > posicion; i--) {
                this.productos[i] = this.productos[i - 1];
            }
            this.productos[posicion] = producto;
        }
    }

    extraerPrimero() {
        if (this.productos.length === 0) {
            return null;
        }
        const primerProducto = this.productos[0];
        for (let i = 0; i < this.productos.length - 1; i++) {
            this.productos[i] = this.productos[i + 1];
        }
        this.productos.pop();
        return primerProducto;
    }

    listar() {
        let listaTexto = "";
        if (this.productos.length === 0) {
            return "El inventario está vacío.\n";
        }
        for (let i = 0; i < this.productos.length; i++) {
            listaTexto += this.productos[i].info() + "\n";
        }
        return listaTexto;
    }
}
