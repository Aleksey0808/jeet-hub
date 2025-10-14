import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ImageBackground,
  StyleSheet,
  Dimensions,
  ScrollView,
  TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useGame } from '../context/GameContext';
import { Ionicons, FontAwesome5, MaterialIcons } from '@expo/vector-icons';
import LinearGradient from 'react-native-linear-gradient';
import { useFont } from '../context/FontContext';

const { width } = Dimensions.get('window');

const AddTravelScreen = ({ navigation }) => {
  const fonts = useFont();
  const { addTrip } = useGame();

  const [date, setDate] = useState('');
  const [distance, setDistance] = useState('');
  const [transport, setTransport] = useState('');
  const [days, setDays] = useState('1');
  const [expenses, setExpenses] = useState('');
  const [destination, setDestination] = useState('');
  const [notes, setNotes] = useState('');

  const handleSave = () => {
    if (!date || !destination || !transport) {
      alert('Please fill all required fields');
      return;
    }

    addTrip({
      date,
      distance,
      transport,
      days: parseFloat(days) || 1,
      expenses: parseFloat(expenses) || 0,
      notes,
      destination,
    });

    navigation.goBack();
  };

  const transportOptions = [
    { id: 1, name: 'Car', icon: 'car' },
    { id: 2, name: 'Plane', icon: 'plane' },
    { id: 3, name: 'Train', icon: 'train' },
  ];

  return (
    <LinearGradient
          colors={['#15181D', '#1F212E', '#33384E']}
          style={{flex: 1}}
        >
      <SafeAreaView style={styles.container}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={styles.headerRow}>
            <TouchableOpacity onPress={() => navigation.goBack()}>
              <Ionicons name="arrow-back" size={28} color="#fff" />
            </TouchableOpacity>
            <View>
              <Text style={[styles.screenTitle, {fontFamily: fonts.regular}]}>Add Trip</Text>
              <Text style={[styles.subtitle, {fontFamily: fonts.regular}]}>Log your latest journey</Text>
            </View>
          </View>

          <View style={styles.form}>
            <Text style={[styles.label, {fontFamily: fonts.regular}]}>Destination *</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g. Paris"
              placeholderTextColor="#777"
              value={destination}
              onChangeText={setDestination}
            />

            <Text style={[styles.label, {fontFamily: fonts.regular}]}>Date *</Text>
            <TextInput
              style={styles.input}
              placeholder="DD.MM.YYYY 📅"
              placeholderTextColor="#777"
              value={date}
              onChangeText={setDate}
            />

            <Text style={[styles.label, {fontFamily: fonts.regular}]}>Transport *</Text>
            <View style={styles.transportRow}>
              {transportOptions.map((item) => (
                <TouchableOpacity
                  key={item.id}
                  style={[
                    styles.transportBtn,
                    transport === item.name && styles.transportBtnActive,
                  ]}
                  onPress={() => setTransport(item.name)}
                >
                  <FontAwesome5
                    name={item.icon}
                    size={20}
                    color={transport === item.name ? '#000' : '#ccc'}
                  />
                  <Text
                    style={[
                      styles.transportText,
                      transport === item.name && styles.transportTextActive,
                      {fontFamily: fonts.regular}
                    ]}
                  >
                    {item.name}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={[styles.label, {fontFamily: fonts.regular}]}>Distance (km)</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g. 250"
              placeholderTextColor="#777"
              keyboardType="numeric"
              value={distance}
              onChangeText={setDistance}
            />

            <View style={styles.row}>
              <View style={[styles.inputWrapper, { marginRight: 8 }]}>
                <Text style={[styles.label, {fontFamily: fonts.regular}]}>Days</Text>
                <TextInput
                  style={styles.input}
                  placeholder="1"
                  placeholderTextColor="#777"
                  keyboardType="numeric"
                  value={days}
                  onChangeText={setDays}
                />
              </View>
              <View style={styles.inputWrapper}>
                <Text style={[styles.label, {fontFamily: fonts.regular}]}>Expenses ($)</Text>
                <TextInput
                  style={styles.input}
                  placeholder="e.g. 120.50"
                  placeholderTextColor="#777"
                  keyboardType="numeric"
                  value={expenses}
                  onChangeText={setExpenses}
                />
              </View>
            </View>

            <Text style={[styles.label, {fontFamily: fonts.regular}]}>Notes</Text>
            <TextInput
              style={[styles.input, { height: 80, textAlignVertical: 'top' }]}
              placeholder="Trip highlights, memories, details..."
              placeholderTextColor="#777"
              multiline
              value={notes}
              onChangeText={setNotes}
            />
          </View>

          <View style={styles.summary}>
            <Text style={[styles.summaryTitle, {fontFamily: fonts.regular}]}>Trip Summary</Text>
            <View style={styles.summaryRow}>
              <MaterialIcons name="place" size={24} color="#22f623" />
              <Text style={[styles.summaryText, {fontFamily: fonts.regular}]}>
                {destination || 'No destination set'}
              </Text>
            </View>
            <View style={styles.summaryRow}>
              <FontAwesome5 name="road" size={22} color="#22f623" />
              <Text style={[styles.summaryText, {fontFamily: fonts.regular}]}>
                {distance ? `${distance} km` : 'No distance'}
              </Text>
            </View>
            <View style={styles.summaryRow}>
              <FontAwesome5 name="wallet" size={22} color="#22f623" />
              <Text style={[styles.summaryText, {fontFamily: fonts.regular}]}>
                ${expenses || '0.00'} spent
              </Text>
            </View>
          </View>

          <View style={styles.footer}>
            <TouchableOpacity onPress={() => navigation.goBack()}>
              <Ionicons name="close-circle" size={50} color="#FF4D4D" />
            </TouchableOpacity>
            <TouchableOpacity onPress={handleSave}>
              <Ionicons name="checkmark-circle" size={50} color="#22f623" />
            </TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    padding: 20 
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
    marginBottom: 20,
  },
  screenTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#fff',
  },
  subtitle: {
    fontSize: 16,
    color: '#9CA3AF',
  },
  label: {
    color: '#fff',
    marginBottom: 6,
    fontWeight: '500',
  },
  input: {
    backgroundColor: '#33384E',
    borderRadius: 22,
    padding: 12,
    marginBottom: 14,
    color: '#fff',
  },
  form: { 
    marginBottom: 20 
  },
  row: { 
    flexDirection: 'row', 
    justifyContent: 'space-between' 
  },
  inputWrapper: { flex: 1 },
  transportRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 10,
  },
  transportBtn: {
    backgroundColor: '#33384E',
    flex: 1,
    marginHorizontal: 4,
    paddingVertical: 10,
    borderRadius: 16,
    alignItems: 'center',
  },
  transportBtnActive: {
    backgroundColor: '#22f623',
  },
  transportText: {
    color: '#ccc',
    fontSize: 13,
    marginTop: 4,
  },
  transportTextActive: {
    color: '#000',
    fontWeight: '700',
  },
  summary: {
    backgroundColor: '#15181D',
    borderRadius: 22,
    padding: 16,
    marginTop: 10,
    marginBottom: 30,
  },
  summaryTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 10,
  },
  summaryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 8,
  },
  summaryText: {
    color: '#ccc',
    fontSize: 15,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 30,
  },
});

export default AddTravelScreen;
