import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  SafeAreaView,
  Alert,
  ScrollView,
} from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';

import { hymns, categories, Hymn } from '../../data/hymns';
import { procedures, procedureCategories, Procedure } from '../../data/procedures';
import { RootStackParamList, useTheme } from '../../App';

type HymnListScreenNavigationProp = StackNavigationProp<RootStackParamList, 'HymnList'>;

interface Props {
  navigation: HymnListScreenNavigationProp;
}

const HymnListScreen: React.FC<Props> = ({ navigation }) => {
  const { colors } = useTheme();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [favorites, setFavorites] = useState<number[]>([]);
  const [activeTab, setActiveTab] = useState<'hymns' | 'procedure'>('hymns');

  const filteredHymns = useMemo(() => {
    return hymns.filter(hymn => {
      const matchesSearch = hymn.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           hymn.number.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesCategory = selectedCategory === 'All' || hymn.category === selectedCategory;
      
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  const toggleFavorite = (hymnId: number) => {
    setFavorites(prev => 
      prev.includes(hymnId) 
        ? prev.filter(id => id !== hymnId)
        : [...prev, hymnId]
    );
  };

  const renderHymnItem = ({ item }: { item: Hymn }) => (
    <TouchableOpacity
      style={styles.hymnItem}
      onPress={() => navigation.navigate('HymnDetail', { hymn: item })}
      activeOpacity={0.7}
    >
      <View style={styles.hymnContent}>
        <View style={styles.hymnHeader}>
          <Text style={styles.hymnNumber}>{item.number}</Text>
          <Text style={styles.hymnTitle}>{item.title}</Text>
        </View>
        
        {/* Heart/Favorite Button - Commented out for now */}
        {/* 
        <TouchableOpacity
          onPress={() => toggleFavorite(item.id)}
          style={styles.favoriteButton}
        >
          <Ionicons
            name={favorites.includes(item.id) ? 'heart' : 'heart-outline'}
            size={24}
            color={favorites.includes(item.id) ? '#e74c3c' : '#bdc3c7'}
          />
        </TouchableOpacity>
        */}
        
        {/* Author and Category - Commented out for now */}
        {/* 
        <View style={styles.hymnMeta}>
          <Text style={styles.hymnAuthor}>by {item.author}</Text>
          <View style={styles.categoryBadge}>
            <Text style={styles.categoryText}>{item.category}</Text>
          </View>
        </View>
        
        <View style={styles.themeContainer}>
          {item.theme.slice(0, 3).map((theme, index) => (
            <View key={index} style={styles.themeTag}>
              <Text style={styles.themeText}>{theme}</Text>
            </View>
          ))}
        </View>
        */}
      </View>
    </TouchableOpacity>
  );

  const renderCategoryFilter = () => (
    <View style={styles.categoryFilter}>
      <Text style={styles.filterTitle}>Categories:</Text>
      <FlatList
        horizontal
        showsHorizontalScrollIndicator={false}
        data={categories}
        keyExtractor={(item) => item}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[
              styles.categoryButton,
              selectedCategory === item && styles.categoryButtonActive
            ]}
            onPress={() => setSelectedCategory(item)}
          >
            <Text style={[
              styles.categoryButtonText,
              selectedCategory === item && styles.categoryButtonTextActive
            ]}>
              {item}
            </Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );

  const renderTabs = () => (
    <View style={styles.tabContainer}>
      <TouchableOpacity
        style={[styles.tab, activeTab === 'hymns' && styles.activeTab]}
        onPress={() => setActiveTab('hymns')}
      >
        <Text style={[styles.tabText, activeTab === 'hymns' && styles.activeTabText]}>
          Hymns
        </Text>
      </TouchableOpacity>
      
      <TouchableOpacity
        style={[styles.tab, activeTab === 'procedure' && styles.activeTab]}
        onPress={() => setActiveTab('procedure')}
      >
        <Text style={[styles.tabText, activeTab === 'procedure' && styles.activeTabText]}>
          Procedure
        </Text>
      </TouchableOpacity>
    </View>
  );

  const renderProcedureItem = ({ item }: { item: Procedure }) => (
    <View style={styles.procedureItemContainer}>
      <View style={styles.procedureItemHeader}>
        <Text style={styles.procedureItemNumber}>{item.order}</Text>
        <View style={styles.procedureItemContent}>
          <Text style={styles.procedureItemTitle}>{item.title}</Text>
          <Text style={styles.procedureItemDescription}>{item.description}</Text>
          {item.duration && (
            <Text style={styles.procedureItemDuration}>Duration: {item.duration}</Text>
          )}
        </View>
      </View>
      
      <View style={styles.procedureDetailsContainer}>
        <Text style={styles.procedureDetailsTitle}>Details:</Text>
        {item.details.map((detail, index) => (
          <Text key={index} style={styles.procedureDetailItem}>• {detail}</Text>
        ))}
      </View>
      
      {item.notes && (
        <View style={styles.procedureNotesContainer}>
          <Text style={styles.procedureNotesTitle}>Notes:</Text>
          <Text style={styles.procedureNotesText}>{item.notes}</Text>
        </View>
      )}
      
      <View style={styles.procedureCategoryContainer}>
        <View style={styles.procedureCategoryBadge}>
          <Text style={styles.procedureCategoryText}>{item.category}</Text>
        </View>
      </View>
    </View>
  );

  const renderProcedureContent = () => (
    <FlatList
      data={procedures}
      renderItem={renderProcedureItem}
      keyExtractor={(item) => item.id.toString()}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.procedureListContainer}
      ListHeaderComponent={() => (
        <View style={styles.procedureHeader}>
          <Text style={styles.procedureTitle}>Lutheran Worship Service Procedures</Text>
          <Text style={styles.procedureSubtitle}>
            Complete guide to the order of service and liturgical procedures
          </Text>
        </View>
      )}
    />
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      {renderTabs()}

      {activeTab === 'hymns' ? (
        <>
          <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color="#7f8c8d" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search hymn titles or numbers..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholderTextColor="#7f8c8d"
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity
            onPress={() => setSearchQuery('')}
            style={styles.clearButton}
          >
            <Ionicons name="close-circle" size={20} color="#7f8c8d" />
          </TouchableOpacity>
        )}
      </View>

      {/* Category Filter - Commented out for now */}
      {/* {renderCategoryFilter()} */}

      <View style={styles.resultsHeader}>
        <Text style={styles.resultsText}>
          {filteredHymns.length} hymn{filteredHymns.length !== 1 ? 's' : ''}
        </Text>
        {/* Favorites Button - Commented out for now */}
        {/* 
        {favorites.length > 0 && (
          <TouchableOpacity
            onPress={() => Alert.alert('Favorites', `You have ${favorites.length} favorite hymn${favorites.length !== 1 ? 's' : ''}`)}
            style={styles.favoritesButton}
          >
            <Ionicons name="heart" size={16} color="#e74c3c" />
            <Text style={styles.favoritesText}>{favorites.length}</Text>
          </TouchableOpacity>
        )}
        */}
      </View>

      <FlatList
        data={filteredHymns}
        renderItem={renderHymnItem}
        keyExtractor={(item) => item.id.toString()}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContainer}
      />
        </>
      ) : (
        renderProcedureContent()
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    backgroundColor: '#2c3e50',
    paddingVertical: 20,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  appTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  appSubtitle: {
    fontSize: 16,
    color: '#bdc3c7',
    fontStyle: 'italic',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    marginHorizontal: 20,
    marginVertical: 15,
    paddingHorizontal: 15,
    borderRadius: 25,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 16,
    color: '#2c3e50',
  },
  clearButton: {
    padding: 5,
  },
  categoryFilter: {
    marginHorizontal: 20,
    marginBottom: 15,
  },
  filterTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 10,
  },
  categoryButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#ecf0f1',
    marginRight: 10,
  },
  categoryButtonActive: {
    backgroundColor: '#3498db',
  },
  categoryButtonText: {
    fontSize: 14,
    color: '#7f8c8d',
    fontWeight: '500',
  },
  categoryButtonTextActive: {
    color: '#fff',
  },
  resultsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 10,
  },
  resultsText: {
    fontSize: 14,
    color: '#7f8c8d',
    fontWeight: '500',
  },
  favoritesButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 1,
  },
  favoritesText: {
    marginLeft: 4,
    fontSize: 12,
    color: '#e74c3c',
    fontWeight: '600',
  },
  listContainer: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  hymnItem: {
    backgroundColor: '#fff',
    borderRadius: 12,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  hymnContent: {
    padding: 16,
  },
  hymnHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  hymnNumber: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    backgroundColor: '#ecf0f1',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 15,
    marginRight: 12,
  },
  favoriteButton: {
    padding: 4,
  },
  hymnTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2c3e50',
    flex: 1,
    lineHeight: 24,
  },
  hymnMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  hymnAuthor: {
    fontSize: 14,
    color: '#7f8c8d',
    fontStyle: 'italic',
  },
  categoryBadge: {
    backgroundColor: '#f2c204',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  categoryText: {
    fontSize: 12,
    color: '#fff',
    fontWeight: '500',
  },
  themeContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  themeTag: {
    backgroundColor: '#fef9e7',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
    marginRight: 6,
    marginBottom: 4,
  },
  themeText: {
    fontSize: 11,
    color: '#f2c204',
    fontWeight: '500',
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    marginHorizontal: 20,
    marginTop: 15,
    borderRadius: 8,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 20,
    alignItems: 'center',
    borderRadius: 8,
  },
  activeTab: {
    backgroundColor: '#f2c204',
  },
  tabText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#7f8c8d',
  },
  activeTabText: {
    color: '#fff',
  },
  procedureTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 15,
    textAlign: 'center',
  },
  procedureText: {
    fontSize: 16,
    color: '#7f8c8d',
    lineHeight: 24,
    marginBottom: 20,
    textAlign: 'center',
  },
  procedureSubtitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 15,
  },
  procedureItem: {
    fontSize: 16,
    color: '#2c3e50',
    marginBottom: 8,
    paddingLeft: 10,
  },
  procedureListContainer: {
    paddingBottom: 20,
  },
  procedureHeader: {
    padding: 20,
    backgroundColor: '#fff',
    margin: 15,
    borderRadius: 12,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  procedureItemContainer: {
    backgroundColor: '#fff',
    marginBottom: 15,
    padding: 15,
    borderRadius: 12,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  procedureItemHeader: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  procedureItemNumber: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#f2c204',
    backgroundColor: '#fef9e7',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginRight: 12,
    minWidth: 40,
    textAlign: 'center',
  },
  procedureItemContent: {
    flex: 1,
  },
  procedureItemTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 4,
  },
  procedureItemDescription: {
    fontSize: 14,
    color: '#7f8c8d',
    lineHeight: 20,
    marginBottom: 4,
  },
  procedureItemDuration: {
    fontSize: 12,
    color: '#f2c204',
    fontWeight: '600',
  },
  procedureDetailsContainer: {
    marginBottom: 10,
  },
  procedureDetailsTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 6,
  },
  procedureDetailItem: {
    fontSize: 13,
    color: '#2c3e50',
    marginBottom: 3,
    paddingLeft: 8,
    lineHeight: 18,
  },
  procedureNotesContainer: {
    backgroundColor: '#f8f9fa',
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
  },
  procedureNotesTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#f2c204',
    marginBottom: 4,
  },
  procedureNotesText: {
    fontSize: 12,
    color: '#7f8c8d',
    fontStyle: 'italic',
    lineHeight: 16,
  },
  procedureCategoryContainer: {
    alignItems: 'flex-end',
  },
  procedureCategoryBadge: {
    backgroundColor: '#f2c204',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  procedureCategoryText: {
    fontSize: 11,
    color: '#fff',
    fontWeight: '500',
  },
});

export default HymnListScreen;
