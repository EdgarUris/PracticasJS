/**
 * ============================================================
 *  storage.js — Guardar el carrito en localStorage
 * ============================================================
 *
 * localStorage sólo guarda texto, así que el carrito pasa por:
 *
 *   guardar:  arreglo → JSON.stringify → btoa (Base64) → localStorage
 *   leer:     localStorage → atob → JSON.parse → arreglo
 */
export class CarritoStorage {

    /**
     * @param {string} key - La llave con la que se guarda en localStorage
     */
    constructor(key = 'cart') {
        this.key = key;
    }

    /**
     * Guarda el carrito codificado en Base64.
     *
     * @param {Array} carrito
     */
    setCarrito(carrito) {
        const json = JSON.stringify(carrito);
        // TODO: 1. Convertir el carrito a texto con JSON.stringify
        localStorage.setItem(this.key, btoa(json))
        // TODO: 2. Guardarlo con localStorage.setItem(this.key, btoa(...))
    }

    /**
     * Lee el carrito guardado.
     *
     * @returns {Array} El carrito, o un arreglo vacío si no hay nada guardado
     */
    getCarrito() {
        // TODO: 1. Leer el valor con localStorage.getItem(this.key)
        const carrito = localStorage.getItem(this.key);

        // TODO: 2. Si no hay nada (null), retornar []
        if(!carrito) return [];

        // TODO: 3. Decodificarlo con atob(...) y retornar JSON.parse(...)
        const jsonString = atob(carrito);
        return JSON.parse(jsonString);
    }
}

// Una sola instancia que comparten todas las páginas
export const storage = new CarritoStorage();
