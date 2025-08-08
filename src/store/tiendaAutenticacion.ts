// Store de autenticación usando Zustand
// Maneja el estado de login/logout y persistencia en localStorage

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Usuario, EstadoAutenticacion } from '../types';
import usuariosData from '../data/usuarios.json';

// Interfaz para las acciones del store
interface AccionesAutenticacion {
  // Función para hacer login
  hacerLogin: (username: string, password: string) => Promise<boolean>;
  // Función para hacer logout
  hacerLogout: () => void;
  // Función para verificar si el usuario está autenticado
  verificarAutenticacion: () => boolean;
}

// Store combinando estado y acciones
type StoreAutenticacion = EstadoAutenticacion & AccionesAutenticacion;

// Crear el store con persistencia
export const usarTiendaAutenticacion = create<StoreAutenticacion>()(
  persist(
    (set, get) => ({
      // Estado inicial
      usuario: null,
      autenticado: false,
      cargando: false,

      // Función para hacer login
      hacerLogin: async (username: string, password: string) => {
        set({ cargando: true });
        
        try {
          // Simular delay de red (como si fuera una API real)
          await new Promise(resolve => setTimeout(resolve, 1000));
          
          // Buscar usuario en los datos mock
          const usuarioEncontrado = usuariosData.usuarios.find(
            (user: any) => 
              user.username === username && 
              user.password === password &&
              user.activo === true
          ) as Usuario | undefined;

          if (usuarioEncontrado) {
            // Login exitoso
            set({
              usuario: usuarioEncontrado,
              autenticado: true,
              cargando: false
            });
            
            console.log('Login exitoso:', usuarioEncontrado.nombre);
            return true;
          } else {
            // Login fallido
            set({
              usuario: null,
              autenticado: false,
              cargando: false
            });
            
            console.log('Login fallido: credenciales incorrectas');
            return false;
          }
        } catch (error) {
          // Error en el login
          console.error('Error en login:', error);
          set({
            usuario: null,
            autenticado: false,
            cargando: false
          });
          return false;
        }
      },

      // Función para hacer logout
      hacerLogout: () => {
        set({
          usuario: null,
          autenticado: false,
          cargando: false
        });
        
        console.log('Logout realizado');
      },

      // Función para verificar autenticación
      verificarAutenticacion: () => {
        const estado = get();
        return estado.autenticado && estado.usuario !== null;
      }
    }),
    {
      // Configuración de persistencia
      name: 'autenticacion-storage', // Nombre en localStorage
      partialize: (state) => ({
        // Solo persistir estos campos
        usuario: state.usuario,
        autenticado: state.autenticado
      })
    }
  )
); 