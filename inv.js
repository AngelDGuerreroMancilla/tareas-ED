class Inventario {
    constructor() {
        this.productos = [];
    }

    agregar(producto) {
        let low = 0;
        let high = this.productos.length - 1;
        let pos = this.productos.length;

        while (low <= high) {
            let mid = Math.floor((low + high) / 2);
            if (this.productos[mid].codigo === producto.codigo) {
                return false; 
            } else if (this.productos[mid].codigo < producto.codigo) {
                low = mid + 1;
            } else {
                high = mid - 1;
                pos = mid;
            }
        }
        
        this.productos.push(null);
        for (let i = this.productos.length - 1; i > pos; i--) {
            this.productos[i] = this.productos[i - 1];
        }
        this.productos[pos] = producto;
        return true;
    }

    buscar(codigo) {
        let low = 0;
        let high = this.productos.length - 1;

        while (low <= high) {
            let mid = Math.floor((low + high) / 2);
            let guess = this.productos[mid];

            if (guess.codigo === codigo) {
                return guess;
            }
            if (guess.codigo > codigo) {
                high = mid - 1;
            } else {
                low = mid + 1;
            }
        }
        return null;
    }

    eliminar(codigo) {
        let index = -1;
        let low = 0;
        let high = this.productos.length - 1;
        while (low <= high) {
            let mid = Math.floor((low + high) / 2);
            if (this.productos[mid].codigo === codigo) {
                index = mid;
                break;
            } else if (this.productos[mid].codigo < codigo) {
                low = mid + 1;
            } else {
                high = mid - 1;
            }
        }

        if (index === -1) {
            return null;
        }
        
        const productoEliminado = this.productos[index];
        for (let i = index; i < this.productos.length - 1; i++) {
            this.productos[i] = this.productos[i + 1];
        }
        this.productos.pop();
        return productoEliminado;
    }

    extraerPrimero() {
        if (this.productos.length === 0) return null;
        return this.productos.shift();
    }

    extraerUltimo() {
        if (this.productos.length === 0) return null;
        return this.productos.pop();
    }

    listar() {
        if (this.productos.length === 0) return "<h4>El inventario está vacío.</h4>";
        let html = "<h3>Listado de Productos</h3>";
        for (let i = 0; i < this.productos.length; i++) {
            html += this.productos[i].infoHtml();
        }
        return html;
    }

    listarInverso() {
        if (this.productos.length === 0) return "<h4>El inventario está vacío.</h4>";
        let html = "<h3>Listado de Productos (Inverso)</h3>";
        for (let i = this.productos.length - 1; i >= 0; i--) {
            html += this.productos[i].infoHtml();
        }
        return html;
    }
}