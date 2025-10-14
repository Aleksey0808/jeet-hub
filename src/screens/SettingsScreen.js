import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, ImageBackground, Image, Linking } from 'react-native';
import { useGame } from '../context/GameContext';
import { SafeAreaView } from 'react-native-safe-area-context';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import LinearGradient from 'react-native-linear-gradient';
import FontAwesome from '@expo/vector-icons/FontAwesome';

const SettingsScreen = () => {
  const { settings, updateSettings } = useGame();
  const [timeZone, setTimeZone] = useState(settings?.timeZone || '');
  const [currency, setCurrency] = useState(settings?.currency || 'USD')

  const handleTermsPress = () => {
      Linking.openURL('https://credinomic.xyz/jeethub-policy');
    };

  const handleSave = () => {
    updateSettings({ timeZone, currency });
  };

  const currencies = ['USD', 'EUR', 'GBP', 'UAH', 'JPY'];

  return (
    <LinearGradient
          colors={['#15181D', '#1F212E', '#33384E']}
          style={{flex: 1}}
        >
      <SafeAreaView style={styles.container}>
        <ScrollView contentContainerStyle={{ paddingBottom: 40 }} showsVerticalScrollIndicator={false}>
          <Text style={styles.header}>App Settings</Text>
          <Text style={styles.subheader}>Customize your global preferences</Text>
          <View style={styles.card}>
            <View style={styles.wrapper}>
              <MaterialIcons name="access-time" size={24} color="#fff" />
              <Text style={styles.cardTitle}>Time Zone</Text>
            </View>
            <Text style={styles.label}>Enter your time zone</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g. GMT+3"
              placeholderTextColor="#888"
              value={timeZone}
              onChangeText={setTimeZone}
            />
            <Text style={styles.note}>
              This affects how dates and times are displayed throughout the app.
            </Text>
          </View>

          <View style={styles.card}>
            <View style={styles.wrapper}>
              <FontAwesome name="money" size={22} color="#fff" />
              <Text style={styles.cardTitle}>Currency</Text>
            </View>
            <Text style={styles.label}>Select your preferred currency</Text>
            <View style={styles.row}>
              {currencies.map((c) => (
                <TouchableOpacity
                  key={c}
                  style={[styles.currencyButton, currency === c && styles.currencyActive]}
                  onPress={() => setCurrency(c)}
                >
                  <Text style={styles.currencyText}>{c}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
            <Text style={styles.saveText}>Save Settings</Text>
          </TouchableOpacity>
          <TouchableOpacity style={{marginBottom: 60 }} onPress={handleTermsPress}>
            <Text style={styles.privacy}>Privacy policy</Text>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  container: {
    flex: 1,
    padding: 20,
  },
  header: {
    color: '#fff',
    fontSize: 28,
    fontWeight: 'bold',
  },
  subheader: {
    color: '#aaa',
    marginBottom: 20,
  },
  card: {
    backgroundColor: '#33384E',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
  },
  wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 10,
  },
  cardTitle: {
    color: '#fff',
    fontSize: 18,
  },
  label: {
    color: '#aaa',
    fontSize: 14,
    marginBottom: 5,
  },
  input: {
    backgroundColor: '#3e3d3dff',
    color: '#fff',
    padding: 10,
    borderRadius: 8,
  },
  note: {
    color: '#888',
    fontSize: 12,
    marginTop: 8,
  },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  currencyButton: {
    borderWidth: 1,
    borderColor: '#444',
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 16,
    marginBottom: 10,
  },
  currencyActive: {
    backgroundColor: '#4AB416',
    borderColor: '#4AB416',
  },
  currencyText: {
    color: '#fff',
    fontSize: 14,
  },
  saveButton: {
    backgroundColor: '#4AB416',
    borderRadius: 20,
    paddingVertical: 12,
    alignItems: 'center',
    marginBottom: 30,
  },
  saveText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  privacy: { 
    color: '#4AB416', 
    textAlign: 'center',
    fontSize: 18,
    },
});

export default SettingsScreen;
