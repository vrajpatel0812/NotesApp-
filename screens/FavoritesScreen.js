import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Alert,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function FavoritesScreen() {
  const [favorites, setFavorites] = useState([]);
  const [newFav, setNewFav] = useState('');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const stored = await AsyncStorage.getItem('@favorites');
    if (stored) setFavorites(JSON.parse(stored));
  };

  const saveData = async (updated) => {
    await AsyncStorage.setItem('@favorites', JSON.stringify(updated));
  };

  const addFavorite = () => {
    if (!newFav.trim()) {
      Alert.alert('Please enter an item');
      return;
    }
    const updated = [...favorites, { id: Date.now().toString(), text: newFav }];
    setFavorites(updated);
    saveData(updated);
    setNewFav('');
  };

  const deleteFav = (id) => {
    const updated = favorites.filter(item => item.id !== id);
    setFavorites(updated);
    saveData(updated);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Favorites</Text>

      <View style={styles.row}>
        <TextInput
          style={styles.input}
          placeholder="Add favorite item"
          value={newFav}
          onChangeText={setNewFav}
        />
        <TouchableOpacity style={styles.addButton} onPress={addFavorite}>
          <Text style={styles.addText}>Add</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={favorites}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text>⭐ {item.text}</Text>
            <TouchableOpacity onPress={() => deleteFav(item.id)}>
              <Text style={styles.delete}>Delete</Text>
            </TouchableOpacity>
          </View>
        )}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 15 },
  row: { flexDirection: 'row', marginBottom: 15 },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 12,
    borderRadius: 8,
    marginRight: 10,
  },
  addButton: {
    backgroundColor: '#007AFF',
    padding: 12,
    borderRadius: 8,
  },
  addText: { color: '#fff', fontWeight: 'bold' },
  item: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#f1f1f1',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
  },
  delete: { color: 'red' },
});
