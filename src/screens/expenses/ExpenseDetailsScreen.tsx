import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text } from 'react-native-paper';
import { StackNavigationProp } from '@react-navigation/stack';
import { RouteProp } from '@react-navigation/native';
import { ExpenseStackParamList } from '@/types';
import { theme, spacing } from '@/utils/theme';

type ExpenseDetailsScreenNavigationProp = StackNavigationProp<ExpenseStackParamList, 'ExpenseDetails'>;
type ExpenseDetailsScreenRouteProp = RouteProp<ExpenseStackParamList, 'ExpenseDetails'>;

interface Props {
  navigation: ExpenseDetailsScreenNavigationProp;
  route: ExpenseDetailsScreenRouteProp;
}

export const ExpenseDetailsScreen: React.FC<Props> = ({ navigation, route }) => {
  const { expenseId } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Expense Details Screen</Text>
      <Text style={styles.subtext}>Expense ID: {expenseId}</Text>
      <Text style={styles.note}>This screen will be implemented in a future task</Text>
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
    marginBottom: spacing.md,
  },
  subtext: {
    fontSize: 16,
    color: theme.colors.placeholder,
    marginBottom: spacing.lg,
  },
  note: {
    fontSize: 14,
    color: theme.colors.placeholder,
    textAlign: 'center',
    fontStyle: 'italic',
  },
});