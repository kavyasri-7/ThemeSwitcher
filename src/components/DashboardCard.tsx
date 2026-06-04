import React from 'react';
import { StyleSheet, Text, View, Image, Dimensions } from 'react-native';
import { useTheme } from '../context/ThemeContext';

const { width } = Dimensions.get('window');

interface StatsProps {
  label: string;
  value: string;
  change: string;
  isPositive: boolean;
}

export const StatsCard: React.FC<StatsProps> = ({ label, value, change, isPositive }) => {
  const { colors } = useTheme();

  return (
    <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
      <Text style={[styles.statsLabel, { color: colors.subtext }]}>{label}</Text>
      <View style={styles.statsRow}>
        <Text style={[styles.statsValue, { color: colors.text }]}>{value}</Text>
        <View
          style={[
            styles.badge,
            { backgroundColor: isPositive ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)' },
          ]}
        >
          <Text style={[styles.badgeText, { color: isPositive ? '#10B981' : '#EF4444' }]}>
            {change}
          </Text>
        </View>
      </View>
    </View>
  );
};

export const ProfileCard: React.FC = () => {
  const { colors } = useTheme();

  return (
    <View style={[styles.card, styles.profileCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
      {/* <View style={styles.profileHeader}>
        <Image
          source={{ uri: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80' }}
          style={styles.avatar}
        />
        <View style={styles.profileInfo}>
          <Text style={[styles.profileName, { color: colors.text }]}>Kavyasri S.</Text>
          <Text style={[styles.profileRole, { color: colors.subtext }]}>Senior Lead Architect</Text>
        </View>
      </View> */}
      <View style={[styles.divider, { backgroundColor: colors.border }]} />
      <View style={styles.metaRow}>
        <View style={styles.metaItem}>
          <Text style={[styles.metaLabel, { color: colors.subtext }]}>Projects</Text>
          <Text style={[styles.metaValue, { color: colors.text }]}>24</Text>
        </View>
        <View style={styles.metaItem}>
          <Text style={[styles.metaLabel, { color: colors.subtext }]}>Efficiency</Text>
          <Text style={[styles.metaValue, { color: colors.success }]}>98.4%</Text>
        </View>
        <View style={styles.metaItem}>
          <Text style={[styles.metaLabel, { color: colors.subtext }]}>Level</Text>
          <Text style={[styles.metaValue, { color: colors.primary }]}>L8</Text>
        </View>
      </View>
    </View>
  );
};

export const SystemMetricCard: React.FC = () => {
  const { colors } = useTheme();

  return (
    <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
      <View style={styles.metricHeader}>
        <Text style={[styles.cardTitle, { color: colors.text }]}>System Performance</Text>
        <Text style={[styles.accentText, { color: colors.primary }]}>Live Updates</Text>
      </View>

      <View style={styles.progressContainer}>
        <View style={styles.progressLabelRow}>
          <Text style={[styles.progressLabel, { color: colors.text }]}>CPU Usage</Text>
          <Text style={[styles.progressVal, { color: colors.subtext }]}>42%</Text>
        </View>
        <View style={[styles.progressBarBg, { backgroundColor: colors.border }]}>
          <View style={[styles.progressBarFill, { width: '42%', backgroundColor: colors.primary }]} />
        </View>
      </View>

      <View style={styles.progressContainer}>
        <View style={styles.progressLabelRow}>
          <Text style={[styles.progressLabel, { color: colors.text }]}>Memory Utilization</Text>
          <Text style={[styles.progressVal, { color: colors.subtext }]}>68%</Text>
        </View>
        <View style={[styles.progressBarBg, { backgroundColor: colors.border }]}>
          <View style={[styles.progressBarFill, { width: '68%', backgroundColor: colors.accent }]} />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 24,
    borderWidth: 1,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    fontFamily: 'System',
  },
  profileCard: {
    paddingBottom: 16,
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    marginRight: 16,
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontSize: 18,
    fontWeight: '700',
    fontFamily: 'System',
    marginBottom: 4,
  },
  profileRole: {
    fontSize: 14,
    fontFamily: 'System',
  },
  divider: {
    height: 1,
    width: '100%',
    marginBottom: 16,
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  metaItem: {
    alignItems: 'center',
    flex: 1,
  },
  metaLabel: {
    fontSize: 12,
    fontFamily: 'System',
    marginBottom: 4,
  },
  metaValue: {
    fontSize: 16,
    fontWeight: '700',
    fontFamily: 'System',
  },
  statsLabel: {
    fontSize: 14,
    fontFamily: 'System',
    marginBottom: 8,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  statsValue: {
    fontSize: 26,
    fontWeight: '800',
    fontFamily: 'System',
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '700',
    fontFamily: 'System',
  },
  metricHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  accentText: {
    fontSize: 12,
    fontWeight: '600',
    fontFamily: 'System',
  },
  progressContainer: {
    marginBottom: 14,
  },
  progressLabelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  progressLabel: {
    fontSize: 14,
    fontWeight: '500',
    fontFamily: 'System',
  },
  progressVal: {
    fontSize: 12,
    fontFamily: 'System',
  },
  progressBarBg: {
    height: 8,
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    borderRadius: 4,
  },
});
