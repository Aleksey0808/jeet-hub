import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  StatusBar, 
  Image,
  TouchableOpacity 
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFont } from '../context/FontContext';

const WelcomeScreen = ({ navigation }) => {
  const fonts = useFont();

  return (
    <LinearGradient
      colors={['#15181D', '#1F212E', '#33384E']}
      style={{flex: 1}}
    >
      <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Image style={[styles.logo, { tintColor:'#4AB416' }]} source={require('../../assets/welcome/img1.png')} />
        <Image style={[styles.logo, { tintColor:'#4AB416' }]} source={require('../../assets/welcome/img2.png')} />
        <Image style={[styles.logo, { tintColor:'#4AB416' }]} source={require('../../assets/welcome/img3.png')} />
        <Image style={[styles.logo, { tintColor:'#4AB416' }]} source={require('../../assets/welcome/img4.png')} />
      </View>

      <View style={styles.content}>
        <Text style={[styles.description, {fontFamily: fonts.regular}]}>
         Explore the World, One Adventure at a Time.
        </Text>
      </View>

      <TouchableOpacity 
        style={styles.button}
        onPress={() => navigation.navigate('Home')}
      >
        <Text style={styles.buttonText}>Go!</Text>
      </TouchableOpacity>

      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 50,
  },
  logo: {
    height: 40,
    width: 40,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 30,
  },
  description: {
    fontSize: 26,
    color: '#4AB416',
    textAlign: 'center',

  },
  button: {
    backgroundColor: '#22f623',
    paddingVertical: 12,
    paddingHorizontal: 80,
    borderRadius: 22,
    marginBottom: 60,
  },
  buttonText: {
    color: '#000',
    fontSize: 22,
    fontWeight: 'bold',
  },
  footer: {
    marginBottom: 20,
  },
  footerText: {
    color: '#fff',
    fontSize: 14,
  },
});

export default WelcomeScreen;