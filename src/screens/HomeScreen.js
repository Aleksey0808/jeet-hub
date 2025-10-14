import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, FontAwesome, FontAwesome5 } from '@expo/vector-icons';
import LinearGradient from 'react-native-linear-gradient';
import { useGame } from '../context/GameContext';
import TravelCard from '../components/TravelCard';
import DeleteModal from '../components/DeleteModal';
import { format } from 'date-fns';
import { formatInTimeZone } from 'date-fns-tz';
import { useFont } from '../context/FontContext';

const { width } = Dimensions.get('window');

const HomeScreen = ({ navigation }) => {
  const fonts = useFont();
  const { trips, settings } = useGame();
  const [transport, setTransport] = useState('Plane');
  const [visibleModal, setVisibleModal] = useState(false);
  const [currentId, setCurrentId] = useState(null);

  const totalDays = trips?.reduce((acc, item) => acc + parseFloat(item.days || 0), 0);
  const totalExpenses = trips?.reduce((acc, item) => acc + parseFloat(item.expenses || 0), 0);

  const filterTrips = trips.filter((item) => item.transport === transport);
  console.log(trips)

  const getFormattedDate = () => {
    const date = new Date();
    const timeZone = settings?.timeZone || 'UTC'; 

    try {
      return formatInTimeZone(date, timeZone, 'MMM dd yyyy');
    } catch (error) {
      console.warn('Invalid time zone:', timeZone);
      return format(date, 'MMM dd yyyy'); 
    }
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
    <SafeAreaView style={styles.root}>
        <Text style={[styles.headerTitle, {fontFamily: fonts.regular}]}>Travel</Text>
        <Text style={[styles.subtitle, {fontFamily: fonts.regular}]}>Your travel insights</Text>
        <Text style={[styles.dateText, {marginBottom: 10,}]}>{getFormattedDate()}</Text>
        <View style={styles.choiceBar}>
          {transportOptions.map((item) => (
            <TouchableOpacity
              key={item.id}
              onPress={() => setTransport(item.name)}
              style={[
                styles.choiceButton,
                transport === item.name && styles.choiceButtonActive,
              ]}
            >
              <FontAwesome5
                  name={item.icon}
                  size={20}
                  color={transport === item.name ? '#000' : '#4AB416'}
                />
              <Text
                style={[
                  styles.choiceText,
                  transport === item.name && styles.choiceTextActive,
                  {fontFamily: fonts.regular}
                ]}
              >
                {item.name}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
        <View style={styles.summaryContainer}>
          <View style={styles.summaryCard}>
            <Text style={[styles.cardLabel, {fontFamily: fonts.regular}]}>Total Days</Text>
            <Text style={[styles.cardValue, {fontFamily: fonts.regular}]}>{totalDays.toFixed(1)}</Text>
          </View>

          <View style={styles.summaryCard}>
            <Text style={[styles.cardLabel, {fontFamily: fonts.regular}]}>Expenses</Text>
            <Text style={[styles.cardValue, {fontFamily: fonts.regular}]}>${totalExpenses.toFixed(2)}</Text>
          </View>
        </View>

  
        <View style={styles.recentHeader}>
          <Text style={[styles.recentTitle, {fontFamily: fonts.regular}]}>Recent Trips</Text>
          <TouchableOpacity onPress={() => navigation.navigate('AddTravel')}>
            <Ionicons name="add-circle" size={30} color="#ffffffff" />
          </TouchableOpacity>
        </View>

        {filterTrips.length === 0 ? (
          <View style={styles.emptyState}>
            <Ionicons name="airplane-outline" size={60} color="#555" />
            <Text style={[styles.emptyTitle, {fontFamily: fonts.regular}]}>No trips yet</Text>
            <Text style={[styles.emptyText, {fontFamily: fonts.regular}]}>Start exploring the world</Text>
          </View>
        ) : (
          <FlatList
            data={filterTrips}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => (
              <TravelCard
                item={item}
                onDelete={() => {
                  setCurrentId(item);
                  setVisibleModal(true);
                }}
              />
            )}
            style={{ marginTop: 10 }}
            showsVerticalScrollIndicator={false}
          />
        )}

        <DeleteModal
          isVisible={visibleModal}
          onClose={() => setVisibleModal(false)}
          id={currentId?.id}
          date={currentId?.date}
        />
    </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    paddingHorizontal: 20,
  },
  headerTitle: {
    fontSize: 28,
    color: '#4AB416',
    fontWeight: '700',
    marginTop: 10,
  },
  subtitle: {
    color: '#4AB416',
    fontSize: 15,
    marginBottom: 20,
  },
  dateText: {
    color: '#4AB416', 
    fontSize: 14,
  },
  choiceBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#33384E',
    borderRadius: 20,
    padding: 6,
    marginBottom: 25,
  },
  choiceButton: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 10,
    borderRadius: 16,
    gap: 4,
  },
  choiceButtonActive: {
    backgroundColor: '#22f623',
  },
  choiceText: {
    color: '#4AB416',
    fontSize: 15,
  },
  choiceTextActive: {
    color: '#000',
    fontWeight: '600',
  },
  summaryContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
    marginBottom: 25,
  },
  summaryCard: {
    flex: 1,
    padding: 20,
    borderRadius: 20,
  },
  cardLabel: {
    color: '#4AB416',
    fontSize: 15,
  },
  cardValue: {
    color: '#4AB416',
    fontSize: 24,
    fontWeight: '700',
    marginTop: 5,
  },
  recentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  recentTitle: {
    color: '#4AB416',
    fontSize: 20,
    fontWeight: '600',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 40,
    gap: 8,
  },
  emptyTitle: {
    color: '#22f623',
    fontSize: 18,
    fontWeight: '600',
  },
  emptyText: {
    color: '#aaa',
    fontSize: 14,
  },
});

export default HomeScreen;
