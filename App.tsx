import React, { useEffect, useState } from 'react';
import { StatusBar, StyleSheet, useColorScheme, View, Text, Image, Pressable, Alert } from 'react-native';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import auth, { FirebaseAuthTypes } from '@react-native-firebase/auth';


GoogleSignin.configure({
  webClientId: '701036774700-gv2qvac92r9q0df1ujoqcvds0jjicrtj.apps.googleusercontent.com',
  iosClientId: '701036774700-77ohvfrv5nl9apv87icecg2fn0cct22n.apps.googleusercontent.com',
  offlineAccess: true,
});


function App() {
  const [user, setUser] = useState<FirebaseAuthTypes.User | null>(null);
  const [initializing, setInitializing] = useState(true);
  const [loading, setLoading] = useState(false);
  const isDarkMode = useColorScheme() === 'dark';

  useEffect(() => {
    const subscriber = auth().onAuthStateChanged((user) => {
      setUser(user);
    });
    return subscriber;
  }, [initializing]);

  const handleGoogleLogin = async () => {
    const signInResult = await GoogleSignin.signIn();
    const idToken = signInResult.data?.idToken;
    if (!idToken) {
      throw new Error('No ID token found');
    }
    const googleCredential = auth.GoogleAuthProvider.credential(idToken);
    const userCredential = await auth().signInWithCredential(googleCredential);
    setUser(userCredential.user);
  };

  const handleSignOut = async () => {
    try {
      setLoading(true);
      await GoogleSignin.signOut();
      await auth().signOut();
      setUser(null);
    } catch (error: any) {
      Alert.alert('Error', error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleAppleLogin = async () => {
    Alert.alert('Coming Soon', 'Apple Sign In');
  };

  const handleGuestLogin = async () => {
    Alert.alert('Coming Soon', 'Guest Sign In');
  };

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <AppContent 
        user={user}
        onGoogleLogin={handleGoogleLogin}
        onAppleLogin={handleAppleLogin}
        onGuestLogin={handleGuestLogin}
        onSignOut={handleSignOut}
      />
    </SafeAreaProvider>
  );
}

interface AppContentProps {
  user: FirebaseAuthTypes.User | null;
  onGoogleLogin: () => void;
  onAppleLogin: () => void;
  onGuestLogin: () => void;
  onSignOut: () => void;
}

function AppContent({ user, onGoogleLogin, onAppleLogin, onGuestLogin, onSignOut }: AppContentProps) {
  if (user) {
    return (
      <View style={styles.container}>
        <View style={styles.logoContainer}>
          <Image source={require('./assets/logo.png')} style={styles.logo} />
        </View>
        <Text style={styles.title}>Welcome!</Text>
        <Text style={styles.description}>{user.displayName || user.email}</Text>
        {user.photoURL && (
          <Image source={{ uri: user.photoURL }} style={styles.profileImage} />
        )}
        <View style={styles.buttonContainer}>
          <Pressable
            onPress={onSignOut}
            style={({ pressed }) => [
              styles.button,
              styles.guestButton,
              pressed && styles.buttonPressed,
            ]}>
            <Text style={styles.guestButtonText}>Sign Out</Text>
          </Pressable>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.logoContainer}>
        <Image source={require('./assets/logo.png')} style={styles.logo} />
      </View>
      <Text style={styles.title}>AltTextGeneratorAI</Text>
      <Text style={styles.description}>Generate alt text for your images using AI</Text>
      <View style={styles.buttonContainer}>
        <Pressable
          onPress={onGoogleLogin}
          style={({ pressed }) => [
            styles.button,
            styles.googleButton,
            pressed && styles.buttonPressed,
          ]}>
          <Text style={styles.buttonText}>Sign in with Google</Text>
        </Pressable>
        <Pressable
          onPress={onAppleLogin}
          style={({ pressed }) => [
            styles.button,
            styles.appleButton,
            pressed && styles.buttonPressed,
          ]}>
          <Text style={styles.buttonText}>Sign in with Apple</Text>
        </Pressable>
        <Pressable
          onPress={onGuestLogin}
          style={({ pressed }) => [
            styles.button,
            styles.guestButton,
            pressed && styles.buttonPressed,
          ]}>
          <Text style={styles.guestButtonText}>Sign In as a Guest</Text>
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
  logoContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    width: 120,
    height: 120,
  },
  profileImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginVertical: 20,
    borderWidth: 3,
    borderColor: '#FFFFFF',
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
  button: {
    width: '100%',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  googleButton: {
    backgroundColor: '#FFFFFF',
  },
  appleButton: {
    backgroundColor: '#FFFFFF',
  },
  guestButton: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: '#FFFFFF',
    marginBottom: 0,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#4A90E2',
  },
  guestButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  buttonPressed: {
    opacity: 0.8,
  },
});

export default App;
