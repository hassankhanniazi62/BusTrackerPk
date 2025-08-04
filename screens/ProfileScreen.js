import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function ProfileScreen() {
  const [activeSection, setActiveSection] = useState('info');

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png' }} style={styles.avatar} />
      <Text style={styles.name}>Ahmed Hassan Khan</Text>
      <Text style={styles.role}>Junior Developer</Text>

      <View style={styles.sectionTabs}>
        <TouchableOpacity
          style={[styles.tab, activeSection === 'info' && styles.activeTab]}
          onPress={() => setActiveSection('info')}
        >
          <Text style={[styles.tabText, activeSection === 'info' && styles.activeTabText]}>Info</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeSection === 'bookings' && styles.activeTab]}
          onPress={() => setActiveSection('bookings')}
        >
          <Text style={[styles.tabText, activeSection === 'bookings' && styles.activeTabText]}>Bookings</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeSection === 'notifications' && styles.activeTab]}
          onPress={() => setActiveSection('notifications')}
        >
          <Text style={[styles.tabText, activeSection === 'notifications' && styles.activeTabText]}>Notifications</Text>
        </TouchableOpacity>
      </View>

      {activeSection === 'info' && (
        <View style={styles.sectionContent}>
          <Text style={styles.text}>Email: hk210247@gmail.com</Text>
          <Text style={styles.text}>Phone: +92 300 1234567</Text>
        </View>
      )}
      {activeSection === 'bookings' && (
        <View style={styles.sectionContent}>
          <Text style={styles.text}>No bookings yet.</Text>
        </View>
      )}
      {activeSection === 'notifications' && (
        <View style={styles.sectionContent}>
          <Text style={styles.text}>No new notifications.</Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: 20,
    paddingTop: 50,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    alignSelf: 'center',
    marginBottom: 20,
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1E293B',
    textAlign: 'center',
  },
  role: {
    fontSize: 16,
    color: '#64748B',
    textAlign: 'center',
    marginBottom: 20,
  },
  sectionTabs: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#F9FAFB',
    borderRadius: 10,
    marginBottom: 20,
    padding: 5,
  },
  tab: {
    padding: 10,
    flex: 1,
    alignItems: 'center',
  },
  activeTab: {
    backgroundColor: '#FACC15',
    borderRadius: 8,
  },
  tabText: {
    fontSize: 16,
    color: '#64748B',
  },
  activeTabText: {
    color: '#1E293B',
    fontWeight: 'bold',
  },
  sectionContent: {
    backgroundColor: '#F9FAFB',
    borderRadius: 15,
    padding: 20,
    marginTop: 10,
  },
  text: {
    fontSize: 16,
    color: '#64748B',
    marginBottom: 10,
  },
});