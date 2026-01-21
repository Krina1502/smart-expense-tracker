import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  RefreshControl,
  Alert,
} from 'react-native';
import { FAB, Searchbar, Text } from 'react-native-paper';
import { StackNavigationProp } from '@react-navigation/stack';
import { useFocusEffect } from '@react-navigation/native';
import { ExpenseStackParamList, Expense } from '@/types';
import { ExpenseCard } from '@/components/ExpenseCard';
import { LoadingSpinner } from '@/components/LoadingSpinner';
import { expenseService } from '@/services/expenseService';
import { theme, spacing } from '@/utils/theme';
import { getErrorMessage } from '@/utils/helpers';

type ExpenseListScreenNavigationProp = StackNavigationProp<ExpenseStackParamList, 'ExpenseList'>;

interface Props {
  navigation: ExpenseListScreenNavigationProp;
}

export const ExpenseListScreen: React.FC<Props> = ({ navigation }) => {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const loadExpenses = async (pageNum: number = 1, search?: string) => {
    try {
      const response = await expenseService.getExpenses({
        page: pageNum,
        limit: 20,
        search: search || searchQuery,
      });

      if (pageNum === 1) {
        setExpenses(response.expenses);
      } else {
        setExpenses(prev => [...prev, ...response.expenses]);
      }

      setHasMore(response.page < response.totalPages);
      setPage(pageNum);
    } catch (error) {
      Alert.alert('Error', getErrorMessage(error));
    }
  };

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await loadExpenses(1);
    setIsRefreshing(false);
  };

  const handleLoadMore = () => {
    if (hasMore && !isLoading) {
      loadExpenses(page + 1);
    }
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (query.length === 0 || query.length >= 3) {
      loadExpenses(1, query);
    }
  };

  const handleDeleteExpense = (expense: Expense) => {
    Alert.alert(
      'Delete Expense',
      `Are you sure you want to delete this expense?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await expenseService.deleteExpense(expense.id);
              setExpenses(prev => prev.filter(e => e.id !== expense.id));
            } catch (error) {
              Alert.alert('Error', getErrorMessage(error));
            }
          },
        },
      ]
    );
  };

  useFocusEffect(
    useCallback(() => {
      setIsLoading(true);
      loadExpenses(1).finally(() => setIsLoading(false));
    }, [])
  );

  const renderExpense = ({ item }: { item: Expense }) => (
    <ExpenseCard
      expense={item}
      onPress={() => navigation.navigate('ExpenseDetails', { expenseId: item.id })}
      onEdit={() => navigation.navigate('EditExpense', { expenseId: item.id })}
      onDelete={() => handleDeleteExpense(item)}
    />
  );

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <Text style={styles.emptyText}>No expenses found</Text>
      <Text style={styles.emptySubtext}>
        {searchQuery ? 'Try adjusting your search' : 'Tap the + button to add your first expense'}
      </Text>
    </View>
  );

  if (isLoading && expenses.length === 0) {
    return <LoadingSpinner message="Loading expenses..." />;
  }

  return (
    <View style={styles.container}>
      <Searchbar
        placeholder="Search expenses..."
        onChangeText={handleSearch}
        value={searchQuery}
        style={styles.searchbar}
      />

      <FlatList
        data={expenses}
        renderItem={renderExpense}
        keyExtractor={(item) => item.id.toString()}
        refreshControl={
          <RefreshControl refreshing={isRefreshing} onRefresh={handleRefresh} />
        }
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.1}
        ListEmptyComponent={renderEmptyState}
        contentContainerStyle={expenses.length === 0 ? styles.emptyContainer : undefined}
      />

      <FAB
        icon="plus"
        style={styles.fab}
        onPress={() => navigation.navigate('AddExpense')}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  searchbar: {
    margin: spacing.md,
    backgroundColor: theme.colors.surface,
  },
  emptyContainer: {
    flex: 1,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.xl,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    color: theme.colors.text,
    marginBottom: spacing.sm,
  },
  emptySubtext: {
    fontSize: 14,
    color: theme.colors.placeholder,
    textAlign: 'center',
    lineHeight: 20,
  },
  fab: {
    position: 'absolute',
    margin: spacing.md,
    right: 0,
    bottom: 0,
    backgroundColor: theme.colors.primary,
  },
});