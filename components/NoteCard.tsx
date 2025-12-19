import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import { Note } from '../types';

interface NoteCardProps {
  note: Note;
  onPress: () => void;
  onDelete: () => void;
}

const categoryColors: Record<string, string> = {
  work: '#FF6B6B',
  study: '#4ECDC4',
  personal: '#95E1D3',
};

export default function NoteCard({ note, onPress, onDelete }: NoteCardProps) {
  const categoryColor = categoryColors[note.category] || '#2196F3';

  const handleLongPress = () => {
    Alert.alert(
      'Note Options',
      'What would you like to do?',
      [
        { text: 'Edit', onPress: onPress },
        { text: 'Delete', onPress: onDelete, style: 'destructive' },
        { text: 'Cancel', style: 'cancel' },
      ]
    );
  };

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onPress}
      onLongPress={handleLongPress}
      delayLongPress={500}
    >
      <View style={[styles.categoryIndicator, { backgroundColor: categoryColor }]} />
      
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title} numberOfLines={1}>
            {note.title || 'Untitled Note'}
          </Text>
          <TouchableOpacity onPress={onDelete} style={styles.deleteButton}>
            <FontAwesome name="trash" size={16} color="#FF4444" />
          </TouchableOpacity>
        </View>
        
        <Text style={styles.preview} numberOfLines={3}>
          {note.content}
        </Text>
        
        <View style={styles.footer}>
          <View style={styles.categoryBadge}>
            <Text style={styles.categoryText}>
              {note.category.charAt(0).toUpperCase() + note.category.slice(1)}
            </Text>
          </View>
          
          <Text style={styles.date}>
            {note.isEdited ? 'Edited: ' : ''}
            {new Date(note.updatedAt).toLocaleDateString()}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: 'white',
    marginHorizontal: 20,
    marginVertical: 8,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    overflow: 'hidden',
  },
  categoryIndicator: {
    width: 5,
  },
  content: {
    flex: 1,
    padding: 15,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    flex: 1,
  },
  deleteButton: {
    padding: 5,
  },
  preview: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
    marginBottom: 12,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  categoryBadge: {
    backgroundColor: '#f0f0f0',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  categoryText: {
    fontSize: 12,
    color: '#666',
    fontWeight: '600',
  },
  date: {
    fontSize: 12,
    color: '#999',
  },
});