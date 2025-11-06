// components/FormularioProduc.tsx

import React, { useState } from 'react';
import { View, TextInput, Button, StyleSheet, Text, ScrollView, Alert, TouchableOpacity } from 'react-native';
import { Produc } from '../services/api';

interface Props {
  inicial?: Produc;
  onEnviar: (produc: Produc) => void;
  textoBoton: string;
}

/**
 * FormularioProduc
 * 
 * Componente reutilizable que proporciona una interfaz de entrada de datos
 * para la creación y modificación de items. Incluye validación en tiempo real
 * y manejo de errores por campo.
 * 
 * Campos del formulario:
 * - Título: Nombre del item (requerido)
 * - Descripción: Información detallada (requerida)
 * - Precio: Valor numérico mayor a cero (requerido)
 * - Imagen: URL de la imagen (requerida)
 * 
 * Validaciones implementadas:
 * - Verificación de campos obligatorios
 * - Validación de precio positivo
 * - Mensajes de error contextuales
 * 
 * @param inicial - Datos pre-existentes para modo edición (opcional)
 * @param onEnviar - Función callback que recibe los datos validados
 * @param textoBoton - Etiqueta personalizable del botón de acción
 */
export default function FormularioProduc({ inicial, onEnviar, textoBoton }: Props) {
  /**
   * Estado que almacena los valores actuales del formulario.
   * Se inicializa con los datos proporcionados o valores vacíos por defecto.
   */
  const [formulario, setFormulario] = useState<Produc>(
    inicial || { title: '', description: '', price: 0, category: '', image: '' }
  );

  /**
   * Estado que gestiona los mensajes de error por cada campo.
   * Se actualiza durante el proceso de validación.
   */
  const [errores, setErrores] = useState({
    title: '',
    description: '',
    price: '',
    image: '',
  });

  /**
   * Ejecuta la validación de todos los campos del formulario.
   * Verifica que cada campo cumpla con sus requisitos específicos.
   * 
   * @returns true si todos los campos son válidos, false en caso contrario
   */
  const validar = () => {
    const nuevosErrores = {
      title: formulario.title ? '' : 'El título es obligatorio.',
      description: formulario.description ? '' : 'La descripción es obligatoria.',
      price: formulario.price > 0 ? '' : 'El precio debe ser mayor a 0.',
      image: formulario.image ? '' : 'La URL de la imagen es obligatoria.',
    };

    setErrores(nuevosErrores);
    return Object.values(nuevosErrores).every((e) => e === '');
  };

  /**
   * Actualiza el valor de un campo específico en el estado del formulario.
   * Maneja la conversión de tipos para campos numéricos.
   * 
   * @param campo - Nombre del campo a actualizar
   * @param valor - Nuevo valor a asignar (como string)
   */
  const manejarCambio = (campo: keyof Produc, valor: string) => {
    setFormulario({ ...formulario, [campo]: campo === 'price' ? parseFloat(valor) || 0 : valor });
  };

  /**
   * Gestiona el envío del formulario.
   * Ejecuta la validación y, si es exitosa, invoca la función callback.
   * Muestra una alerta si la validación falla.
   */
  const manejarSubmit = () => {
    if (validar()) {
      onEnviar(formulario);
    } else {
      Alert.alert('Formulario incompleto', 'Por favor completá todos los campos obligatorios.');
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.field}>
        <Text style={styles.label}>Título</Text>
        <TextInput
          style={styles.input}
          value={formulario.title}
          onChangeText={(text) => manejarCambio('title', text)}
          placeholder="Nombre del producto"
        />
        {errores.title ? <Text style={styles.error}>{errores.title}</Text> : null}
      </View>

      <View style={styles.field}>
        <Text style={styles.label}>Descripción</Text>
        <TextInput
          style={styles.input}
          value={formulario.description}
          onChangeText={(text) => manejarCambio('description', text)}
          placeholder="Descripción detallada"
          multiline
        />
        {errores.description ? <Text style={styles.error}>{errores.description}</Text> : null}
      </View>

      <View style={styles.field}>
        <Text style={styles.label}>Precio</Text>
        <TextInput
          style={styles.input}
          value={formulario.price.toString()}
          onChangeText={(text) => manejarCambio('price', text)}
          placeholder="0.00"
          keyboardType="numeric"
        />
        {errores.price ? <Text style={styles.error}>{errores.price}</Text> : null}
      </View>

      <View style={styles.field}>
        <Text style={styles.label}>Imagen (URL)</Text>
        <TextInput
          style={styles.input}
          value={formulario.image}
          onChangeText={(text) => manejarCambio('image', text)}
          placeholder="https://..."
        />
        {errores.image ? <Text style={styles.error}>{errores.image}</Text> : null}
      </View>

      <View style={styles.button}>
        <TouchableOpacity style={styles.botonPersonalizado} onPress={manejarSubmit}>
          <Text style={styles.botonTexto}>{textoBoton.toUpperCase()}</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingBottom: 40,
  },
  field: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    color: '#555',
    marginBottom: 6,
    fontFamily: 'Georgia',
  },
  input: {
    borderWidth: 1,
    borderColor: '#CCC',
    borderRadius: 8,
    padding: 12,
    backgroundColor: '#FFF',
    fontFamily: 'Georgia',
  },
  error: {
    color: '#D32F2F',
    fontSize: 12,
    marginTop: 4,
    fontFamily: 'Georgia',
  },
  button: {
    marginTop: 20,
  },
  botonPersonalizado: {
    backgroundColor: '#007AFF',
    borderWidth: 2,
    borderColor: '#000000',
    borderRadius: 25,
    paddingVertical: 12,
    paddingHorizontal: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  botonTexto: {
    color: '#000000',
    fontSize: 16,
    fontWeight: 'bold',
    fontFamily: 'Georgia',
  },
});

