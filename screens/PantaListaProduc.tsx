// screens/PantaListaProduc.tsx

import React, { useEffect, useState } from 'react';
import { View, StyleSheet, Text, ActivityIndicator, TouchableOpacity } from 'react-native';
import { useIsFocused } from '@react-navigation/native';
import { obtenerProducs, Produc } from '../services/api';
import ListaProduc from '../components/ListaProduc';

/**
 * PantaListaProduc
 * 
 * Vista principal de la aplicación que despliega el catálogo completo de items.
 * Incluye un control de navegación para acceder a la funcionalidad de registro de nuevos elementos.
 * 
 * Funcionalidades:
 * - Carga automática de items al enfocar la pantalla
 * - Visualización de estado de carga durante la obtención de datos
 * - Navegación hacia la vista de creación de nuevos items
 * - Selección de items individuales para ver detalles
 */
export default function PantaListaProduc({ navigation }: any) {
  const [producs, setProducs] = useState<Produc[]>([]);
  const [cargando, setCargando] = useState(true);
  const isFocused = useIsFocused();

  /**
   * Efecto que se ejecuta cuando la pantalla recibe el foco.
   * Recarga los items desde la API cada vez que el usuario regresa a esta vista.
   */
  useEffect(() => {
    if (isFocused) {
      cargarProducs();
    }
  }, [isFocused]);

  /**
   * Configuración del encabezado de navegación.
   * Establece el estilo del título y agrega el botón de acción en la barra superior.
   */
  useEffect(() => {
    navigation.setOptions({
      headerTitleStyle: {
        fontFamily: 'Georgia',
        fontWeight: 'bold',
      },
      headerTitleAlign: 'center',
      headerStyle: {
        backgroundColor: '#DC143C',
      },
      headerRight: () => (
        <TouchableOpacity style={styles.botonCrear} onPress={() => navigation.navigate('PantaCrearProduc')}>
          <Text style={styles.botonCrearTexto}>Crear producto</Text>
        </TouchableOpacity>
      ),
    });
  }, [navigation]);

  /**
   * Realiza la solicitud HTTP para obtener todos los items disponibles.
   * Maneja los estados de carga y errores durante el proceso.
   */
  const cargarProducs = () => {
    setCargando(true);
    obtenerProducs()
      .then(setProducs)
      .catch((error) => console.error('Error al cargar productos:', error))
      .finally(() => setCargando(false));
  };

  /**
   * Gestiona la selección de un item de la lista.
   * Navega hacia la vista de detalles del item seleccionado.
   * 
   * @param id - Identificador único del item seleccionado
   */
  const manejarSeleccion = (id: number) => {
    navigation.navigate('PantaDetalleProduc', { id });
  };

  return (
    <View style={styles.container}>
      {cargando ? (
        <View style={styles.centered}>
          <ActivityIndicator size="large" color="#007AFF" />
          <Text style={styles.loading}>Cargando productos...</Text>
        </View>
      ) : (
        <ListaProduc producs={producs} onSeleccionar={manejarSeleccion} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#B22222',
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loading: {
    marginTop: 10,
    fontSize: 16,
    color: '#FFFFFF',
    fontFamily: 'Georgia',
  },
  botonCrear: {
    marginRight: 16,
    backgroundColor: '#007AFF',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#000000',
    overflow: 'hidden',
  },
  botonCrearTexto: {
    fontSize: 15,
    color: '#000000',
    fontWeight: '600',
    fontFamily: 'Georgia',
  },
});

