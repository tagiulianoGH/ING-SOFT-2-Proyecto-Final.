// components/ListaProduc.tsx

import React from 'react';
import {
  FlatList,
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Produc } from '../services/api';

interface Props {
  producs: Produc[];
  onSeleccionar: (id: number) => void;
}

/**
 * ListaProduc
 * 
 * Componente de presentación que renderiza una colección de items en formato de lista.
 * Cada elemento se muestra como una tarjeta interactiva con imagen, título, descripción y precio.
 * 
 * Características de diseño:
 * - Layout horizontal con imagen a la izquierda
 * - Información textual a la derecha
 * - Efectos visuales de elevación y sombras
 * - Interacción táctil para selección
 * 
 * @param producs - Array con los items a mostrar
 * @param onSeleccionar - Callback que se ejecuta al tocar un item
 */
export default function ListaProduc({ producs, onSeleccionar }: Props) {
  return (
    <FlatList
      data={producs}
      keyExtractor={(item) => item.id!.toString()}
      contentContainerStyle={styles.lista}
      renderItem={({ item }) => (
        <TouchableOpacity onPress={() => onSeleccionar(item.id!)}>
          <View style={styles.card}>
            <Image source={{ uri: item.image }} style={styles.image} />
            <View style={styles.info}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.description} numberOfLines={2}>
                {item.description}
              </Text>
              <Text style={styles.price}>${item.price}</Text>
            </View>
          </View>
        </TouchableOpacity>
      )}
    />
  );
}

const styles = StyleSheet.create({
  lista: {
    padding: 16,
  },
  card: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 12,
    marginBottom: 16,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    alignItems: 'center',
  },
  image: {
    width: 100,
    height: 100,
    borderRadius: 10,
    marginRight: 16,
    resizeMode: 'cover',
  },
  info: {
    flex: 1,
    justifyContent: 'center',
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 6,
    color: '#333',
    fontFamily: 'Georgia',
  },
  description: {
    fontSize: 14,
    color: '#666',
    marginBottom: 6,
    fontFamily: 'Georgia',
  },
  price: {
    fontSize: 15,
    color: '#007AFF',
    fontWeight: 'bold',
    fontFamily: 'Georgia',
  },
});

