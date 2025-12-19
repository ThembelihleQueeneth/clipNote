import { storage } from './storage';
import { User } from '@/types';
import uuid from 'react-native-uuid';

export const auth = {
  async register(email: string, username: string, password: string): Promise<{ success: boolean; message: string }> {
    const users = await storage.getUsers();
    
    if (users.some(u => u.email === email)) {
      return { success: false, message: 'Email already registered' };
    }
    
    const newUser: User = {
      id: uuid.v4() as string,
      email,
      username,
      password, // Note: In production, hash this password!
    };
    
    users.push(newUser);
    await storage.saveUsers(users);
    await storage.setCurrentUser(newUser);
    
    return { success: true, message: 'Registration successful' };
  },

  async login(email: string, password: string): Promise<{ success: boolean; message: string; user?: User }> {
    const users = await storage.getUsers();
    const user = users.find(u => u.email === email && u.password === password);
    
    if (!user) {
      return { success: false, message: 'Invalid credentials' };
    }
    
    await storage.setCurrentUser(user);
    return { success: true, message: 'Login successful', user };
  },

  async logout(): Promise<void> {
    await storage.setCurrentUser(null);
  },

  async updateUser(userId: string, updates: Partial<User>): Promise<boolean> {
    const users = await storage.getUsers();
    const userIndex = users.findIndex(u => u.id === userId);
    
    if (userIndex === -1) return false;
    
    users[userIndex] = { ...users[userIndex], ...updates };
    await storage.saveUsers(users);
    
    const currentUser = await storage.getCurrentUser();
    if (currentUser && currentUser.id === userId) {
      await storage.setCurrentUser(users[userIndex]);
    }
    
    return true;
  },
};