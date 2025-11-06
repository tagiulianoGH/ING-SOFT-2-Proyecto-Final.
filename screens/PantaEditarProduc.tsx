// screens/PantaEditarProduc.tsx

import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  Text,
  Modal,
  TouchableOpacity,
} from 'react-native';
import { actualizarProduc, Produc } from '../services/api';
import FormularioProduc from '../components/FormularioProduc';

/**
 * PantaEditarProduc
 * 
 * Interfaz para modificar la información de un item existente.
 * Pre-carga los datos actuales del item en el formulario para su edición.
 * 
 * Características principales:
 * - Carga automática de datos existentes
 * - Validación de campos antes de guardar
 * - Confirmación visual de cambios exitosos
 * - Navegación automática tras guardar
 */
export default function PantaEditarProduc({ route, navigation }: any) {
  const { produc } = route.params;
  const [mostrarPopup, setMostrarPopup] = useState(false);

  /**
   * Procesa la actualización de los datos del item.
   * Envía los cambios al servidor y muestra una confirmación visual.
   * Regresa a la vista anterior después de un breve delay.
   * 
   * @param datosActualizados - Objeto con los nuevos valores a guardar
   */
  const manejarActualizar = (datosActualizados: Produc) => {
    actualizarProduc(produc.id!, datosActualizados)
      .then(() => {
        setMostrarPopup(true);
        setTimeout(() => {
          setMostrarPopup(false);
          navigation.goBack();
        }, 1500); // espera 1.5 segundos antes de cerrar
      })
      .catch((error) => {
        console.error('Error al actualizar producto:', error);
      });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Editar producto</Text>
      <FormularioProduc
        inicial={produc}
        onEnviar={manejarActualizar}
        textoBoton="Guardar cambios"
      />

      <Modal visible={mostrarPopup} transparent animationType="fade">
        <View style={styles.popupContainer}>
          <View style={styles.popup}>
            <Text style={styles.popupText}>✅ Producto editado exitosamente</Text>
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
    padding: 20,
  },
  header: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#333',
    textAlign: 'center',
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
    color: '#007AFF',
    textAlign: 'center',
    fontWeight: '600',
    fontFamily: 'Georgia',
  },
});

