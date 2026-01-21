import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut, 
  updateProfile,
  User as FirebaseUser 
} from 'firebase/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { auth } from '@/config/firebase';
import { apiService } from './api';
import { User, LoginForm, RegisterForm, ApiResponse } from '@/types';
import { STORAGE_KEYS } from '@/utils/constants';

class AuthService {
  // Register new user
  async register(formData: RegisterForm): Promise<User> {
    try {
      // Create user with Firebase Auth
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        formData.email,
        formData.password
      );

      // Update display name
      await updateProfile(userCredential.user, {
        displayName: formData.displayName,
      });

      // Get Firebase ID token
      const idToken = await userCredential.user.getIdToken();

      // Register user with backend API
      const response = await apiService.post<User>('/auth/register', {
        email: formData.email,
        displayName: formData.displayName,
        firebaseUid: userCredential.user.uid,
      });

      if (!response.success || !response.data) {
        throw new Error(response.error?.message || 'Registration failed');
      }

      // Store auth token and user data
      await apiService.setAuthToken(idToken);
      await AsyncStorage.setItem(STORAGE_KEYS.USER_DATA, JSON.stringify(response.data));

      return response.data;
    } catch (error: any) {
      throw new Error(error.message || 'Registration failed');
    }
  }

  // Login user
  async login(formData: LoginForm): Promise<User> {
    try {
      // Sign in with Firebase Auth
      const userCredential = await signInWithEmailAndPassword(
        auth,
        formData.email,
        formData.password
      );

      // Get Firebase ID token
      const idToken = await userCredential.user.getIdToken();

      // Login with backend API
      const response = await apiService.post<User>('/auth/login', {
        firebaseUid: userCredential.user.uid,
      });

      if (!response.success || !response.data) {
        throw new Error(response.error?.message || 'Login failed');
      }

      // Store auth token and user data
      await apiService.setAuthToken(idToken);
      await AsyncStorage.setItem(STORAGE_KEYS.USER_DATA, JSON.stringify(response.data));

      return response.data;
    } catch (error: any) {
      throw new Error(error.message || 'Login failed');
    }
  }

  // Logout user
  async logout(): Promise<void> {
    try {
      // Sign out from Firebase
      await signOut(auth);

      // Clear stored data
      await AsyncStorage.multiRemove([
        STORAGE_KEYS.AUTH_TOKEN,
        STORAGE_KEYS.USER_DATA,
      ]);

      // Clear API service token
      await apiService.clearAuthToken();
    } catch (error: any) {
      throw new Error(error.message || 'Logout failed');
    }
  }

  // Get current user from storage
  async getCurrentUser(): Promise<User | null> {
    try {
      const userData = await AsyncStorage.getItem(STORAGE_KEYS.USER_DATA);
      return userData ? JSON.parse(userData) : null;
    } catch {
      return null;
    }
  }

  // Check if user is authenticated
  async isAuthenticated(): Promise<boolean> {
    try {
      const token = await AsyncStorage.getItem(STORAGE_KEYS.AUTH_TOKEN);
      const user = await this.getCurrentUser();
      return !!(token && user);
    } catch {
      return false;
    }
  }

  // Refresh auth token
  async refreshToken(): Promise<string | null> {
    try {
      const currentUser = auth.currentUser;
      if (currentUser) {
        const idToken = await currentUser.getIdToken(true);
        await apiService.setAuthToken(idToken);
        return idToken;
      }
      return null;
    } catch {
      return null;
    }
  }

  // Verify token with backend
  async verifyToken(): Promise<boolean> {
    try {
      const response = await apiService.get<{ valid: boolean }>('/auth/verify');
      return response.success && response.data?.valid === true;
    } catch {
      return false;
    }
  }
}

export const authService = new AuthService();