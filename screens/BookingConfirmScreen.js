import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';

export default function BookingConfirmScreen() {
  const navigation = useNavigation();
  const { params } = useRoute();
  const { bus } = params;

  return (
    <View style={styles.container}>
      <Ionicons name="checkmark-circle" size={80} color="#FACC15" style={styles.checkmark} />
      <Text style={styles.title}>Booking Confirmed!</Text>
      <Text style={styles.subtitle}>Details for your trip:</Text>
      <View style={styles.detailBox}>
        <Text style={styles.detailText}>Company: {bus.brand}</Text>
        <Text style={styles.detailText}>Route: {bus.from} → {bus.to}</Text>
        <Text style={styles.detailText}>Time: {bus.time}</Text>
        <Text style={styles.detailText}>Fare: {bus.price}</Text>
      </View>
      <TouchableOpacity style={styles.confirmButton} onPress={() => navigation.navigate('Home')}>
        <Text style={styles.confirmButtonText}>Back to Home</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  checkmark: {
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#64748B',
    marginBottom: 20,
  },
  detailBox: {
    backgroundColor: '#F9FAFB',
    borderRadius: 15,
    padding: 20,
    width: '100%',
    marginBottom: 20,
  },
  detailText: {
    fontSize: 16,
    color: '#64748B',
    marginBottom: 10,
  },
  confirmButton: {
    backgroundColor: '#FACC15',
    padding: 15,
    borderRadius: 10,
    width: '100%',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 5,
  },
  confirmButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1E293B',
  },
});