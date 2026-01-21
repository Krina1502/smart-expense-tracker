import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text } from 'react-native-paper';
import { theme, spacing } from '@/utils/theme';

export const AnalyticsScreen: React.FC = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Analytics Screen</Text>
      <Text style={styles.note}>
        This screen will display charts and analytics using react-native-chart-kit.
        It will be implemented in a future task.
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.lg,
  },
  text: {
    fontSize: 24,
    fontWeight: '600',
    color: theme.colors.text,
    marginBottom: spacing.lg,
  },
  note: {
    fontSize: 14,
    color: theme.colors.placeholder,
    textAlign: 'center',
    fontStyle: 'italic',
    lineHeight: 20,
  },
});