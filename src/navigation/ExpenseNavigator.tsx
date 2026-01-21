import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { ExpenseListScreen } from '@/screens/expenses/ExpenseListScreen';
import { AddExpenseScreen } from '@/screens/expenses/AddExpenseScreen';
import { EditExpenseScreen } from '@/screens/expenses/EditExpenseScreen';
import { ExpenseDetailsScreen } from '@/screens/expenses/ExpenseDetailsScreen';
import { ExpenseStackParamList } from '@/types';
import { theme } from '@/utils/theme';

const Stack = createStackNavigator<ExpenseStackParamList>();

export const ExpenseNavigator: React.FC = () => {
  return (
    <Stack.Navigator
      initialRouteName="ExpenseList"
      screenOptions={{
        headerStyle: {
          backgroundColor: theme.colors.primary,
        },
        headerTintColor: '#FFFFFF',
        headerTitleStyle: {
          fontWeight: '600',
        },
        cardStyle: { backgroundColor: theme.colors.background },
      }}
    >
      <Stack.Screen 
        name="ExpenseList" 
        component={ExpenseListScreen}
        options={{ title: 'Expenses' }}
      />
      <Stack.Screen 
        name="AddExpense" 
        component={AddExpenseScreen}
        options={{ title: 'Add Expense' }}
      />
      <Stack.Screen 
        name="EditExpense" 
        component={EditExpenseScreen}
        options={{ title: 'Edit Expense' }}
      />
      <Stack.Screen 
        name="ExpenseDetails" 
        component={ExpenseDetailsScreen}
        options={{ title: 'Expense Details' }}
      />
    </Stack.Navigator>
  );
};