// screens/PantaDetalleProduc.tsx

import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  ActivityIndicator,
  Text,
  Modal,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import {
  obtenerProducPorId,
  eliminarProduc,
  Produc,
} from '../services/api';
import DatosProduc from '../components/datosProduc';

/**
 * PantaDetalleProduc
 * 
 * Vista dedicada a exhibir la información completa de un item específico.
 * Permite realizar acciones de modificación y eliminación sobre el item seleccionado.
 * 
 * Características:
 * - Carga dinámica de datos al recibir el foco
 * - Manejo de estados de carga y errores
 * - Confirmación visual tras operaciones exitosas
 * - Navegación hacia la vista de edición
 */
export default function PantaDetalleProduc({ route, navigation }: any) {
  const { id } = route.params;
  const [produc, setProduc] = useState<Produc | null>(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [mostrarPopup, setMostrarPopup] = useState(false);

  /**
   * Efecto que se ejecuta cuando la pantalla recibe el foco.
   * Obtiene los datos del item desde la API utilizando su identificador.
   */
  useFocusEffect(
    React.useCallback(() => {
      setCargando(true);
      obtenerProducPorId(id)
        .then((data) => {
          setProduc(data);
          setError(null);
        })
        .catch(() => {
          setError('No se pudo cargar el producto.');
          setProduc(null);
        })
        .finally(() => setCargando(false));
    }, [id])
  );

  /**
   * Procesa la eliminación del item actual.
   * Realiza la petición HTTP de eliminación y muestra una confirmación visual.
   * Navega automáticamente hacia atrás tras una operación exitosa.
   */
  const manejarEliminar = () => {
    eliminarProduc(id)
      .then(() => {
        setMostrarPopup(true);
        setTimeout(() => {
          setMostrarPopup(false);
          navigation.goBack();
        }, 1500);
      })
      .catch(() => {
        setError('No se pudo eliminar el producto.');
      });
  };

  /**
   * Vista de carga mientras se obtienen los datos del servidor.
   */
  if (cargando) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text style={styles.loading}>Cargando producto...</Text>
      </View>
    );
  }

  /**
   * Vista de error cuando no se puede cargar el item o no existe.
   */
  if (error || !produc) {
    return (
      <View style={styles.centered}>
        <Text style={styles.error}>{error || 'Producto no encontrado.'}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <DatosProduc
        produc={produc}
        onEditar={() =>
          navigation.navigate('PantaEditarProduc', { produc })
        }
        onEliminar={manejarEliminar}
      />

      <Modal visible={mostrarPopup} transparent animationType="fade">
        <View style={styles.popupContainer}>
          <View style={styles.popup}>
            <Text style={styles.popupText}>🗑️ Producto eliminado exitosamente</Text>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#DC143C',
    padding: 16,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#DC143C',
  },
  loading: {
    marginTop: 10,
    fontSize: 16,
    color: '#FFFFFF',
    fontFamily: 'Georgia',
  },
  error: {
    fontSize: 16,
    color: '#FFFFFF',
    textAlign: 'center',
    paddingHorizontal: 20,
    fontFamily: 'Georgia',
  },
  popupContainer: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  popup: {
    backgroundColor: '#FFF',
    padding: 20,
    borderRadius: 12,
    elevation: 5,
  },
  popupText: {
    fontSize: 16,
    color: '#D32F2F',
    textAlign: 'center',
    fontWeight: '600',
    fontFamily: 'Georgia',
  },
});

