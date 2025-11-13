/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { NewAppScreen } from '@react-native/new-app-screen';
import { StatusBar, StyleSheet, useColorScheme, View, Text, Image, Pressable } from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';

function App() {
  
  const handleGoogleLogin = async () => {
    //implement
  }

  const handleAppleLogin = async () => {
    //implement
  }

  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <AppContent />
    </SafeAreaProvider>
  );
}

function AppContent() {
  const safeAreaInsets = useSafeAreaInsets();

  return (
    <View style={styles.container}>
     <View style={styles.logoContainer}>
      <Image source={require('./assets/logo.png')} style={styles.logo} />
     </View>
     <Text style={styles.title}>AltTextGeneratorAI</Text>
     <Text style={styles.description}>Generate alt text for your images using AI</Text>
     <View style={styles.buttonContainer}>
      <Pressable  style={({ pressed }) => [
              styles.button,
              styles.googleButton,
              pressed && styles.buttonPressed,
            ]}>
        <Text style={styles.buttonText}>Google Login</Text>
      </Pressable>
      <Pressable  style={({ pressed }) => [
              styles.button,
              styles.googleButton,
              pressed && styles.buttonPressed,
            ]}>
        <Text style={styles.buttonText}>Apple Login</Text>
      </Pressable>
      <Pressable  style={({ pressed }) => [
              styles.button,
              styles.googleButton,
              pressed && styles.buttonPressed,
            ]}>
        <Text style={styles.buttonText}>Sign In as a Guest</Text>
      </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#4A90E2',
  },
  text: {
    color: 'black',
    fontSize: 24,
    fontWeight: 'bold',
  },
  logoContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    width: 120,
    height: 120,
  },
  title: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
  },
  description: {
    color: 'white',
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 50,
  },
  buttonContainer: {
    width: '100%',
  },
  // Base button style
  button: {
    width: '100%',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15, // Space between buttons
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5, // For Android shadow
  },
  // Google button - white background
  googleButton: {
    backgroundColor: '#FFFFFF',
  },
  // Apple button - white background
  appleButton: {
    backgroundColor: '#FFFFFF',
  },
  // Guest button - transparent with white border
  guestButton: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: '#FFFFFF',
    marginBottom: 0, // No margin on last button
  },
  // Button text for Google and Apple (dark text on white)
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#4A90E2',
  },
  // Button text for Guest (white text on transparent)
  guestButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  // Pressed state - slightly darker
  buttonPressed: {
    opacity: 0.8,
  },

});

export default App;
