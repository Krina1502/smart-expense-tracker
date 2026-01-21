import React from 'react';
import { View, StyleSheet } from 'react-native';
import { LoadingSpinner } from '@/components/LoadingSpinner';
import { theme } from '@/utils/theme';

export const LoadingScreen: React.FC = () => {
  return (
    <View style={styles.container}>
      <LoadingSpinner message="Loading Smart Expense Tracker..." />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
});