import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Card, Text, IconButton } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Expense } from '@/types';
import { formatCurrency, formatDate, getContrastColor } from '@/utils/helpers';
import { theme, spacing, shadows } from '@/utils/theme';

interface ExpenseCardProps {
  expense: Expense;
  onPress?: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
  showActions?: boolean;
}

export const ExpenseCard: React.FC<ExpenseCardProps> = ({
  expense,
  onPress,
  onEdit,
  onDelete,
  showActions = true,
}) => {
  const categoryColor = expense.category.color;
  const textColor = getContrastColor(categoryColor);

  return (
    <TouchableOpacity onPress={onPress} disabled={!onPress}>
      <Card style={[styles.card, shadows.small]}>
        <View style={styles.content}>
          <View style={styles.leftSection}>
            <View 
              style={[
                styles.categoryIndicator, 
                { backgroundColor: categoryColor }
              ]}
            >
              <MaterialCommunityIcons
                name={expense.category.icon as any || 'wallet'}
                size={20}
                color={textColor}
              />
            </View>
            <View style={styles.expenseInfo}>
              <Text style={styles.amount}>
                {formatCurrency(expense.amount)}
              </Text>
              <Text style={styles.category}>
                {expense.category.name}
              </Text>
              <Text style={styles.date}>
                {formatDate(expense.expenseDate)}
              </Text>
            </View>
          </View>

          <View style={styles.rightSection}>
            {expense.description && (
              <Text style={styles.description} numberOfLines={2}>
                {expense.description}
              </Text>
            )}
            
            {showActions && (
              <View style={styles.actions}>
                {onEdit && (
                  <IconButton
                    icon="pencil"
                    size={20}
                    onPress={onEdit}
                    style={styles.actionButton}
                  />
                )}
                {onDelete && (
                  <IconButton
                    icon="delete"
                    size={20}
                    onPress={onDelete}
                    iconColor={theme.colors.error}
                    style={styles.actionButton}
                  />
                )}
              </View>
            )}
          </View>
        </View>
      </Card>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    marginHorizontal: spacing.md,
    marginVertical: spacing.xs,
    backgroundColor: theme.colors.surface,
  },
  content: {
    flexDirection: 'row',
    padding: spacing.md,
    alignItems: 'center',
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  categoryIndicator: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  expenseInfo: {
    flex: 1,
  },
  amount: {
    fontSize: 18,
    fontWeight: '600',
    color: theme.colors.text,
    marginBottom: 2,
  },
  category: {
    fontSize: 14,
    color: theme.colors.placeholder,
    marginBottom: 2,
  },
  date: {
    fontSize: 12,
    color: theme.colors.placeholder,
  },
  rightSection: {
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    minHeight: 60,
  },
  description: {
    fontSize: 12,
    color: theme.colors.text,
    maxWidth: 120,
    textAlign: 'right',
    marginBottom: spacing.xs,
  },
  actions: {
    flexDirection: 'row',
  },
  actionButton: {
    margin: 0,
    padding: 0,
  },
});