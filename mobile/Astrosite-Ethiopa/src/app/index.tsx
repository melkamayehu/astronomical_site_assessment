import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  ImageBackground,
  Image,
} from 'react-native';
import { router } from 'expo-router';

type Feature = {
  icon: string;
  title: string;
  description: string;
  image: string;
  route?: '/locations';
};

const features = [
  {
    icon: '📍',
    title: 'Observing Locations',
    description: 'Discover astronomical sites across Ethiopia.',
    route: '/locations',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800',
  },
  {
    icon: '📊',
    title: 'Site Assessment',
    description: 'Explore environmental conditions and sky quality.',
    image: 'https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?w=800',
  },
  {
    icon: '⚖️',
    title: 'Compare Sites',
    description: 'Compare observing conditions across locations.',
    image: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=800',
  },
  {
    icon: '⭐',
    title: 'Recommendations',
    description: 'Discover promising astronomical observing sites.',
    image: 'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=800',
  },
];
export default function HomeScreen() {
  return (
    <ScrollView
    style={styles.container}
    contentContainerStyle={styles.content}
    showsVerticalScrollIndicator={false}
  >
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.logo}>ASTROSITE</Text>
          <Text style={styles.country}>ETHIOPIA</Text>
        </View>

        <Text style={styles.headerIcon}>✧</Text>
      </View>

      {/* Hero Section */}
      <ImageBackground
        source={{
          uri: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=1200',
        }}
        style={styles.hero}
        imageStyle={styles.heroImage}
      >
        <View style={styles.overlay}>
          <Text style={styles.tag}>
            DISCOVER THE NIGHT SKY
          </Text>

          <Text style={styles.title}>
            Discover Ethiopia's Best Observing Sites
          </Text>

          <Text style={styles.description}>
            Explore astronomical locations and assess
            their suitability using environmental data.
          </Text>

          <TouchableOpacity
            style={styles.primaryButton}
            onPress={() => router.push('/locations')}
          >
            <Text style={styles.buttonText}>
              Explore Locations  →
            </Text>
          </TouchableOpacity>
        </View>
      </ImageBackground>

      {/* Features */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>
          Explore AstroSite
        </Text>
        <View style={styles.goldLine} />
      </View>

      <View style={styles.grid}>
        {features.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={styles.card}
            activeOpacity={0.8}
            onPress={() => {
              if (item.route === '/locations') {
                router.push('/locations');
              }
            }}
                      >
            <Text style={styles.cardIcon}>
              {item.icon}
            </Text>

            <Text style={styles.cardTitle}>
              {item.title}
            </Text>

            <Text style={styles.cardDescription}>
              {item.description}
            </Text>

            <Text style={styles.arrow}>→</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>
          ASTROSITE ETHIOPIA
        </Text>
        <Text style={styles.footerSubtext}>
          Exploring the science of the night sky.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#080E20',
    paddingHorizontal: 20,
  },
  content: {
  paddingTop: 20,
  paddingBottom: 35,
},

  header: {
  marginTop: 15,
  marginBottom: 30,
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
},

  logo: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: 'bold',
    letterSpacing: 3,
  },

  country: {
    color: '#E8B94F',
    fontSize: 12,
    letterSpacing: 5,
    marginTop: 5,
  },

  headerIcon: {
    color: '#E8B94F',
    fontSize: 35,
  },

  hero: {
  minHeight: 420,
  borderRadius: 22,
  overflow: 'hidden',
  marginBottom: 40,
  justifyContent: 'flex-end',
},

  heroImage: {
    borderRadius: 22,
  },
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
    padding: 28,
    backgroundColor: 'rgba(4, 10, 29, 0.60)',
  },

  tag: {
    color: '#E8B94F',
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 2,
    marginBottom: 15,
  },

  title: {
    color: '#FFFFFF',
    fontSize: 31,
    fontWeight: 'bold',
    lineHeight: 40,
    marginBottom: 15,
  },

  description: {
    color: '#D0D7E8',
    fontSize: 14,
    lineHeight: 23,
    marginBottom: 25,
  },

  primaryButton: {
    backgroundColor: '#E8B94F',
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 12,
    alignItems: 'center',
  },

  buttonText: {
    color: '#10182C',
    fontSize: 15,
    fontWeight: 'bold',
  },

  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    gap: 15,
  },

  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 21,
    fontWeight: 'bold',
  },

  goldLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#B78C38',
  },

  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },

  card: {
    backgroundColor: '#131F3D',
    width: '48%',
    minHeight: 185,
    padding: 17,
    borderRadius: 16,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#26395F',
  },

  cardIcon: {
    fontSize: 27,
    marginBottom: 15,
  },

  cardTitle: {
  color: '#FFFFFF',
  fontSize: 16,
  fontWeight: 'bold',
  marginBottom: 10,
},

cardDescription: {
  color: '#AAB8D2',
  fontSize: 13,
  lineHeight: 20,
},

  

  arrow: {
    color: '#E8B94F',
    fontSize: 22,
    textAlign: 'right',
    marginTop: 8,
  },

  footer: {
    alignItems: 'center',
    paddingVertical: 35,
  },

  footerText: {
    color: '#E8B94F',
    fontSize: 12,
    letterSpacing: 3,
    fontWeight: 'bold',
  },

  footerSubtext: {
    color: '#8492B0',
    fontSize: 12,
    marginTop: 8,
  },
});
