import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const GameContext = createContext();

export const GameProvider = ({ children }) => {
  const [settings, setSettings] = useState({
    timeZone: 'UTC+14', 
    currency: 'USD', 
  });
  const [trips, setTrips] = useState([]); 

  useEffect(() => {
    const loadData = async () => {
      try {
        const savedSettings = await AsyncStorage.getItem('settings');
        if (savedSettings !== null) setSettings(JSON.parse(savedSettings) || {});
        const savedTrips = await AsyncStorage.getItem('trips');
        if (savedTrips !== null) setTrips(JSON.parse(savedTrips) || []);
      } catch (e) {
        console.log('Error loading data from AsyncStorage:', e);
        setTrips([])
      }
    };
    loadData();
  }, []);

  useEffect(() => {
    const saveData = async () => {
      try {
        await AsyncStorage.setItem('settings', JSON.stringify(settings));
        await AsyncStorage.setItem('trips', JSON.stringify(trips));
      } catch (e) {
        console.log('Error saving data to AsyncStorage:', e);
      }
    };
    saveData();
  }, [settings, trips]);

  const addSettings = (newSettings) => {
    setSettings((prev) => ({
      ...prev,
      ...newSettings,
    }));
  };

  const updateSettings = (newSettings) => {
    setSettings((prev) => ({
      ...prev,
      ...newSettings,
    }));
  };

  const addTrip = (trip) => {
    const newTrip = {
      id: Date.now(),
      date: trip.date,
      distance: trip.distance,
      transport: trip.transport,
      days: trip.days || 1, 
      expenses: trip.expenses || 0, 
      notes: trip.notes || '',
      destination: trip.destination || 'Unknown', 
    };
    setTrips((prev) => [...prev, newTrip]);
  };

  const deleteTrip = (id) => {
    setTrips((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <GameContext.Provider value={{ addTrip, deleteTrip, trips, addSettings, updateSettings, settings }}>
      {children}
    </GameContext.Provider>
  );
};

export const useGame = () => useContext(GameContext);