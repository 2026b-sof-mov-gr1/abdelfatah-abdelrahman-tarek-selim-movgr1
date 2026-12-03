import { MaterialCommunityIcons } from '@expo/vector-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { getFocusedRouteNameFromRoute } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Pressable } from 'react-native';
import BrandsScreen from '../screens/BrandsScreen';
import CategoriesScreen from '../screens/CategoriesScreen';
import ChatScreen from '../screens/ChatScreen';
import HistoryScreen from '../screens/HistoryScreen';
import ModelsScreen from '../screens/ModelsScreen';
import ProductsScreen from '../screens/ProductsScreen';
import TalleresScreen from '../screens/TalleresScreen';
import { colors } from '../styles/theme';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const stackOptions = {
  headerStyle: { backgroundColor: colors.background },
  headerShadowVisible: false,
  headerTitleAlign: 'center',
  headerTintColor: colors.text,
  headerTitleStyle: { fontWeight: '700', fontSize: 18, color: colors.text },
  headerBackButtonDisplayMode: 'minimal',
  contentStyle: { backgroundColor: colors.background },
};

function HomeStack() {
  return (
    <Stack.Navigator screenOptions={stackOptions}>
      <Stack.Screen
        name="Categories"
        component={CategoriesScreen}
        options={({ navigation }) => ({
          title: 'Categorías',
          headerLeft: () => (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Abrir talleres"
              onPress={() => navigation.getParent()?.navigate('Talleres')}
              hitSlop={8}
              style={({ pressed }) => ({ marginLeft: 8, opacity: pressed ? 0.5 : 1 })}
            >
              <MaterialCommunityIcons name="menu" size={24} color={colors.text} />
            </Pressable>
          ),
        })}
      />
      <Stack.Screen
        name="Products"
        component={ProductsScreen}
        options={({ route }) => ({ title: route.params?.category?.name ?? 'Productos' })}
      />
      <Stack.Screen
        name="Brands"
        component={BrandsScreen}
        options={({ route }) => ({ title: route.params?.product?.name ?? 'Marcas' })}
      />
      <Stack.Screen
        name="Models"
        component={ModelsScreen}
        options={({ route }) => ({ title: route.params?.brand?.name ?? 'Modelos' })}
      />
      <Stack.Screen name="Chat" component={ChatScreen} options={{ title: 'SmartGuide AI' }} />
    </Stack.Navigator>
  );
}

function tabIcon(name) {
  return ({ color, size }) => <MaterialCommunityIcons name={name} color={color} size={size} />;
}

export default function AppNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarHideOnKeyboard: true,
        tabBarStyle: { backgroundColor: colors.white, borderTopColor: colors.primaryLight },
      }}
    >
      <Tab.Screen
        name="Inicio"
        component={HomeStack}
        options={({ route }) => {
          const focused = getFocusedRouteNameFromRoute(route) ?? 'Categories';
          return {
            tabBarLabel: 'Inicio',
            tabBarIcon: tabIcon('home'),
            tabBarStyle:
              focused === 'Categories'
                ? { backgroundColor: colors.white, borderTopColor: colors.primaryLight }
                : { display: 'none' },
          };
        }}
      />
      <Tab.Screen
        name="Historial"
        component={HistoryScreen}
        options={{ tabBarLabel: 'Historial', tabBarIcon: tabIcon('history') }}
      />
      <Tab.Screen
        name="Talleres"
        component={TalleresScreen}
        options={{ tabBarLabel: 'Talleres', tabBarIcon: tabIcon('cards-outline') }}
      />
    </Tab.Navigator>
  );
}
