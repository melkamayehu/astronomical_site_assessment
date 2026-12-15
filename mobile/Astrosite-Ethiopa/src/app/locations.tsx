import { useState } from 'react';
import { router } from 'expo-router';

import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
const locations = [
  {
    id: '1',
    name: 'Entoto',
    region: 'Addis Ababa',
    description: 'Mountain observing location',
  },
  {
    id: '2',
    name: 'Lalibela',
    region: 'Amhara',
    description: 'Highland observing location',
  },
  {
    id: '3',
    name: 'Addis Ababa',
    region: 'Addis Ababa',
    description: 'Urban observing location',
  },
];
export default function LocationsScreen() {
  const [search, setSearch] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('');

  const filteredLocations = locations.filter((location) =>
    location.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Observing Locations</Text>

      <Text style={styles.subtitle}>
        Choose an astronomical observing site in Ethiopia.
      </Text>

      <TextInput
        style={styles.search}
        placeholder="Search locations..."
        placeholderTextColor="#8994AA"
        value={search}
        onChangeText={setSearch}
      />

      <FlatList
        data={filteredLocations}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[
              styles.locationCard,
              selectedLocation === item.name && styles.selectedCard,
            ]}
            onPress={() => setSelectedLocation(item.name)}
          >
            <Text style={styles.locationName}>{item.name}</Text>
            <Text style={styles.region}>{item.region}</Text>
            <Text style={styles.description}>
              {item.description}
            </Text>

            {selectedLocation === item.name && (
              <Text style={styles.selectedText}>✓ Selected</Text>
            )}
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>No locations found.</Text>
        }
      />

      <TouchableOpacity
        style={styles.button}
        onPress={() => {
          if (!selectedLocation) {
            Alert.alert('Select a location', 'Please choose an observing site first.');
          } else {
            router.push({
  pathname: '/explore',
  params: { location: selectedLocation },
});
          }
        }}
      >
        <Text style={styles.buttonText}>Continue</Text>
      </TouchableOpacity>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#080E20',
    padding: 20,
    paddingTop: 65,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 27,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  subtitle: {
    color: '#AAB6CE',
    fontSize: 14,
    lineHeight: 22,
    marginBottom: 25,
  },
  search: {
    backgroundColor: '#131F3D',
    color: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
    fontSize: 15,
  },
  locationCard: {
    backgroundColor: '#131F3D',
    padding: 20,
    borderRadius: 14,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#263452',
  },
  selectedCard: {
    borderColor: '#7187FF',
    backgroundColor: '#1B2B50',
  },
  locationName: {
    color: '#FFFFFF',
    fontSize: 19,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  region: {
    color: '#A5B4FC',
    fontSize: 13,
    marginBottom: 8,
  },
  description: {
    color: '#AAB6CE',
    fontSize: 13,
  },
  selectedText: {
    color: '#8FA2FF',
    marginTop: 12,
    fontWeight: 'bold',
  },
  empty: {
    color: '#FFFFFF',
    textAlign: 'center',
    marginTop: 30,
  },
  button: {
    backgroundColor: '#5269D9',
    padding: 17,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 15,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
