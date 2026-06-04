import React from 'react';
import { StyleSheet, Text, View, ScrollView, SafeAreaView, StatusBar, TouchableOpacity } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { ThemeToggle } from '../components/ThemeToggle';
import { ProfileCard, StatsCard, SystemMetricCard } from '../components/DashboardCard';

export const HomeScreen: React.FC = () => {
  const { colors, isDark } = useTheme();

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
      <StatusBar
        barStyle={colors.statusBar}
        backgroundColor={colors.background}
        translucent={false}
      />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header Section */}
        <View style={styles.header}>
          <View>
            <Text style={[styles.greeting, { color: colors.subtext }]}>Hello, Kavyasri</Text>
            <Text style={[styles.title, { color: colors.text }]}>Dashboard</Text>
          </View>
          <TouchableOpacity
            style={[styles.bellBtn, { backgroundColor: colors.card, borderColor: colors.border }]}
            activeOpacity={0.7}
          >
            <Text style={styles.bellEmoji}>🔔</Text>
            <View style={styles.bellDot} />
          </TouchableOpacity>
        </View>

        {/* Theme Toggle Component */}
        <View style={[styles.toggleWrapper, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <ThemeToggle />
        </View>

        {/* Profile Card */}
        <ProfileCard />

        {/* Analytics Section Title */}
        {/* <Text style={[styles.sectionTitle, { color: colors.text }]}>Performance Insights</Text> */}

        {/* Grid of Stats Cards */}
        {/* <View style={styles.statsGrid}>
          <View style={styles.gridCol}>
            <StatsCard
              label="Active Tasks"
              value="18 / 24"
              change="+12.5%"
              isPositive={true}
            />
          </View>
          <View style={styles.gridCol}>
            <StatsCard
              label="Bugs Resolved"
              value="142"
              change="-4.2%"
              isPositive={false}
            />
          </View>
        </View> */}

        {/* System Performance Cards */}
        <SystemMetricCard />

        {/* Footer info */}
        {/* <Text style={[styles.footerText, { color: colors.subtext }]}>
          Theme Switcher iOS App • Context API
        </Text> */}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  greeting: {
    fontSize: 14,
    fontWeight: '500',
    fontFamily: 'System',
    marginBottom: 4,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    fontFamily: 'System',
    letterSpacing: -0.5,
  },
  bellBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  bellEmoji: {
    fontSize: 18,
  },
  bellDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#EC4899',
    position: 'absolute',
    top: 10,
    right: 12,
  },
  toggleWrapper: {
    borderRadius: 20,
    borderWidth: 1,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 8,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    fontFamily: 'System',
    marginTop: 10,
    marginBottom: 16,
  },
  statsGrid: {
    flexDirection: 'row',
    marginHorizontal: -8,
  },
  gridCol: {
    flex: 1,
    paddingHorizontal: 8,
  },
  footerText: {
    textAlign: 'center',
    fontSize: 12,
    marginTop: 16,
    fontFamily: 'System',
  },
});

export default HomeScreen;
