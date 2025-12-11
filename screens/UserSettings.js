import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  Switch,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function UserSettings() {
  const [username, setUsername] = useState('');
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState(true);

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    const name = await AsyncStorage.getItem('@username');
    const dm = await AsyncStorage.getItem('@darkMode');
    const nt = await AsyncStorage.getItem('@notifications');

    if (name) setUsername(name);
    if (dm) setDarkMode(dm === 'true');
    if (nt) setNotifications(nt === 'true');
  };

  const saveSettings = async () => {
    await AsyncStorage.setItem('@username', username);
    await AsyncStorage.setItem('@darkMode', darkMode.toString());
    await AsyncStorage.setItem('@notifications', notifications.toString());

    Alert.alert('Saved Successfully!');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>User Settings</Text>

      <Text>Username:</Text>
      <TextInput
        style={styles.input}
        value={username}
        placeholder="Enter username"
        onChangeText={setUsername}
      />

      <View style={styles.row}>
        <Text>Dark Mode</Text>
        <Switch value={darkMode} onValueChange={setDarkMode} />
      </View>

      <View style={styles.row}>
        <Text>Notifications</Text>
        <Switch value={notifications} onValueChange={setNotifications} />
      </View>

      <TouchableOpacity style={styles.button} onPress={saveSettings}>
        <Text style={styles.buttonText}>Save Settings</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 12,
    borderRadius: 8,
    marginBottom: 20,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 15,
  },
  button: {
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 8,
    marginTop: 30,
  },
  buttonText: { color: '#fff', fontSize: 18, fontWeight: 'bold', textAlign: 'center' },
});
