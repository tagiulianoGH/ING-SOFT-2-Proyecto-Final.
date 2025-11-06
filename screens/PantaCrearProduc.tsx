// screens/PantaCrearProduc.tsx

import React from 'react';
import { View, StyleSheet, Alert, Text } from 'react-native';
import { crearProduc, Produc } from '../services/api';
import FormularioProduc from '../components/FormularioProduc';

/**
 * PantaCrearProduc
 * 
 * Interfaz de usuario para registrar nuevos items en el sistema.
 * Utiliza un formulario validado que garantiza la integridad de los datos ingresados.
 * 
 * Flujo de trabajo:
 * 1. Usuario completa los campos requeridos
 * 2. El sistema valida la información
 * 3. Se envía la solicitud al servidor
 * 4. Se muestra una confirmación de éxito
 * 5. Se regresa automáticamente a la lista principal
 */
export default function PantaCrearProduc({ navigation }: any) {
  /**
   * Valores iniciales vacíos para el formulario de creación.
   * Todos los campos comienzan en estado vacío o con valores por defecto.
   */
  const producInicial: Produc = {
    title: '',
    price: 0,
    description: '',
    category: '',
    image: '',
  };

  /**
   * Gestiona el proceso de creación de un nuevo item.
   * Envía los datos al servidor y maneja las respuestas exitosas y errores.
   * 
   * @param produc - Objeto con los datos del nuevo item a crear
   */
  const manejarCrear = (produc: Produc) => {
    crearProduc(produc)
      .then(() => {
        Alert.alert('Éxito', 'El producto se creó exitosamente.');
        navigation.goBack();
      })
      .catch((error) => {
        console.error('Error al crear producto:', error);
        Alert.alert('Error', 'No se pudo crear el producto.');
      });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Nuevo producto</Text>
      <FormularioProduc
        inicial={producInicial}
        onEnviar={manejarCrear}
        textoBoton="Crear producto"
      />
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
});

