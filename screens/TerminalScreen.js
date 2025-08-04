import React from 'react';
import { View, Text, StyleSheet, Image, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function TerminalScreen({ navigation }) {
  return (
    <ScrollView style={styles.container}>
      <Image
        source={{ uri: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1080&q=80&h=2160' }}
        style={styles.banner}
      />
      <View style={styles.box}>
        <Text style={styles.title}>Mianwali Bus Terminal</Text>
        <Text style={styles.subtitle}>Sargodha Road, Mianwali, Punjab</Text>
        <View style={styles.detailRow}>
          <Ionicons name="location-outline" size={20} color="#FACC15" />
          <Text style={styles.text}>Address: Sargodha Road, Mianwali</Text>
        </View>
        <View style={styles.detailRow}>
          <Ionicons name="call-outline" size={20} color="#FACC15" />
          <Text style={styles.text}>Contact: +92 459 123456</Text>
        </View>
        <TouchableOpacity style={styles.callButton} onPress={() => alert('Calling: +92 459 123456')}>
          <Text style={styles.callButtonText}>Call Terminal</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.box}>
        <Text style={styles.sectionTitle}>Facilities</Text>
        <View style={styles.facilityRow}>
          <Ionicons name="home" size={20} color="#FACC15" />
          <Text style={styles.text}>Waiting Area</Text>
        </View>
        <View style={styles.facilityRow}>
          <Ionicons name="water" size={20} color="#FACC15" />
          <Text style={styles.text}>Restrooms</Text>
        </View>
        <View style={styles.facilityRow}>
          <Ionicons name="restaurant" size={20} color="#FACC15" />
          <Text style={styles.text}>Food Stalls</Text>
        </View>
        <View style={styles.facilityRow}>
          <Ionicons name="ticket" size={20} color="#FACC15" />
          <Text style={styles.text}>Ticket Counters</Text>
        </View>
      </View>

      <View style={styles.box}>
        <Text style={styles.sectionTitle}>Daily Schedule</Text>
        <Text style={styles.text}>• 07:00 AM - Mianwali → Lahore</Text>
        <Text style={styles.text}>• 08:00 AM - Islamabad → Peshawar</Text>
        <Text style={styles.text}>• 09:00 AM - Multan → Lahore</Text>
      </View>

      <TouchableOpacity style={styles.backButton} onPress={() => navigation.navigate('Home')}>
        <Text style={styles.backButtonText}>Back to Home</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
  },
  banner: {
    width: '100%',
    height: 250,
    resizeMode: 'cover',
    borderBottomLeftRadius: 15,
    borderBottomRightRadius: 15,
  },
  box: {
    padding: 20,
    backgroundColor: '#F9FAFB',
    margin: 10,
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 5,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1E293B',
  },
  subtitle: {
    fontSize: 16,
    color: '#64748B',
    marginVertical: 8,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  text: {
    fontSize: 16,
    color: '#64748B',
    marginLeft: 10,
  },
  callButton: {
    backgroundColor: '#FACC15',
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 5,
  },
  callButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1E293B',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 15,
  },
  facilityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  backButton: {
    backgroundColor: '#F9FAFB',
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
    margin: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  backButtonText: {
    fontSize: 16,
    color: '#1E293B',
  },
});