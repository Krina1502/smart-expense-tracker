import React from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import { Text, Button, Card, Avatar } from 'react-native-paper';
import { useAuth } from '@/contexts/AuthContext';
import { theme, spacing, shadows } from '@/utils/theme';

export const ProfileScreen: React.FC = () => {
  const { user, logout } = useAuth();

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: async () => {
            try {
              await logout();
            } catch (error: any) {
              Alert.alert('Error', error.message || 'Failed to logout');
            }
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <Card style={[styles.card, shadows.medium]}>
        <Card.Content style={styles.cardContent}>
          <View style={styles.header}>
            <Avatar.Text
              size={80}
              label={user?.displayName?.charAt(0) || user?.email?.charAt(0) || 'U'}
              style={styles.avatar}
            />
            <Text style={styles.name}>{user?.displayName || 'User'}</Text>
            <Text style={styles.email}>{user?.email}</Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Account</Text>
            <Button
              mode="outlined"
              onPress={() => Alert.alert('Coming Soon', 'This feature will be implemented soon')}
              style={styles.menuButton}
              contentStyle={styles.menuButtonContent}
            >
              Edit Profile
            </Button>
            <Button
              mode="outlined"
              onPress={() => Alert.alert('Coming Soon', 'This feature will be implemented soon')}
              style={styles.menuButton}
              contentStyle={styles.menuButtonContent}
            >
              Settings
            </Button>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Support</Text>
            <Button
              mode="outlined"
              onPress={() => Alert.alert('Coming Soon', 'This feature will be implemented soon')}
              style={styles.menuButton}
              contentStyle={styles.menuButtonContent}
            >
              Help & Support
            </Button>
            <Button
              mode="outlined"
              onPress={() => Alert.alert('Coming Soon', 'This feature will be implemented soon')}
              style={styles.menuButton}
              contentStyle={styles.menuButtonContent}
            >
              Privacy Policy
            </Button>
          </View>

          <Button
            mode="contained"
            onPress={handleLogout}
            style={styles.logoutButton}
            buttonColor={theme.colors.error}
            contentStyle={styles.buttonContent}
          >
            Logout
          </Button>
        </Card.Content>
      </Card>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
    padding: spacing.md,
  },
  card: {
    backgroundColor: theme.colors.surface,
  },
  cardContent: {
    padding: spacing.lg,
  },
  header: {
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  avatar: {
    backgroundColor: theme.colors.primary,
    marginBottom: spacing.md,
  },
  name: {
    fontSize: 24,
    fontWeight: '600',
    color: theme.colors.text,
    marginBottom: spacing.xs,
  },
  email: {
    fontSize: 16,
    color: theme.colors.placeholder,
  },
  section: {
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: theme.colors.text,
    marginBottom: spacing.md,
  },
  menuButton: {
    marginBottom: spacing.sm,
    borderColor: theme.colors.disabled,
  },
  menuButtonContent: {
    paddingVertical: spacing.xs,
    justifyContent: 'flex-start',
  },
  logoutButton: {
    marginTop: spacing.lg,
  },
  buttonContent: {
    paddingVertical: spacing.xs,
  },
});