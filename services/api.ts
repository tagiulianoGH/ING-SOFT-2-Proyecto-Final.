// api.ts

// URL base de la API FakeStore
const URL_BASE = 'https://fakestoreapi.com/products';

/**
 * Interfaz que define la estructura de datos de un item.
 * Representa la información completa que se maneja en la aplicación.
 */
export interface Produc {
  id?: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
}

/**
 * Obtiene todos los items disponibles desde el servidor.
 * Realiza una petición GET a la API y retorna un array con todos los items.
 * 
 * @returns Promise que resuelve con un array de items
 * @throws Error si la petición HTTP falla
 */
export const obtenerProducs = async (): Promise<Produc[]> => {
  const respuesta = await fetch(URL_BASE);
  if (!respuesta.ok) throw new Error('Error al obtener productos');
  return await respuesta.json();
};

/**
 * Obtiene la información detallada de un item específico por su identificador.
 * Realiza una petición GET a la ruta del item individual.
 * 
 * @param id - Identificador único del item a obtener
 * @returns Promise que resuelve con el objeto del item
 * @throws Error si la petición HTTP falla o el item no existe
 */
export const obtenerProducPorId = async (id: number): Promise<Produc> => {
  const respuesta = await fetch(`${URL_BASE}/${id}`);
  if (!respuesta.ok) throw new Error('Error al obtener el producto');
  return await respuesta.json();
};

/**
 * Crea un nuevo item en el servidor.
 * Envía una petición POST con los datos del nuevo item.
 * 
 * @param produc - Objeto con los datos del nuevo item a crear
 * @returns Promise que resuelve con el item creado (incluye el ID asignado)
 * @throws Error si la petición HTTP falla o los datos son inválidos
 */
export const crearProduc = async (produc: Produc): Promise<Produc> => {
  const respuesta = await fetch(URL_BASE, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(produc),
  });
  if (!respuesta.ok) throw new Error('Error al crear el producto');
  return await respuesta.json();
};

/**
 * Actualiza la información de un item existente.
 * Envía una petición PUT con los nuevos datos del item.
 * 
 * @param id - Identificador único del item a actualizar
 * @param produc - Objeto con los campos a modificar (parcial)
 * @returns Promise que resuelve con el item actualizado
 * @throws Error si la petición HTTP falla o el item no existe
 */
export const actualizarProduc = async (id: number, produc: Partial<Produc>): Promise<Produc> => {
  const respuesta = await fetch(`${URL_BASE}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(produc),
  });
  if (!respuesta.ok) throw new Error('Error al actualizar el producto');
  return await respuesta.json();
};

/**
 * Elimina un item del servidor.
 * Envía una petición DELETE para remover el item especificado.
 * 
 * @param id - Identificador único del item a eliminar
 * @returns Promise que resuelve con el item eliminado
 * @throws Error si la petición HTTP falla o el item no existe
 */
export const eliminarProduc = async (id: number): Promise<Produc> => {
  const respuesta = await fetch(`${URL_BASE}/${id}`, {
    method: 'DELETE',
  });
  if (!respuesta.ok) throw new Error('Error al eliminar el producto');
  return await respuesta.json();
};
