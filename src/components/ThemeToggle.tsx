import React, { useEffect, useRef } from 'react';
import { StyleSheet, Text, TouchableOpacity, Animated, View } from 'react-native';
import { useTheme } from '../context/ThemeContext';

export const ThemeToggle: React.FC = () => {
  const { theme, colors, isDark, toggleTheme } = useTheme();
  const animatedValue = useRef(new Animated.Value(isDark ? 1 : 0)).current;

  useEffect(() => {
    Animated.timing(animatedValue, {
      toValue: isDark ? 1 : 0,
      duration: 300,
      useNativeDriver: false, // Color and positioning layout transitions need native driver false
    }).start();
  }, [isDark, animatedValue]);

  // Interpolate position of the sliding toggle knob
  const translateX = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [4, 40], // Slider track width is 80, knob width is 36. 80 - 36 - 4 = 40.
  });

  // Interpolate track background color
  const trackBackgroundColor = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: ['#E2E8F0', '#334155'],
  });

  // Interpolate knob background color
  const knobBackgroundColor = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: ['#F59E0B', '#818CF8'], // Sun yellow to moon purple-blue
  });

  return (
    <View style={styles.container}>
      <Text style={[styles.label, { color: colors.subtext }]}>
        {isDark ? 'Dark Mode' : 'Light Mode'}
      </Text>
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={toggleTheme}
        style={styles.touchable}
      >
        <Animated.View
          style={[
            styles.track,
            { backgroundColor: trackBackgroundColor, borderColor: colors.border },
          ]}
        >
          <View style={styles.iconContainer}>
            <Text style={styles.emoji}>☀️</Text>
            <Text style={styles.emoji}>🌙</Text>
          </View>
          <Animated.View
            style={[
              styles.knob,
              {
                transform: [{ translateX }],
                backgroundColor: knobBackgroundColor,
              },
            ]}
          />
        </Animated.View>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 16,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    fontFamily: 'System',
  },
  touchable: {
    borderRadius: 24,
  },
  track: {
    width: 80,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    padding: 3,
    justifyContent: 'center',
    position: 'relative',
  },
  iconContainer: {
    position: 'absolute',
    left: 8,
    right: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  emoji: {
    fontSize: 16,
  },
  knob: {
    width: 34,
    height: 36,
    borderRadius: 18,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
    elevation: 3,
  },
});
export default ThemeToggle;
