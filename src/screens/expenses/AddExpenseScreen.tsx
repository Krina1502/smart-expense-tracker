import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { Text, TextInput, Button, Card } from 'react-native-paper';
import { Picker } from '@react-native-picker/picker';
import DateTimePicker from 'react-native-date-picker';
import { StackNavigationProp } from '@react-navigation/stack';
import { ExpenseStackParamList, ExpenseForm, Category } from '@/types';
import { expenseService } from '@/services/expenseService';
import { categoryService } from '@/services/categoryService';
import { validateAmount, formatDate, parseAmount } from '@/utils/helpers';
import { theme, spacing, shadows } from '@/utils/theme';
import { ERROR_MESSAGES } from '@/utils/constants';

type AddExpenseScreenNavigationProp = StackNavigationProp<ExpenseStackParamList, 'AddExpense'>;

interface Props {
  navigation: AddExpenseScreenNavigationProp;
}

export const AddExpenseScreen: React.FC<Props> = ({ navigation }) => {
  const [formData, setFormData] = useState<ExpenseForm>({
    amount: '',
    description: '',
    categoryId: null,
    expenseDate: new Date(),
  });
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [errors, setErrors] = useState<Partial<ExpenseForm>>({});

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    try {
      const categoriesData = await categoryService.getCategories();
      setCategories(categoriesData);
    } catch (error) {
      console.error('Error loading categories:', error);
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<ExpenseForm> = {};

    if (!formData.amount || !validateAmount(formData.amount)) {
      newErrors.amount = ERROR_MESSAGES.INVALID_AMOUNT;
    }

    if (!formData.categoryId) {
      newErrors.categoryId = ERROR_MESSAGES.CATEGORY_REQUIRED;
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    try {
      setIsLoading(true);
      
      await expenseService.createExpense({
        amount: parseAmount(formData.amount),
        description: formData.description.trim(),
        categoryId: formData.categoryId!,
        expenseDate: formData.expenseDate.toISOString().split('T')[0],
      });

      Alert.alert('Success', 'Expense added successfully', [
        { text: 'OK', onPress: () => navigation.goBack() },
      ]);
    } catch (error: any) {
      Alert.alert('Error', error.message || ERROR_MESSAGES.GENERIC_ERROR);
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (field: keyof ExpenseForm, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Card style={[styles.card, shadows.medium]}>
          <Card.Content style={styles.cardContent}>
            <TextInput
              label="Amount"
              value={formData.amount}
              onChangeText={(value) => handleInputChange('amount', value)}
              keyboardType="decimal-pad"
              error={!!errors.amount}
              style={styles.input}
              left={<TextInput.Affix text="$" />}
            />
            {errors.amount && (
              <Text style={styles.errorText}>{errors.amount}</Text>
            )}

            <View style={styles.pickerContainer}>
              <Text style={styles.pickerLabel}>Category</Text>
              <Picker
                selectedValue={formData.categoryId}
                onValueChange={(value) => handleInputChange('categoryId', value)}
                style={styles.picker}
              >
                <Picker.Item label="Select a category" value={null} />
                {categories.map((category) => (
                  <Picker.Item
                    key={category.id}
                    label={category.name}
                    value={category.id}
                  />
                ))}
              </Picker>
            </View>
            {errors.categoryId && (
              <Text style={styles.errorText}>{errors.categoryId}</Text>
            )}

            <TextInput
              label="Description"
              value={formData.description}
              onChangeText={(value) => handleInputChange('description', value)}
              multiline
              numberOfLines={3}
              error={!!errors.description}
              style={styles.input}
            />
            {errors.description && (
              <Text style={styles.errorText}>{errors.description}</Text>
            )}

            <Button
              mode="outlined"
              onPress={() => setShowDatePicker(true)}
              style={styles.dateButton}
              icon="calendar"
            >
              {formatDate(formData.expenseDate.toISOString())}
            </Button>

            <Button
              mode="contained"
              onPress={handleSubmit}
              loading={isLoading}
              disabled={isLoading}
              style={styles.submitButton}
              contentStyle={styles.buttonContent}
            >
              Add Expense
            </Button>
          </Card.Content>
        </Card>
      </ScrollView>

      <DateTimePicker
        modal
        open={showDatePicker}
        date={formData.expenseDate}
        mode="date"
        onConfirm={(date) => {
          setShowDatePicker(false);
          handleInputChange('expenseDate', date);
        }}
        onCancel={() => setShowDatePicker(false)}
      />
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  scrollContent: {
    flexGrow: 1,
    padding: spacing.md,
  },
  card: {
    backgroundColor: theme.colors.surface,
  },
  cardContent: {
    padding: spacing.lg,
  },
  input: {
    marginBottom: spacing.md,
    backgroundColor: theme.colors.surface,
  },
  pickerContainer: {
    marginBottom: spacing.md,
  },
  pickerLabel: {
    fontSize: 16,
    color: theme.colors.text,
    marginBottom: spacing.xs,
  },
  picker: {
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.disabled,
    borderRadius: 4,
  },
  dateButton: {
    marginBottom: spacing.lg,
  },
  submitButton: {
    marginTop: spacing.md,
  },
  buttonContent: {
    paddingVertical: spacing.xs,
  },
  errorText: {
    color: theme.colors.error,
    fontSize: 12,
    marginTop: -spacing.sm,
    marginBottom: spacing.md,
  },
});