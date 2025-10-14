import React, { useState, useMemo } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BarChart, PieChart } from 'react-native-chart-kit';
import { Dimensions } from 'react-native';
import { Ionicons, FontAwesome5 } from '@expo/vector-icons';
import { useGame } from '../context/GameContext';
import LinearGradient from 'react-native-linear-gradient';

const screenWidth = Dimensions.get('window').width - 40;

const StatsScreen = () => {
  const { trips, settings } = useGame();

  const totalDays = useMemo(() => trips?.reduce((sum, t) => sum + parseFloat(t.days || 0), 0) || 0, [trips]);
  const totalExpenses = useMemo(() => trips?.reduce((sum, t) => sum + parseFloat(t.expenses || 0), 0) || 0, [trips]);
  const totalDistance = useMemo(() => trips?.reduce((sum, t) => sum + parseFloat(t.distance || 0), 0) || 0, [trips]);
  const avgDaysPerTrip = useMemo(() => (trips.length ? totalDays / trips.length : 0), [trips, totalDays]);

  const expenseData = useMemo(() => ({
    labels: trips.map((t) => t.destination || 'Unknown'),
    datasets: [{ data: trips.map((t) => parseFloat(t.expenses || 0)) }],
  }), [trips]);

  return (
    <LinearGradient
      colors={['#15181D', '#1F212E', '#33384E']}
      style={styles.background}
    >
      <SafeAreaView style={styles.container}>
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          <Text style={styles.header}>Travel Insights</Text>
          <Text style={styles.subheader}>Your Journey at a Glance</Text>

          <View style={styles.statsGrid}>
            <View style={styles.statCard}>
              <Ionicons name="calendar-outline" size={30} color="#4AB416" />
              <Text style={styles.statTitle}>Total Days</Text>
              <Text style={styles.statValue}>{totalDays.toFixed(1)}</Text>
              <Text style={styles.statSub}>Avg: {avgDaysPerTrip.toFixed(1)} days/trip</Text>
            </View>

            <View style={styles.statCard}>
              <FontAwesome5 name="money-bill-wave" size={30} color="#4AB416" />
              <Text style={styles.statTitle}>Total Expenses</Text>
              <Text style={styles.statValue}>${totalExpenses.toFixed(2)}</Text>
              <Text style={styles.statSub}>+{(totalExpenses / (trips.length || 1) * 0.1).toFixed(2)}%</Text>
            </View>

            <View style={styles.statCard}>
              <Ionicons name="navigate-outline" size={30} color="#4AB416" />
              <Text style={styles.statTitle}>Total Distance</Text>
              <Text style={styles.statValue}>{totalDistance.toFixed(0)} km</Text>
              <Text style={styles.statSub}>Avg trip</Text>
            </View>
          </View>

          <View style={styles.chartCard}>
            <Text style={styles.chartTitle}>Expense Breakdown</Text>
            <PieChart
              data={expenseData.labels.length ? expenseData.datasets[0].data.map((v, i) => ({
                name: expenseData.labels[i],
                value: v,
                color: `hsl(${i * 60}, 70%, 50%)`,
                legendFontColor: '#7F7F7F',
                legendFontSize: 12,
              })) : [{ name: 'No Data', value: 1, color: '#ccc' }]}
              width={screenWidth}
              height={200}
              chartConfig={{
                backgroundColor: '#e0e7ff',
                backgroundGradientFrom: '#e0e7ff',
                backgroundGradientTo: '#c7d2fe',
                color: (opacity = 1) => `rgba(255, 215, 0, ${opacity})`,
              }}
              accessor="value"
              backgroundColor="transparent"
              paddingLeft="15"
              style={styles.chart}
            />
          </View>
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
    padding: 15,
  },
  scrollContent: {
    paddingBottom: 100,
    alignItems: 'center',
  },
  header: {
    color: '#4AB416',
    fontSize: 34,
    fontWeight: '800',
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
  subheader: {
    color: '#a3bffa',
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 25,
    fontStyle: 'italic',
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    flexWrap: 'wrap',
    marginBottom: 25,
  },
  statCard: {
    width: '40%',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 20,
    padding: 15,
    marginBottom: 15,
    alignItems: 'center',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
  },
  statTitle: {
    color: '#a3bffa',
    fontSize: 16,
    marginTop: 10,
    textAlign: 'center',
  },
  statValue: {
    color: '#4AB416',
    fontSize: 16,
    fontWeight: '700',
    marginTop: 5,
    textAlign: 'center',
  },
  statSub: {
    color: '#d1d5db',
    fontSize: 12,
    textAlign: 'center',
  },
  chartCard: {
    width: '100%',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 20,
    padding: 15,
    marginBottom: 25,
    elevation: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  chartTitle: {
    color: '#4AB416',
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 10,
    textAlign: 'center',
  },
  chart: {
    borderRadius: 15,
  },
});

export default StatsScreen;