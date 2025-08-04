import React from 'react';
import { View, Text, StyleSheet, Image, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

export default function RouteDetailScreen({ route }) {
  const { bus } = route.params;
  const navigation = useNavigation();
  const routeStops = ['Mianwali', 'Musa Khel', 'Danda', 'Talagang', 'Chakwal', 'Pindi'];

  return (
    <ScrollView style={styles.container}>
      <Image
        source={{ uri: 'https://cdn.pixabay.com/photo/2016/09/05/21/37/bus-1647761_1280.jpg' }}
        style={styles.banner}
      />
      <View style={styles.box}>
        <Text style={styles.brand}>{bus.brand}</Text>
        <Text style={styles.route}>{bus.from} → {bus.to}</Text>
        <View style={styles.timeLine}>
          <View style={styles.timeDot} />
          <View style={styles.timeLineBar} />
          <View style={styles.timeDot} />
          <Text style={styles.timeText}>Start: 07:00 AM</Text>
          <Text style={styles.timeText}>End: 12:00 PM</Text>
        </View>
        <View style={styles.detailRow}>
          <Ionicons name="cash-outline" size={20} color="#FACC15" />
          <Text style={styles.text}>Fare: {bus.price}</Text>
        </View>
        <View style={styles.detailRow}>
          <Ionicons name="snow-outline" size={20} color="#FACC15" />
          <Text style={styles.text}>Category: {bus.category}</Text>
        </View>
        <TouchableOpacity style={styles.bookButton} onPress={() => navigation.navigate('BookingConfirm', { bus })}>
          <Text style={styles.bookButtonText}>Book Now</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.box}>
        <Text style={styles.sectionTitle}>Route Details</Text>
        <View style={styles.routePath}>
          {routeStops.map((stop, index) => (
            <View key={index} style={styles.stopPoint}>
              <View style={styles.stopDot} />
              <Text style={styles.stopText}>{stop}</Text>
              {index < routeStops.length - 1 && <View style={styles.routeLine} />}
            </View>
          ))}
        </View>
      </View>

      <View style={styles.box}>
        <Text style={styles.sectionTitle}>Company Details</Text>
        <Text style={styles.text}>Contact: +92 300 1234567</Text>
        <Text style={styles.text}>Website: www.{bus.brand.toLowerCase()}.com</Text>
      </View>
      <TouchableOpacity style={styles.profileTab} onPress={() => navigation.navigate('Profile')}>
        <Ionicons name="person" size={24} color="#1E293B" />
        <Text style={styles.profileText}>Profile</Text>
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
  brand: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1E293B',
  },
  route: {
    fontSize: 20,
    color: '#64748B',
    marginVertical: 8,
  },
  timeLine: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 10,
  },
  timeDot: {
    width: 10,
    height: 10,
    backgroundColor: '#FACC15',
    borderRadius: 5,
    marginHorizontal: 5,
  },
  timeLineBar: {
    flex: 1,
    height: 2,
    backgroundColor: '#FACC15',
  },
  timeText: {
    fontSize: 16,
    color: '#64748B',
    marginLeft: 10,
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
  bookButton: {
    backgroundColor: '#FACC15',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 5,
  },
  bookButtonText: {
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
  routePath: {
    paddingLeft: 10,
  },
  stopPoint: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  stopDot: {
    width: 8,
    height: 8,
    backgroundColor: '#FACC15',
    borderRadius: 4,
    marginRight: 10,
  },
  stopText: {
    fontSize: 16,
    color: '#64748B',
  },
  routeLine: {
    flex: 1,
    height: 2,
    backgroundColor: '#FACC15',
    marginLeft: 10,
  },
  profileTab: {
    position: 'absolute',
    top: 20,
    right: 20,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    padding: 10,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  profileText: {
    fontSize: 16,
    color: '#1E293B',
    marginLeft: 5,
  },
});