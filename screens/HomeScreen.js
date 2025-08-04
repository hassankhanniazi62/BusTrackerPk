import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  ScrollView,
  Image,
  TouchableOpacity,
  Modal,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

export default function HomeScreen() {
  const navigation = useNavigation();
  const [filterModal, setFilterModal] = useState(false);
  const [showTomorrow, setShowTomorrow] = useState(false);

  const routes = [
    { id: 1, brand: 'Faisal Movers', from: 'میاںوالی', to: 'لاہور', price: '1400 روپے', time: '07:00 AM', category: 'AC', image: 'https://cdn.pixabay.com/photo/2016/09/05/21/37/bus-1647761_1280.jpg' },
    { id: 2, brand: 'Niazi Express', from: 'Rawalpindi', to: 'Multan', price: '1100 PKR', time: '09:00 AM', category: 'Non-AC', image: 'https://cdn.pixabay.com/photo/2016/11/22/21/37/bus-1850188_1280.jpg' },
    { id: 3, brand: 'Daewoo', from: 'Lahore', to: 'Karachi', price: '2500 PKR', time: '10:00 PM', category: 'AC', image: 'https://cdn.pixabay.com/photo/2016/09/05/21/37/bus-1647761_1280.jpg' },
    { id: 4, brand: 'Pindi Coaches', from: 'Islamabad', to: 'Peshawar', price: '900 PKR', time: '08:00 AM', category: 'Coach', image: 'https://cdn.pixabay.com/photo/2016/11/22/21/37/bus-1850188_1280.jpg' },
    { id: 5, brand: 'Skyways', from: 'Karachi', to: 'Islamabad', price: '3000 PKR', time: '06:00 PM', category: 'Bus', image: 'https://cdn.pixabay.com/photo/2016/09/05/21/37/bus-1647761_1280.jpg' },
    { id: 6, brand: 'Bilal Travels', from: 'Multan', to: 'Lahore', price: '1200 PKR', time: '11:00 AM', category: 'AC', image: 'https://cdn.pixabay.com/photo/2016/11/22/21/37/bus-1850188_1280.jpg' },
  ];

  const categories = [
    { id: 1, name: 'AC', icon: 'snow' },
    { id: 2, name: 'Non-AC', icon: 'fan' },
    { id: 3, name: 'Coach', icon: 'bus' },
    { id: 4, name: 'Bus', icon: 'bus' },
  ];

  const tomorrowRoutes = [
    { id: 1, from: 'میاںوالی', to: 'لاہور', time: '07:30 AM' },
    { id: 2, from: 'Rawalpindi', to: 'Multan', time: '09:30 AM' },
    { id: 3, from: 'Islamabad', to: 'Peshawar', time: '08:30 AM' },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.toggleDrawer()} style={styles.menuButton}>
          <Ionicons name="menu" size={30} color="#1E293B" style={styles.menuIcon} />
        </TouchableOpacity>
        <View style={styles.headerText}>
          <Text style={styles.headerTitle}>BusTracker PK</Text>
          <Text style={styles.headerSubtitle}>Your Travel Companion</Text>
          <Text style={styles.headerDate}>11:25 AM PKT, August 03, 2025</Text>
        </View>
        <Image source={{ uri: 'https://cdn-icons-png.flaticon.com/512/3736/3736506.png' }} style={styles.headerLogo} />
      </View>

      <View style={styles.bannerContainer}>
        <Image
          source={{ uri: 'https://images.unsplash.com/photo-1697376372218-924061ffe9d5?q=80&w=1228&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' }}
          style={styles.banner}
        />
        <View style={styles.bannerOverlay}>
          <Text style={styles.bannerText}>Explore Your Journey</Text>
        </View>
      </View>

      <View style={styles.categoryContainer}>
        {categories.map((cat) => (
          <TouchableOpacity key={cat.id} style={styles.categoryButton}>
            <Ionicons name={cat.icon} size={20} color="#FACC15" />
            <Text style={styles.categoryText}>{cat.name}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <TextInput
        placeholder="Search Destination..."
        placeholderTextColor="#64748B"
        style={styles.searchBar}
        onFocus={() => setFilterModal(true)}
      />

      <Modal visible={filterModal} animationType="slide" transparent>
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Filter Options</Text>
            {categories.map((cat) => (
              <TouchableOpacity key={cat.id} style={styles.filterButton}>
                <Text style={styles.filterText}>{cat.name}</Text>
              </TouchableOpacity>
            ))}
            <TouchableOpacity style={[styles.filterButton, { backgroundColor: '#FACC15' }]} onPress={() => setFilterModal(false)}>
              <Text style={[styles.filterText, { color: '#1E293B' }]}>Apply</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      <Text style={styles.sectionTitle}>Available Routes</Text>
      <ScrollView showsVerticalScrollIndicator={false} style={styles.section}>
        {routes.map((bus) => (
          <TouchableOpacity
            key={bus.id}
            style={styles.card}
            onPress={() => navigation.navigate('RouteDetail', { bus })}
          >
            <Image source={{ uri: bus.image }} style={styles.busImage} />
            <View style={styles.info}>
              <Text style={styles.brand}>{bus.brand}</Text>
              <Text style={styles.route}>{bus.from} → {bus.to}</Text>
              <Text style={styles.price}>Fare: {bus.price}</Text>
              <View style={styles.timeBox}>
                <Text style={styles.timeText}>{bus.time}</Text>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <TouchableOpacity style={styles.tomorrowToggle} onPress={() => setShowTomorrow(!showTomorrow)}>
        <Text style={styles.tomorrowToggleText}>Tomorrow's Routes (August 04, 2025) <Ionicons name={showTomorrow ? 'chevron-up' : 'chevron-down'} size={16} color="#1E293B" /></Text>
      </TouchableOpacity>
      {showTomorrow && (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.section}>
          {tomorrowRoutes.map((route) => (
            <View key={route.id} style={styles.tomorrowCard}>
              <Text style={styles.tomorrowText}>{route.from} → {route.to}</Text>
              <Text style={styles.tomorrowTime}>{route.time}</Text>
            </View>
          ))}
        </ScrollView>
      )}

      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('Home')}>
          <Ionicons name="home" size={24} color="#64748B" />
          <Text style={styles.navText}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('Terminal')}>
          <Ionicons name="bus" size={24} color="#64748B" />
          <Text style={styles.navText}>Terminal</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('Profile')}>
          <Ionicons name="person" size={24} color="#64748B" />
          <Text style={styles.navText}>Profile</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingTop: 40,
    paddingHorizontal: 15,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 15,
    paddingVertical: 5,
  },
  menuButton: {
    padding: 8,
    backgroundColor: '#F9FAFB',
    borderRadius: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  menuIcon: {
    padding: 5,
  },
  headerText: {
    alignItems: 'center',
    flex: 1,
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#1E293B',
    textAlign: 'center',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#64748B',
    textAlign: 'center',
  },
  headerDate: {
    fontSize: 12,
    color: '#94A3B8',
    textAlign: 'center',
  },
  headerLogo: {
    width: 40,
    height: 40,
  },
  bannerContainer: {
    position: 'relative',
    marginBottom: 15,
    borderRadius: 15,
    overflow: 'hidden',
  },
  banner: {
    width: '100%',
    height: 180,
    resizeMode: 'cover',
  },
  bannerOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
  },
  bannerText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textShadowColor: '#000',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 5,
  },
  categoryContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  categoryButton: {
    backgroundColor: '#F9FAFB',
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
    width: '23%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  categoryText: {
    fontSize: 14,
    color: '#1E293B',
    marginTop: 5,
  },
  searchBar: {
    backgroundColor: '#F9FAFB',
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
    color: '#1E293B',
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 20,
    width: '80%',
  },
  modalTitle: {
    fontSize: 20,
    color: '#1E293B',
    marginBottom: 20,
    textAlign: 'center',
  },
  filterButton: {
    backgroundColor: '#F9FAFB',
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
    alignItems: 'center',
  },
  filterText: {
    fontSize: 16,
    color: '#64748B',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1E293B',
    marginBottom: 10,
    marginTop: 15,
  },
  section: {
    marginBottom: 15,
  },
  card: {
    flexDirection: 'row',
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 3,
    alignItems: 'center',
  },
  busImage: {
    width: 90,
    height: 70,
    borderRadius: 8,
    marginRight: 12,
  },
  info: {
    flex: 1,
  },
  brand: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1E293B',
  },
  route: {
    fontSize: 14,
    color: '#64748B',
    marginVertical: 4,
  },
  price: {
    fontSize: 13,
    color: '#64748B',
  },
  timeBox: {
    backgroundColor: '#FACC15',
    padding: 8,
    borderRadius: 8,
    marginTop: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
    alignItems: 'center',
  },
  timeText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1E293B',
  },
  tomorrowToggle: {
    padding: 10,
    backgroundColor: '#F9FAFB',
    borderRadius: 10,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  tomorrowToggleText: {
    fontSize: 16,
    color: '#1E293B',
    fontWeight: '500',
  },
  tomorrowCard: {
    backgroundColor: '#F9FAFB',
    padding: 10,
    borderRadius: 10,
    marginRight: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  tomorrowText: {
    fontSize: 14,
    color: '#1E293B',
  },
  tomorrowTime: {
    fontSize: 12,
    color: '#64748B',
  },
  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
    paddingVertical: 12,
    position: 'absolute',
    bottom: 0,
    width: '100%',
    elevation: 5,
  },
  navItem: {
    alignItems: 'center',
  },
  navText: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 4,
  },
});