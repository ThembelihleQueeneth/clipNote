import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
  Alert,
  RefreshControl,
  Modal,
} from 'react-native';
import { router } from 'expo-router';
import { FontAwesome } from '@expo/vector-icons';
import { storage } from '../utils/storage';
import { Note, Category } from '../../types';
import NoteCard from '../../components/NoteCard';

const CATEGORIES: Category[] = [
  { id: '1', name: 'work', icon: 'briefcase', color: '#FF6B6B' },
  { id: '2', name: 'study', icon: 'book', color: '#4ECDC4' },
  { id: '3', name: 'personal', icon: 'user', color: '#95E1D3' },
];

type SortOption = 'newest' | 'oldest';

export default function NotesScreen() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [filteredNotes, setFilteredNotes] = useState<Note[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [sortBy, setSortBy] = useState<SortOption>('newest');
  const [refreshing, setRefreshing] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [showSortModal, setShowSortModal] = useState(false);

  const loadNotes = useCallback(async () => {
    const currentUser = await storage.getCurrentUser();
    if (!currentUser) {
      router.replace('/login');
      return;
    }
    setUser(currentUser);
    
    const userNotes = await storage.getUserNotes(currentUser.id);
    setNotes(userNotes);
    filterAndSortNotes(userNotes, searchQuery, selectedCategory, sortBy);
  }, [searchQuery, selectedCategory, sortBy]);

  useEffect(() => {
    loadNotes();
  }, [loadNotes]);

  const filterAndSortNotes = (
    notesList: Note[],
    query: string,
    category: string,
    sortOption: SortOption
  ) => {
    let filtered = notesList;

    // Filter by category
    if (category !== 'all') {
      filtered = filtered.filter(note => note.category === category);
    }

    // Filter by search query
    if (query) {
      const searchTerms = query.toLowerCase().split(' ');
      filtered = filtered.filter(note => {
        const noteText = `${note.title} ${note.content}`.toLowerCase();
        return searchTerms.some(term => noteText.includes(term));
      });
    }

    // Sort notes
    filtered.sort((a, b) => {
      const dateA = new Date(a.createdAt).getTime();
      const dateB = new Date(b.createdAt).getTime();
      return sortOption === 'newest' ? dateB - dateA : dateA - dateB;
    });

    setFilteredNotes(filtered);
  };

  const handleSearch = (text: string) => {
    setSearchQuery(text);
    filterAndSortNotes(notes, text, selectedCategory, sortBy);
  };

  const handleCategorySelect = (category: string) => {
    setSelectedCategory(category);
    filterAndSortNotes(notes, searchQuery, category, sortBy);
  };

  const handleSortSelect = (option: SortOption) => {
    setSortBy(option);
    setShowSortModal(false);
    filterAndSortNotes(notes, searchQuery, selectedCategory, option);
  };

  const handleDeleteNote = (noteId: string) => {
    Alert.alert(
      'Delete Note',
      'Are you sure you want to delete this note?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            await storage.deleteNote(noteId);
            loadNotes();
          },
        },
      ]
    );
  };

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    loadNotes().then(() => setRefreshing(false));
  }, [loadNotes]);

  const renderCategoryButton = (category: Category | { id: 'all', name: 'All', icon: 'th-list', color: '#2196F3' }) => (
    <TouchableOpacity
      key={category.id}
      style={[
        styles.categoryButton,
        selectedCategory === category.name && { backgroundColor: category.color },
      ]}
      onPress={() => handleCategorySelect(category.name)}
    >
      <FontAwesome
        name={category.icon as any}
        size={20}
        color={selectedCategory === category.name ? 'white' : category.color}
      />
      <Text
        style={[
          styles.categoryText,
          selectedCategory === category.name && { color: 'white' },
        ]}
      >
        {category.name.charAt(0).toUpperCase() + category.name.slice(1)}
      </Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>My Notes</Text>
        <TouchableOpacity
          style={styles.sortButton}
          onPress={() => setShowSortModal(true)}
        >
          <FontAwesome name="sort" size={24} color="#666" />
        </TouchableOpacity>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <FontAwesome name="search" size={20} color="#999" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search notes..."
          value={searchQuery}
          onChangeText={handleSearch}
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity onPress={() => handleSearch('')}>
            <FontAwesome name="times-circle" size={20} color="#999" />
          </TouchableOpacity>
        )}
      </View>

      {/* Categories */}
      <View style={styles.categoriesContainer}>
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={[{ id: 'all', name: 'All', icon: 'th-list', color: '#2196F3' }, ...CATEGORIES]}
          renderItem={({ item }) => renderCategoryButton(item)}
          keyExtractor={item => item.id}
        />
      </View>

      {/* Notes List */}
      <FlatList
        data={filteredNotes}
        renderItem={({ item }) => (
          <NoteCard
            note={item}
            onPress={() => router.push(`/(notes)/edit?id=${item.id}`)}
            onDelete={() => handleDeleteNote(item.id)}
          />
        )}
        keyExtractor={item => item.id}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <FontAwesome name="sticky-note-o" size={60} color="#ddd" />
            <Text style={styles.emptyText}>No notes found</Text>
            <Text style={styles.emptySubtext}>
              {selectedCategory !== 'all' ? `Try changing category or add a new ${selectedCategory} note` : 'Add your first note'}
            </Text>
          </View>
        }
      />

      {/* Add Button */}
      <TouchableOpacity
        style={styles.addButton}
        onPress={() => router.push('/(notes)/add')}
      >
        <FontAwesome name="plus" size={24} color="white" />
      </TouchableOpacity>

      {/* Sort Modal */}
      <Modal
        visible={showSortModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowSortModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Sort By</Text>
            {(['newest', 'oldest'] as SortOption[]).map(option => (
              <TouchableOpacity
                key={option}
                style={styles.sortOption}
                onPress={() => handleSortSelect(option)}
              >
                <Text style={styles.sortOptionText}>
                  {option === 'newest' ? 'Newest First' : 'Oldest First'}
                </Text>
                {sortBy === option && (
                  <FontAwesome name="check" size={20} color="#2196F3" />
                )}
              </TouchableOpacity>
            ))}
            <TouchableOpacity
              style={styles.modalClose}
              onPress={() => setShowSortModal(false)}
            >
              <Text style={styles.modalCloseText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    paddingTop: 60,
    backgroundColor: 'white',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
  },
  sortButton: {
    padding: 8,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    marginHorizontal: 20,
    marginVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 16,
  },
  categoriesContainer: {
    paddingVertical: 10,
    paddingLeft: 20,
  },
  categoryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    marginRight: 10,
    backgroundColor: 'white',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  categoryText: {
    marginLeft: 8,
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#999',
    marginTop: 20,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#ccc',
    textAlign: 'center',
    marginTop: 10,
  },
  addButton: {
    position: 'absolute',
    bottom: 30,
    right: 30,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#2196F3',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalContent: {
    backgroundColor: 'white',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  sortOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  sortOptionText: {
    fontSize: 16,
    color: '#333',
  },
  modalClose: {
    paddingVertical: 15,
    alignItems: 'center',
    marginTop: 10,
  },
  modalCloseText: {
    fontSize: 16,
    color: '#2196F3',
    fontWeight: '600',
  },
});