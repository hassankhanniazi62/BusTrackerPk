import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import HomeScreen from './screens/HomeScreen';
import RouteDetailScreen from './screens/RouteDetailScreen';
import ProfileScreen from './screens/ProfileScreen';
import TerminalScreen from './screens/TerminalScreen';
import SplashScreen from './screens/SplashScreen';
import BookingConfirmScreen from './screens/BookingConfirmScreen';

const Stack = createStackNavigator();
const Drawer = createDrawerNavigator();

function MainStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Splash" component={SplashScreen} />
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="RouteDetail" component={RouteDetailScreen} />
      <Stack.Screen name="Profile" component={ProfileScreen} />
      <Stack.Screen name="Terminal" component={TerminalScreen} />
      <Stack.Screen name="BookingConfirm" component={BookingConfirmScreen} />
    </Stack.Navigator>
  );
}

function CustomDrawerContent({ navigation }) {
  return (
    <View style={styles.drawerContainer}>
      <Text style={styles.drawerTitle}>BusTracker PK</Text>
      <Text style={styles.drawerSection}>Services</Text>
      <TouchableOpacity style={styles.drawerItem} onPress={() => navigation.navigate('Home')}>
        <Text style={styles.drawerText}>Mianwali to Attock</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.drawerItem} onPress={() => navigation.navigate('Home')}>
        <Text style={styles.drawerText}>Mianwali to Pindi</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.drawerItem} onPress={() => navigation.navigate('Home')}>
        <Text style={styles.drawerText}>Lahore</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.drawerItem} onPress={() => navigation.navigate('Home')}>
        <Text style={styles.drawerText}>Main Cities</Text>
      </TouchableOpacity>
      <Text style={styles.drawerSection}>Companies</Text>
      <TouchableOpacity style={styles.drawerItem} onPress={() => navigation.navigate('Home')}>
        <Text style={styles.drawerText}>Faisal Movers</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.drawerItem} onPress={() => navigation.navigate('Home')}>
        <Text style={styles.drawerText}>Niazi Express</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.drawerItem} onPress={() => navigation.navigate('Home')}>
        <Text style={styles.drawerText}>Daewoo</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.drawerItem} onPress={() => navigation.navigate('Home')}>
        <Text style={styles.drawerText}>Pindi Coaches</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.drawerItem} onPress={() => navigation.navigate('Home')}>
        <Text style={styles.drawerText}>Skyways</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.drawerItem} onPress={() => navigation.navigate('Home')}>
        <Text style={styles.drawerText}>Bilal Travels</Text>
      </TouchableOpacity>
      <Text style={styles.drawerSection}>Help</Text>
      <TouchableOpacity style={styles.drawerItem} onPress={() => alert('Contact Support: +92 300 1234567')}>
        <Text style={styles.drawerText}>Contact Support</Text>
      </TouchableOpacity>
    </View>
  );
}

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <NavigationContainer>
        <Drawer.Navigator
          initialRouteName="Main"
          drawerContent={(props) => <CustomDrawerContent {...props} />}
          screenOptions={{ headerShown: false }}
        >
          <Drawer.Screen name="Main" component={MainStack} />
        </Drawer.Navigator>
      </NavigationContainer>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  drawerContainer: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: 20,
    paddingTop: 40,
  },
  drawerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 20,
  },
  drawerSection: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1E293B',
    marginTop: 20,
    marginBottom: 10,
  },
  drawerItem: {
    padding: 10,
    backgroundColor: '#F9FAFB',
    borderRadius: 10,
    marginBottom: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  drawerText: {
    fontSize: 16,
    color: '#64748B',
  },
});