import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Alert,
  Share,
} from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RouteProp } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

import { Hymn } from '../../data/hymns';
import { RootStackParamList, useTheme } from '../../App';

type HymnDetailScreenNavigationProp = StackNavigationProp<RootStackParamList, 'HymnDetail'>;
type HymnDetailScreenRouteProp = RouteProp<RootStackParamList, 'HymnDetail'>;

interface Props {
  navigation: HymnDetailScreenNavigationProp;
  route: HymnDetailScreenRouteProp;
}

const HymnDetailScreen: React.FC<Props> = ({ navigation, route }) => {
  const { colors } = useTheme();
  const { hymn } = route.params;
  const [fontSize, setFontSize] = useState(16);
  const [isFavorite, setIsFavorite] = useState(false);

  const handleShare = async () => {
    try {
      const shareContent = `${hymn.title}\nHymn ${hymn.number}\nby ${hymn.author}\n\n${hymn.verses[0].text}`;
      await Share.share({
        message: shareContent,
        title: hymn.title,
      });
    } catch (error) {
      Alert.alert('Error', 'Unable to share this hymn');
    }
  };

  const adjustFontSize = (direction: 'increase' | 'decrease') => {
    const newSize = direction === 'increase' 
      ? Math.min(fontSize + 2, 24)
      : Math.max(fontSize - 2, 12);
    setFontSize(newSize);
  };

  const toggleFavorite = () => {
    setIsFavorite(!isFavorite);
    Alert.alert(
      isFavorite ? 'Removed from Favorites' : 'Added to Favorites',
      `${hymn.title} has been ${isFavorite ? 'removed from' : 'added to'} your favorites.`
    );
  };

  const renderVerse = (verse: any, index: number) => (
    <View key={index} style={styles.verseContainer}>
      <Text style={[styles.verseText, { fontSize }]}>
        <Text style={styles.verseNumberInline}>{verse.number}. </Text>
        {verse.text}
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header Section */}
       


        {/* Hymn Verses */}
        <View style={styles.versesSection}>
          <View style={styles.versesHeader}>
            <Text style={styles.hymnNumberDisplay}>{hymn.number}</Text>
          </View>
          {hymn.verses.map((verse, index) => renderVerse(verse, index))}
        </View>

        {/* Hymn Information - Moved to bottom */}
        <View style={styles.infoSection}>
          <Text style={styles.infoSectionTitle}>Hymn Information</Text>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Author:</Text>
            <Text style={styles.infoValue}>{hymn.author}</Text>
          </View>
          
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Composer:</Text>
            <Text style={styles.infoValue}>{hymn.composer}</Text>
          </View>
          
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Year:</Text>
            <Text style={styles.infoValue}>{hymn.year}</Text>
          </View>
          
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Meter:</Text>
            <Text style={styles.infoValue}>{hymn.meter}</Text>
          </View>
          
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Key:</Text>
            <Text style={styles.infoValue}>{hymn.key}</Text>
          </View>
          
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Scripture:</Text>
            <Text style={styles.infoValue}>{hymn.scripture}</Text>
          </View>
        </View>

        {/* Bottom Spacing */}
        <View style={styles.bottomSpacing} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  scrollView: {
    flex: 1,
  },
  header: {
    backgroundColor: '#f2c204',
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  titleContainer: {
    flex: 1,
    marginRight: 15,
    flexDirection: 'row',
    alignItems: 'center',
  },
  hymnNumber: {
    fontSize: 16,
    color: '#fff8e1',
    marginRight: 10,
  },
  hymnTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    flex: 1,
  },
  actionButtons: {
    flexDirection: 'row',
  },
  actionButton: {
    padding: 8,
    marginLeft: 8,
  },
  infoSection: {
    backgroundColor: '#fff',
    margin: 15,
    padding: 20,
    borderRadius: 12,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  infoSectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 15,
    textAlign: 'center',
  },
  infoRow: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  infoLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#7f8c8d',
    width: 80,
  },
  infoValue: {
    fontSize: 14,
    color: '#2c3e50',
    flex: 1,
  },
  tagsSection: {
    marginHorizontal: 15,
    marginBottom: 15,
  },
  categoryContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  tagLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2c3e50',
    marginRight: 10,
  },
  categoryBadge: {
    backgroundColor: '#3498db',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
  },
  categoryText: {
    fontSize: 14,
    color: '#fff',
    fontWeight: '500',
  },
  themesContainer: {
    marginBottom: 15,
  },
  themesList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 8,
  },
  themeTag: {
    backgroundColor: '#e8f4f8',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
    marginRight: 8,
    marginBottom: 8,
  },
  themeText: {
    fontSize: 12,
    color: '#2980b9',
    fontWeight: '500',
  },
  fontControls: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  fontButton: {
    padding: 8,
    borderRadius: 20,
    backgroundColor: '#ecf0f1',
    marginLeft: 8,
  },
  fontButtonDisabled: {
    backgroundColor: '#f8f9fa',
  },
  versesSection: {
    backgroundColor: '#fff',
    marginHorizontal: 15,
    padding: 20,
    borderRadius: 12,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  versesHeader: {
    alignItems: 'center',
    marginBottom: 20,
  },
  versesTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  hymnNumberDisplay: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#f2c204',
    textAlign: 'center',
    backgroundColor: '#fef9e7',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 25,
    alignSelf: 'center',
  },
  verseContainer: {
    marginBottom: 25,
  },
  verseNumberInline: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#f2c204',
  },
  verseText: {
    fontSize: 16,
    color: '#2c3e50',
    lineHeight: 24,
    textAlign: 'center',
  },
  bottomSpacing: {
    height: 20,
  },
});

export default HymnDetailScreen;
