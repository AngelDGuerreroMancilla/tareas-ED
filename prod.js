class Producto {
    constructor(codigo, nombre, cantidad, costo) {
        this.codigo = codigo;
        this.nombre = nombre;
        this.cantidad = cantidad;
        this.costo = costo;
    }

    infoHtml() {
        return `
            <div style="border: 1px solid #ccc; padding: 10px; margin-top: 5px; border-radius: 5px;">
                <p><strong>Código:</strong> ${this.codigo} | <strong>Nombre:</strong> ${this.nombre} | <strong>Cantidad:</strong> ${this.cantidad} | <strong>Costo:</strong> $${this.costo}</p>
            </div>
        `;
    }
}