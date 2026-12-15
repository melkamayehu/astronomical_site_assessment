

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';

import { useLocalSearchParams } from 'expo-router';

export default function ExploreScreen() {

  // Receive the selected location
  const { location } = useLocalSearchParams<{
    location?: string;
  }>();

  // Environmental parameters
  const parameters = [
    {
      id: '1',
      name: 'Cloud Cover',
      icon: '☁️',
      unit: '%',
    },
    {
      id: '2',
      name: 'Humidity',
      icon: '💧',
      unit: '%',
    },
    {
      id: '3',
      name: 'Temperature',
      icon: '🌡️',
      unit: '°C',
    },
    {
      id: '4',
      name: 'Wind Speed',
      icon: '💨',
      unit: 'm/s',
    },
  ];

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >

      {/* Header */}
      <Text style={styles.title}>
        Site Assessment
      </Text>

      <Text style={styles.subtitle}>
        Environmental and sky quality analysis
      </Text>

      {/* Selected Location */}
      <View style={styles.locationCard}>
        <Text style={styles.label}>
          SELECTED OBSERVING LOCATION
        </Text>

        <Text style={styles.location}>
          {location || 'No location selected'}
        </Text>

        <Text style={styles.locationDescription}>
          Astronomical observing site
        </Text>
      </View>

      {/* Suitability Score */}
      <View style={styles.scoreCard}>
        <Text style={styles.scoreTitle}>
          Observing Suitability
        </Text>

        <Text style={styles.score}>
          --%
        </Text>

        <Text style={styles.scoreDescription}>
          Awaiting environmental data
        </Text>
      </View>

      {/* Environmental Parameters */}
      <Text style={styles.sectionTitle}>
        Environmental Conditions
      </Text>

      <View style={styles.grid}>
        {parameters.map((item) => (
          <View
            key={item.id}
            style={styles.parameterCard}
          >
            <Text style={styles.icon}>
              {item.icon}
            </Text>

            <Text style={styles.parameterName}>
              {item.name}
            </Text>

            <Text style={styles.parameterValue}>
              -- {item.unit}
            </Text>
          </View>
        ))}
      </View>

      {/* Light Pollution */}
      <Text style={styles.sectionTitle}>
        Sky Quality
      </Text>

      <View style={styles.lightCard}>
        <Text style={styles.icon}>
          🌃
        </Text>

        <Text style={styles.parameterName}>
          Light Pollution
        </Text>

        <Text style={styles.parameterValue}>
          Awaiting data
        </Text>

        <Text style={styles.description}>
          Artificial light levels will be evaluated
          to understand their effect on astronomical
          observations.
        </Text>
      </View>

      {/* Information */}
      <Text style={styles.footer}>
        Environmental measurements and suitability
        calculations will appear when data integration
        is completed.
      </Text>

    </ScrollView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#080E20',
  },

  content: {
    padding: 20,
    paddingTop: 65,
    paddingBottom: 40,
  },

  title: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 8,
  },

  subtitle: {
    color: '#AAB6CE',
    fontSize: 14,
    marginBottom: 25,
  },

  locationCard: {
    backgroundColor: '#131F3D',
    padding: 20,
    borderRadius: 15,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#263452',
  },

  label: {
    color: '#899AC0',
    fontSize: 11,
    fontWeight: 'bold',
    marginBottom: 12,
  },

  location: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 6,
  },

  locationDescription: {
    color: '#AAB6CE',
    fontSize: 13,
  },

  scoreCard: {
    backgroundColor: '#192A50',
    padding: 25,
    borderRadius: 16,
    alignItems: 'center',
    marginBottom: 30,
    borderWidth: 1,
    borderColor: '#5269D9',
  },

  scoreTitle: {
    color: '#C5D1F0',
    fontSize: 16,
    fontWeight: '600',
  },

  score: {
    color: '#FFFFFF',
    fontSize: 48,
    fontWeight: 'bold',
    marginVertical: 10,
  },

  scoreDescription: {
    color: '#AAB6CE',
    fontSize: 13,
  },

  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 19,
    fontWeight: 'bold',
    marginBottom: 15,
  },

  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 25,
  },

  parameterCard: {
    width: '48%',
    backgroundColor: '#131F3D',
    padding: 18,
    borderRadius: 14,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#263452',
  },

  icon: {
    fontSize: 27,
    marginBottom: 12,
  },

  parameterName: {
    color: '#AAB6CE',
    fontSize: 13,
    marginBottom: 10,
  },

  parameterValue: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
  },

  lightCard: {
    backgroundColor: '#131F3D',
    padding: 20,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#263452',
    marginBottom: 25,
  },

  description: {
    color: '#AAB6CE',
    fontSize: 13,
    lineHeight: 21,
    marginTop: 12,
  },

  footer: {
    color: '#8994AA',
    fontSize: 12,
    lineHeight: 20,
    textAlign: 'center',
    marginTop: 10,
  },

});
