import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { FontAwesome } from '@expo/vector-icons';
import { storage } from '../utils/storage';
import { Note } from '../../types';

const CATEGORIES = [
  { id: 'work', name: 'Work', icon: 'briefcase', color: '#FF6B6B' },
  { id: 'study', name: 'Study', icon: 'book', color: '#4ECDC4' },
  { id: 'personal', name: 'Personal', icon: 'user', color: '#95E1D3' },
];

export default function EditNoteScreen() {
  const params = useLocalSearchParams();
  const noteId = params.id as string;

  const [note, setNote] = useState<Note | null>(null);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('work');
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    loadNote();
  }, [noteId]);

  const loadNote = async () => {
    setIsLoading(true);
    try {
      const user = await storage.getCurrentUser();
      if (!user) {
        router.replace('/login');
        return;
      }

      const notes = await storage.getUserNotes(user.id);
      const foundNote = notes.find(n => n.id === noteId);
      
      if (!foundNote) {
        Alert.alert('Error', 'Note not found');
        router.back();
        return;
      }

      setNote(foundNote);
      setTitle(foundNote.title);
      setContent(foundNote.content);
      setSelectedCategory(foundNote.category);
    } catch (error) {
      Alert.alert('Error', 'Failed to load note');
      router.back();
    } finally {
      setIsLoading(false);
    }
  };

  const handleSave = async () => {
    if (!content.trim()) {
      Alert.alert('Error', 'Note content cannot be empty');
      return;
    }

    if (!note) return;

    setIsSubmitting(true);

    try {
      const now = new Date().toISOString();
      const updatedNote: Note = {
        ...note,
        title: title.trim(),
        content: content.trim(),
        category: selectedCategory as any,
        updatedAt: now,
        isEdited: true,
      };

      await storage.updateNote(updatedNote);
      Alert.alert('Success', 'Note updated successfully');
      router.back();
    } catch (error) {
      Alert.alert('Error', 'Failed to update note');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = () => {
    Alert.alert(
      'Delete Note',
      'Are you sure you want to delete this note? This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await storage.deleteNote(noteId);
              Alert.alert('Success', 'Note deleted successfully');
              router.back();
            } catch (error) {
              Alert.alert('Error', 'Failed to delete note');
            }
          },
        },
      ]
    );
  };

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#2196F3" />
        <Text style={styles.loadingText}>Loading note...</Text>
      </View>
    );
  }

  if (!note) {
    return null;
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <FontAwesome name="arrow-left" size={24} color="#333" />
          </TouchableOpacity>
          
          <View style={styles.headerActions}>
            <TouchableOpacity
              style={styles.deleteButton}
              onPress={handleDelete}
            >
              <FontAwesome name="trash" size={22} color="#FF4444" />
            </TouchableOpacity>
            
            <TouchableOpacity
              style={[styles.saveButton, isSubmitting && styles.saveButtonDisabled]}
              onPress={handleSave}
              disabled={isSubmitting}
            >
              <Text style={styles.saveButtonText}>
                {isSubmitting ? 'Saving...' : 'Save'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Note Info */}
        <View style={styles.noteInfo}>
          <Text style={styles.createdDate}>
            Created: {new Date(note.createdAt).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
              hour: '2-digit',
              minute: '2-digit',
            })}
          </Text>
          
          {note.isEdited && (
            <Text style={styles.editedDate}>
              Last edited: {new Date(note.updatedAt).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
              })}
            </Text>
          )}
        </View>

        {/* Title Input */}
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.titleInput}
            placeholder="Note Title (Optional)"
            value={title}
            onChangeText={setTitle}
            maxLength={100}
          />
          <Text style={styles.charCount}>
            {title.length}/100 characters
          </Text>
        </View>

        {/* Category Selection */}
        <View style={styles.categoryContainer}>
          <Text style={styles.sectionTitle}>Category</Text>
          <View style={styles.categoryButtons}>
            {CATEGORIES.map(category => (
              <TouchableOpacity
                key={category.id}
                style={[
                  styles.categoryButton,
                  selectedCategory === category.id && { backgroundColor: category.color },
                ]}
                onPress={() => setSelectedCategory(category.id)}
              >
                <FontAwesome
                  name={category.icon as any}
                  size={20}
                  color={selectedCategory === category.id ? 'white' : category.color}
                />
                <Text
                  style={[
                    styles.categoryButtonText,
                    selectedCategory === category.id && { color: 'white' },
                  ]}
                >
                  {category.name}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Content Input */}
        <View style={styles.contentContainer}>
          <View style={styles.contentHeader}>
            <Text style={styles.sectionTitle}>Content</Text>
            <Text style={styles.charCount}>
              {content.length}/5000 characters
            </Text>
          </View>
          <TextInput
            style={styles.contentInput}
            placeholder="Start typing your note here..."
            value={content}
            onChangeText={setContent}
            multiline
            textAlignVertical="top"
            maxLength={5000}
            autoFocus={content === ''}
          />
        </View>

        {/* Quick Actions */}
        <View style={styles.quickActions}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.actionButtons}>
            <TouchableOpacity
              style={styles.actionButton}
              onPress={() => {
                Alert.prompt(
                  'Insert Date',
                  'Enter date format:',
                  [
                    { text: 'Cancel', style: 'cancel' },
                    {
                      text: 'Insert',
                      onPress: (format) => {
                        if (format) {
                          const date = new Date();
                          let formattedDate = '';
                          
                          switch(format) {
                            case 'date':
                              formattedDate = date.toLocaleDateString();
                              break;
                            case 'time':
                              formattedDate = date.toLocaleTimeString();
                              break;
                            case 'full':
                              formattedDate = date.toLocaleString();
                              break;
                            default:
                              formattedDate = date.toLocaleString();
                          }
                          
                          setContent(prev => prev + `\n[${formattedDate}] `);
                        }
                      },
                    },
                  ],
                  'plain-text',
                  'full'
                );
              }}
            >
              <FontAwesome name="calendar" size={18} color="#666" />
              <Text style={styles.actionButtonText}>Insert Date</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.actionButton}
              onPress={() => setContent(prev => prev + '\n• ')}
            >
              <FontAwesome name="list-ul" size={18} color="#666" />
              <Text style={styles.actionButtonText}>Add Bullet</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.actionButton}
              onPress={() => {
                const selectionStart = content.length;
                const wrappedText = `**${content.substring(0, selectionStart)}**${content.substring(selectionStart)}`;
                setContent(wrappedText);
              }}
            >
              <FontAwesome name="bold" size={18} color="#666" />
              <Text style={styles.actionButtonText}>Bold</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollContent: {
    flexGrow: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  loadingText: {
    marginTop: 20,
    fontSize: 16,
    color: '#666',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 15,
    backgroundColor: 'white',
  },
  backButton: {
    padding: 10,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  deleteButton: {
    padding: 10,
    marginRight: 15,
  },
  saveButton: {
    backgroundColor: '#2196F3',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  saveButtonDisabled: {
    backgroundColor: '#ccc',
  },
  saveButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  noteInfo: {
    backgroundColor: 'white',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  createdDate: {
    fontSize: 12,
    color: '#666',
  },
  editedDate: {
    fontSize: 12,
    color: '#999',
    marginTop: 2,
    fontStyle: 'italic',
  },
  inputContainer: {
    backgroundColor: 'white',
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  titleInput: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333',
    padding: 0,
  },
  charCount: {
    fontSize: 12,
    color: '#999',
    textAlign: 'right',
    marginTop: 5,
  },
  categoryContainer: {
    backgroundColor: 'white',
    marginTop: 1,
    padding: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#666',
    marginBottom: 15,
  },
  categoryButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  categoryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 10,
    backgroundColor: '#f0f0f0',
    flex: 1,
    marginHorizontal: 5,
    justifyContent: 'center',
  },
  categoryButtonText: {
    marginLeft: 8,
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
  },
  contentContainer: {
    flex: 1,
    backgroundColor: 'white',
    marginTop: 1,
    padding: 20,
  },
  contentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  contentInput: {
    flex: 1,
    fontSize: 16,
    lineHeight: 24,
    color: '#333',
    minHeight: 250,
    padding: 0,
  },
  quickActions: {
    backgroundColor: 'white',
    marginTop: 1,
    padding: 20,
    marginBottom: 20,
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 8,
    backgroundColor: '#f5f5f5',
    flex: 1,
    marginHorizontal: 5,
    justifyContent: 'center',
  },
  actionButtonText: {
    marginLeft: 8,
    fontSize: 14,
    color: '#666',
  },
});