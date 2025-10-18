import { Producto } from './prod.js';

export class Inventario {
    constructor() {
        this.primero = null;
    }


    agregar(producto) {
        if (this.primero === null) {
            this.primero = producto;
        } else {
            let aux = this.primero;
            while (aux.siguiente !== null) {
                aux = aux.siguiente;
            }
            aux.siguiente = producto;
        }
    }

    agregarInicio(producto) {
        producto.siguiente = this.primero;
        this.primero = producto;
    }

    insertarEn(pos, producto) {
        if (pos <= 1 || this.primero === null) {
            this.agregarInicio(producto);
            return;
        }

        let actual = this.primero;
        let contador = 1;
        while (actual !== null && contador < pos - 1) {
            actual = actual.siguiente;
            contador++;
        }

        if (actual === null) {
            this.agregar(producto); 
        } else {
            producto.siguiente = actual.siguiente;
            actual.siguiente = producto;
        }
    }


    buscar(codigo) {
        let actual = this.primero;
        while (actual !== null) {
            if (actual.codigo === codigo) return actual;
            actual = actual.siguiente;
        }
        return null;
    }


    eliminar(codigo) {
        if (this.primero === null) return null;

 
        if (this.primero.codigo === codigo) {
            const eliminado = this.primero;
            this.primero = this.primero.siguiente;
            eliminado.siguiente = null;
            return eliminado;
        }


        let actual = this.primero;
        while (actual.siguiente !== null) {
            if (actual.siguiente.codigo === codigo) {
                const eliminado = actual.siguiente;
                actual.siguiente = actual.siguiente.siguiente;
                eliminado.siguiente = null;
                return eliminado;
            }
            actual = actual.siguiente;
        }
        return null;
    }


    extraerPrimero() {
        if (this.primero === null) return null;
        const extraido = this.primero;
        this.primero = this.primero.siguiente;
        extraido.siguiente = null;
        return extraido;
    }


    listar() {
        let actual = this.primero;
        let html = "<h3>Listado de productos:</h3>";
        while (actual !== null) {
            html += actual.infoHTML();
            actual = actual.siguiente;
        }
        return html || "<p>Inventario vacío</p>";
    }


    listarInverso(nodo = this.primero) {
        if (nodo === null) return "";
        return this.listarInverso(nodo.siguiente) + nodo.infoHTML();
    }
}
