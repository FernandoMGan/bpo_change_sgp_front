// Store de idioma usando Zustand
// Maneja el cambio de idioma y las traducciones

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Idioma, Traducciones } from '../types';
import traduccionesData from '../data/traducciones.json';

// Interfaz para las acciones del store
interface AccionesIdioma {
  // Función para cambiar idioma
  cambiarIdioma: (idioma: Idioma) => void;
  // Función para obtener texto traducido
  obtenerTexto: (clave: string) => string;
  // Función para obtener el idioma actual
  obtenerIdiomaActual: () => Idioma;
}

// Store combinando estado y acciones
type StoreIdioma = {
  idiomaActual: Idioma;
  traducciones: Traducciones;
} & AccionesIdioma;

// Crear el store con persistencia
export const usarTiendaIdioma = create<StoreIdioma>()(
  persist(
    (set, get) => ({
      // Estado inicial
      idiomaActual: 'es', // Español por defecto
      traducciones: traduccionesData,

      // Función para cambiar idioma
      cambiarIdioma: (idioma: Idioma) => {
        set({ idiomaActual: idioma });
        console.log('Idioma cambiado a:', idioma);
      },

      // Función para obtener texto traducido
      obtenerTexto: (clave: string) => {
        const estado = get();
        const idioma = estado.idiomaActual;
        const traducciones = estado.traducciones;
        
        // Obtener el texto del idioma actual
        const texto = traducciones[idioma]?.[clave];
        
        // Si no existe, devolver la clave o texto en español
        if (!texto) {
          console.warn(`Traducción no encontrada para clave: ${clave} en idioma: ${idioma}`);
          return traducciones.es?.[clave] || clave;
        }
        
        return texto;
      },

      // Función para obtener el idioma actual
      obtenerIdiomaActual: () => {
        return get().idiomaActual;
      }
    }),
    {
      // Configuración de persistencia
      name: 'idioma-storage', // Nombre en localStorage
      partialize: (state) => ({
        // Solo persistir el idioma actual
        idiomaActual: state.idiomaActual
      })
    }
  )
); 