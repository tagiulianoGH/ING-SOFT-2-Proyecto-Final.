// screens/PantallaListaProductos.tsx

import React, { useEffect, useState } from 'react';
import { View, StyleSheet, Text, ActivityIndicator, TouchableOpacity } from 'react-native';
import { useIsFocused } from '@react-navigation/native';
import { obtenerProductos, Producto } from '../services/api';
import ListaProductos from '../components/ListaProductos';

/**
 * Pantalla principal que muestra la lista de productos con botón para crear nuevos.
 */
export default function PantallaListaProductos({ navigation }: any) {
  const [productos, setProductos] = useState<Producto[]>([]);
  const [cargando, setCargando] = useState(true);
  const isFocused = useIsFocused();

  useEffect(() => {
    if (isFocused) {
      cargarProductos();
    }
  }, [isFocused]);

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
        <TouchableOpacity style={styles.botonCrear} onPress={() => navigation.navigate('PantallaCrearProducto')}>
          <Text style={styles.botonCrearTexto}>Crear producto</Text>
        </TouchableOpacity>
      ),
    });
  }, [navigation]);

  const cargarProductos = () => {
    setCargando(true);
    obtenerProductos()
      .then(setProductos)
      .catch((error) => console.error('Error al cargar productos:', error))
      .finally(() => setCargando(false));
  };

  const manejarSeleccion = (id: number) => {
    navigation.navigate('PantallaDetalleProducto', { id });
  };

  return (
    <View style={styles.container}>
      {cargando ? (
        <View style={styles.centered}>
          <ActivityIndicator size="large" color="#007AFF" />
          <Text style={styles.loading}>Cargando productos...</Text>
        </View>
      ) : (
        <ListaProductos productos={productos} onSeleccionar={manejarSeleccion} />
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