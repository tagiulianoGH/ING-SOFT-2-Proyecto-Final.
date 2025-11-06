// components/datosProduc.tsx

import React from 'react';
import { View, Text, Image, Button, StyleSheet } from 'react-native';
import { Produc } from '../services/api';

interface Props {
  produc: Produc;
  onEditar: () => void;
  onEliminar: () => void;
}

/**
 * DatosProduc
 * 
 * Componente de presentación que exhibe la información completa de un item individual.
 * Muestra todos los detalles relevantes incluyendo imagen, título, descripción y precio.
 * Proporciona controles de acción para modificar o eliminar el item.
 * 
 * Estructura visual:
 * - Imagen principal centrada
 * - Título destacado
 * - Descripción completa
 * - Precio formateado
 * - Botones de acción (Editar y Eliminar)
 * 
 * @param produc - Objeto con toda la información del item a mostrar
 * @param onEditar - Función que se ejecuta al presionar el botón de edición
 * @param onEliminar - Función que se ejecuta al presionar el botón de eliminación
 */
export default function DatosProduc({ produc, onEditar, onEliminar }: Props) {
  return (
    <View style={styles.container}>
      <Image source={{ uri: produc.image }} style={styles.image} />
      <Text style={styles.title}>{produc.title}</Text>
      <Text style={styles.description}>{produc.description}</Text>
      <Text style={styles.price}>${produc.price}</Text>
      <View style={styles.button}>
        <Button title="Editar" onPress={onEditar} />
      </View>
      <View style={styles.button}>
        <Button title="Eliminar" onPress={onEliminar} color="#D32F2F" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#FFF',
    flex: 1,
    alignItems: 'center',
  },
  image: {
    width: 220,
    height: 220,
    borderRadius: 12,
    marginBottom: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
    textAlign: 'center',
    fontFamily: 'Georgia',
  },
  description: {
    fontSize: 16,
    color: '#555',
    marginBottom: 12,
    textAlign: 'center',
    fontFamily: 'Georgia',
  },
  price: {
    fontSize: 18,
    color: '#007AFF',
    marginBottom: 20,
    fontFamily: 'Georgia',
  },
  button: {
    marginVertical: 8,
    width: '80%',
  },
});

