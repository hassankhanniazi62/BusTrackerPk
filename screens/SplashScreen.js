import React, { useEffect, useRef } from 'react';
import { View, Text, Image, StyleSheet, Animated, Dimensions, TouchableOpacity } from 'react-native';

export default function SplashScreen({ navigation }) {
  const fadeImageAnim = useRef(new Animated.Value(0)).current;
  const fadeTextAnim = useRef(new Animated.Value(0)).current;
  const fadeButtonAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Fade in image first
    Animated.timing(fadeImageAnim, {
      toValue: 1,
      duration: 1500,
      useNativeDriver: true,
    }).start(() => {
      // Fade in text after image
      Animated.timing(fadeTextAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }).start(() => {
        // Fade in button after text
        Animated.timing(fadeButtonAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }).start();
      });
    });
  }, []);

  const { height } = Dimensions.get('window');

  const handleStartNow = () => {
    navigation.replace('Home');
  };

  return (
    <View style={styles.container}>
      <Animated.Image
        source={{ uri: 'https://images.unsplash.com/photo-1725352566730-6e4ce995aebc?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' }}
        style={[styles.backgroundImage, { opacity: fadeImageAnim }]}
      />
      <Animated.View style={styles.overlay}>
        <Animated.Text style={[styles.title, { opacity: fadeTextAnim }]}>BusTracker PK</Animated.Text>
        <Animated.Text style={[styles.tagline, { opacity: fadeTextAnim }]}>Your Journey Starts Here</Animated.Text>
        <Animated.View style={{ opacity: fadeButtonAnim }}>
          <TouchableOpacity style={styles.startButton} onPress={handleStartNow}>
            <Text style={styles.startButtonText}>Start Now</Text>
          </TouchableOpacity>
        </Animated.View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backgroundImage: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
    opacity: 0.7, // Slight transparency for background
  },
  overlay: {
    flex: 1,
    width: '100%',
    height: '100%', // Ensure overlay covers the full image
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(41, 33, 33, 0.7)', // Dark overlay for contrast
    position: 'absolute', // Ensure it overlays the image fully
  },
  title: {
    fontSize: 40,
    fontFamily: 'Helvetica-Bold', // Attractive font (use 'Poppins-Bold' if available)
    fontWeight: '900',
    color: '#FFFFFF', // White for high contrast against dark overlay
    textShadowColor: '#000000',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 5,
    marginBottom: 10,
  },
  tagline: {
    fontSize: 22,
    fontFamily: 'Helvetica-Light', // Attractive font (use 'Poppins-Light' if available)
    color: '#E8EAF6', // Light purple for visibility
    textShadowColor: '#000000',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
    marginBottom: 20,
  },
  startButton: {
    backgroundColor: '#FACC15',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 10,
  },
  startButtonText: {
    fontSize: 20,
    fontFamily: 'Helvetica-Bold', // Attractive font
    fontWeight: '700',
    color: '#1E293B',
    textAlign: 'center',
  },
});