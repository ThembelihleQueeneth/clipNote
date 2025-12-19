import AsyncStorage from '@react-native-async-storage/async-storage';
import { User, Note } from '@/types';

const STORAGE_KEYS = {
  USERS: '@clipnotes_users',
  NOTES: '@clipnotes_notes',
  CURRENT_USER: '@clipnotes_current_user',
};

// User management
export const storage = {
  // Users
  async getUsers(): Promise<User[]> {
    const users = await AsyncStorage.getItem(STORAGE_KEYS.USERS);
    return users ? JSON.parse(users) : [];
  },

  async saveUsers(users: User[]): Promise<void> {
    await AsyncStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
  },

  async getCurrentUser(): Promise<User | null> {
    const user = await AsyncStorage.getItem(STORAGE_KEYS.CURRENT_USER);
    return user ? JSON.parse(user) : null;
  },

  async setCurrentUser(user: User | null): Promise<void> {
    if (user) {
      await AsyncStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
    } else {
      await AsyncStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
    }
  },

  // Notes
  async getNotes(): Promise<Note[]> {
    const notes = await AsyncStorage.getItem(STORAGE_KEYS.NOTES);
    return notes ? JSON.parse(notes) : [];
  },

  async saveNotes(notes: Note[]): Promise<void> {
    await AsyncStorage.setItem(STORAGE_KEYS.NOTES, JSON.stringify(notes));
  },

  async getUserNotes(userId: string): Promise<Note[]> {
    const allNotes = await this.getNotes();
    return allNotes.filter(note => note.userId === userId);
  },

  async addNote(note: Note): Promise<void> {
    const notes = await this.getNotes();
    notes.push(note);
    await this.saveNotes(notes);
  },

  async updateNote(updatedNote: Note): Promise<void> {
    const notes = await this.getNotes();
    const index = notes.findIndex(n => n.id === updatedNote.id);
    if (index !== -1) {
      notes[index] = updatedNote;
      await this.saveNotes(notes);
    }
  },

  async deleteNote(noteId: string): Promise<void> {
    const notes = await this.getNotes();
    const filteredNotes = notes.filter(n => n.id !== noteId);
    await this.saveNotes(filteredNotes);
  },
};