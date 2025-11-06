// AppNavigation.tsx

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import PantaListaProduc from './screens/PantaListaProduc';
import PantaDetalleProduc from './screens/PantaDetalleProduc';
import PantaCrearProduc from './screens/PantaCrearProduc';
import PantaEditarProduc from './screens/PantaEditarProduc';


const Stack = createNativeStackNavigator();

/**
 * AppNavigation
 * 
 * Componente raíz que configura y gestiona la navegación de la aplicación.
 * Utiliza React Navigation con Stack Navigator para manejar la transición
 * entre diferentes vistas de la aplicación.
 * 
 * Estructura de navegación:
 * - PantaListaProduc: Vista inicial que muestra el catálogo completo
 * - PantaDetalleProduc: Vista de detalles de un item específico
 * - PantaCrearProduc: Vista para registrar nuevos items
 * - PantaEditarProduc: Vista para modificar items existentes
 * 
 * Configuración:
 * - Ruta inicial: PantaListaProduc
 * - Estilos personalizados en los encabezados
 * - Navegación tipo stack (pila)
 */
export default function AppNavigation() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="PantaListaProduc">
        <Stack.Screen
          name="PantaListaProduc"
          component={PantaListaProduc}
          options={{ 
            title: 'Lista de productos',
            headerTitleStyle: {
              fontFamily: 'Georgia',
              fontWeight: 'bold',
            },
            headerTitleAlign: 'center',
            headerStyle: {
              backgroundColor: '#DC143C',
            },
          }}
        />
        <Stack.Screen
          name="PantaDetalleProduc"
          component={PantaDetalleProduc}
          options={{ 
            title: 'Detalle del producto',
            headerTitleStyle: {
              fontFamily: 'Georgia',
            },
          }}
        />
        <Stack.Screen
          name="PantaCrearProduc"
          component={PantaCrearProduc}
          options={{ 
            title: 'Crear producto',
            headerTitleStyle: {
              fontFamily: 'Georgia',
            },
          }}
        />
        <Stack.Screen
          name="PantaEditarProduc"
          component={PantaEditarProduc}
          options={{ 
            title: 'Editar producto',
            headerTitleStyle: {
              fontFamily: 'Georgia',
            },
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
