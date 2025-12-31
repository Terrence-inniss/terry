import React from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ImageBackground,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { MaterialIcons, FontAwesome, Ionicons } from '@expo/vector-icons';

const LoginScreen = () => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />
      <ImageBackground
        source={{
          uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBKjufNehqZpC8Mz3N9084IwJPH5n-ljl9izz6sj7jsHWB3EOi8W-VqL4ypatVUjirwLyalozKNiTh4SJWiSFmTf61mA0vxzre69cEQ2gSHkxclSjRlnV53bhwiRZsrnqZZkHIe8F3ySUILnuMsp-_XPaz6NuE0O8fPcnO8UC4p-A2PmRlud6KdWFlGJ4oS00__8BFp9_WDHrWr0RlYKw_rasidbGM24NT0Su0GHLrFSmGArYTWCM9y_lco0uhOdO5C3PupnA2NRy0',
        }}
        style={styles.backgroundImage}
      >
        <View style={styles.overlay}>
          <View style={styles.header}>
            <View style={styles.iconContainer}>
              <MaterialIcons name="local-bar" size={40} color="#ec13a4" />
            </View>
          </View>
          <View style={styles.formContainer}>
            <Text style={styles.title}>Privacy Lounge</Text>
            <Text style={styles.subtitle}>
              Please sign in to view the menu and manage your orders.
            </Text>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>Email Address</Text>
              <View style={styles.inputWrapper}>
                <MaterialIcons
                  name="mail"
                  size={24}
                  color="#c992b7"
                  style={styles.inputIcon}
                />
                <TextInput
                  style={styles.input}
                  placeholder="cocktail@lounge.com"
                  placeholderTextColor="#c992b7"
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
              </View>
            </View>

            <View style={styles.inputContainer}>
              <View style={styles.labelRow}>
                <Text style={styles.label}>Password</Text>
                <TouchableOpacity>
                  <Text style={styles.forgotPassword}>Forgot Password?</Text>
                </TouchableOpacity>
              </View>
              <View style={styles.inputWrapper}>
                <MaterialIcons
                  name="lock"
                  size={24}
                  color="#c992b7"
                  style={styles.inputIcon}
                />
                <TextInput
                  style={[styles.input, styles.passwordInput]}
                  placeholder="••••••••"
                  placeholderTextColor="#c992b7"
                  secureTextEntry
                />
                <TouchableOpacity style={styles.eyeIcon}>
                  <MaterialIcons name="visibility-off" size={24} color="#c992b7" />
                </TouchableOpacity>
              </View>
            </View>

            <TouchableOpacity style={styles.loginButton}>
              <Text style={styles.loginButtonText}>LOG IN</Text>
            </TouchableOpacity>

            <View style={styles.dividerContainer}>
              <View style={styles.divider} />
              <Text style={styles.dividerText}>Or continue with</Text>
              <View style={styles.divider} />
            </View>

            <View style={styles.socialLoginContainer}>
              <TouchableOpacity style={[styles.socialButton, styles.googleButton]}>
                <FontAwesome name="google" size={20} color="white" style={styles.socialIcon} />
                <Text style={styles.socialButtonText}>Google</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.socialButton, styles.appleButton]}>
                 <Ionicons name="logo-apple" size={20} color="white" style={styles.socialIcon} />
                <Text style={styles.socialButtonText}>Apple</Text>
              </TouchableOpacity>
            </View>
          </View>
          <View style={styles.footer}>
            <Text style={styles.footerText}>
              Don't have a tab open?{' '}
              <Text style={styles.joinUs}>Join us</Text>
            </Text>
          </View>
        </View>
      </ImageBackground>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#22101c',
  },
  backgroundImage: {
    flex: 1,
    justifyContent: 'center',
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(34, 16, 28, 0.6)',
    paddingHorizontal: 24,
  },
  header: {
    alignItems: 'center',
    paddingTop: 60,
    paddingBottom: 30,
  },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(236, 19, 164, 0.2)',
    borderWidth: 1,
    borderColor: 'rgba(236, 19, 164, 0.5)',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#ec13a4',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
    elevation: 10,
  },
  formContainer: {
    flex: 1,
  },
  title: {
    color: 'white',
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  subtitle: {
    color: '#d1d5db',
    fontSize: 16,
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 32,
  },
  inputContainer: {
    marginBottom: 20,
  },
  label: {
    color: 'white',
    fontSize: 14,
    marginBottom: 8,
  },
  labelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#33192b',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#673255',
  },
  inputIcon: {
    paddingHorizontal: 12,
  },
  input: {
    flex: 1,
    color: 'white',
    height: 56,
    fontSize: 16,
  },
  passwordInput: {
    paddingRight: 50,
  },
  eyeIcon: {
    position: 'absolute',
    right: 0,
    height: 56,
    width: 50,
    justifyContent: 'center',
    alignItems: 'center',
  },
  forgotPassword: {
    color: '#ec13a4',
    fontSize: 14,
    fontWeight: '600',
  },
  loginButton: {
    backgroundColor: '#ec13a4',
    height: 56,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 16,
    shadowColor: '#ec13a4',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
    elevation: 10,
  },
  loginButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 24,
  },
  divider: {
    flex: 1,
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  dividerText: {
    color: 'rgba(255, 255, 255, 0.4)',
    marginHorizontal: 16,
  },
  socialLoginContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  socialButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 48,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#673255',
    backgroundColor: '#33192b',
  },
  googleButton: {
    marginRight: 8,
  },
  appleButton: {
    marginLeft: 8,
  },
  socialIcon: {
    marginRight: 8,
  },
  socialButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '500',
  },
  footer: {
    alignItems: 'center',
    paddingBottom: 32,
  },
  footerText: {
    color: '#9ca3af',
    fontSize: 14,
  },
  joinUs: {
    color: '#ec13a4',
    fontWeight: 'bold',
  },
});

export default LoginScreen;
