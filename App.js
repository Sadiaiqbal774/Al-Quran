import { StatusBar } from 'expo-status-bar';
import { React, useContext } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Image, Dimensions } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

const Stack = createNativeStackNavigator();
const { width } = Dimensions.get('window');

import SurahList from "./screens/SurahList";
import ReadQuran from "./screens/ReadQuran";
import Search from "./screens/Search";
import Bookmark from "./screens/Bookmark";
import Settings from "./screens/Settings";
import { MyContextProvider } from "./screens/context";

const HomeScreen = ({ navigation }) => {

  const features = [
    {
      name: 'Read Quran',
      screen: 'SurahList',
      icon: 'book',
      color: '#4a6da7',
      desc: 'Read all 114 Surahs',
    },
    {
      name: 'Search',
      screen: 'Search',
      icon: 'search',
      color: '#2ecc71',
      desc: 'Search Surahs & Ayahs',
    },
    {
      name: 'Bookmarks',
      screen: 'Bookmark',
      icon: 'bookmark',
      color: '#d4af37',
      desc: 'Your saved Surahs',
    },
    {
      name: 'Settings',
      screen: 'Settings',
      icon: 'settings',
      color: '#8e44ad',
      desc: 'Font size & preferences',
    },
  ];

  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      {/* Header Section */}
      <View style={styles.header}>
        <View style={styles.headerOverlay} />

        {/* Decorative circles */}
        <View style={[styles.decorCircle, { top: -30, right: -30, width: 120, height: 120 }]} />
        <View style={[styles.decorCircle, { top: 50, left: -40, width: 80, height: 80 }]} />
        <View style={[styles.decorCircle, { bottom: -20, right: 60, width: 60, height: 60 }]} />

        <Text style={styles.bismillah}>بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</Text>

        <View style={styles.logoContainer}>
          <Image
            source={require('./assets/quran_logo.png')}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>

        <Text style={styles.appTitle}>Al-Quran</Text>
        <Text style={styles.appSubtitle}>The Noble Quran</Text>

        <View style={styles.headerDivider} />
        <Text style={styles.headerVerse}>
          "Indeed, it is We who sent down the Quran and indeed, We will be its guardian."
        </Text>
        <Text style={styles.headerRef}>— Surah Al-Hijr [15:9]</Text>
      </View>

      {/* Features Section */}
      <ScrollView style={styles.featuresContainer} contentContainerStyle={{ paddingBottom: 40 }} showsVerticalScrollIndicator={false}>
        <Text style={styles.featuresTitle}>Explore</Text>

        <View style={styles.featuresGrid}>
          {features.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={styles.featureCard}
              onPress={() => navigation.navigate(item.screen)}
              activeOpacity={0.8}
            >
              <View style={[styles.iconCircle, { backgroundColor: item.color + '18' }]}>
                <Ionicons name={item.icon} size={28} color={item.color} />
              </View>
              <Text style={styles.featureName}>{item.name}</Text>
              <Text style={styles.featureDesc}>{item.desc}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

export default function App() {
  return (
    <MyContextProvider>
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="Home"
          screenOptions={{
            headerStyle: { backgroundColor: '#1a2a4a' },
            headerTintColor: '#fff',
            headerTitleStyle: { fontWeight: 'bold' },
          }}
        >
          <Stack.Screen name="Home" component={HomeScreen} options={{ headerShown: false }} />
          <Stack.Screen name="SurahList" component={SurahList} options={{ title: 'Surah List' }} />
          <Stack.Screen
            name="ReadQuran"
            component={ReadQuran}
            options={({ route }) => ({ title: route.params?.surahName || 'Read Quran' })}
          />
          <Stack.Screen name="Search" component={Search} options={{ title: 'Search' }} />
          <Stack.Screen name="Bookmark" component={Bookmark} options={{ title: 'Bookmarks' }} />
          <Stack.Screen name="Settings" component={Settings} options={{ title: 'Settings' }} />
        </Stack.Navigator>
      </NavigationContainer>
    </MyContextProvider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f1b33',
  },
  header: {
    flex: 0.55,
    backgroundColor: '#1a2a4a',
    paddingTop: 50,
    paddingHorizontal: 24,
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomLeftRadius: 35,
    borderBottomRightRadius: 35,
    overflow: 'hidden',
    position: 'relative',
  },
  headerOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(212, 175, 55, 0.03)',
  },
  decorCircle: {
    position: 'absolute',
    borderRadius: 100,
    backgroundColor: 'rgba(212, 175, 55, 0.08)',
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.12)',
  },
  bismillah: {
    fontSize: 20,
    color: '#d4af37',
    fontWeight: '600',
    marginBottom: 12,
  },
  logoContainer: {
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: 'rgba(212, 175, 55, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
    borderWidth: 2,
    borderColor: 'rgba(212, 175, 55, 0.25)',
  },
  logo: {
    width: 85,
    height: 85,
    borderRadius: 42,
  },
  appTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#ffffff',
    letterSpacing: 1,
  },
  appSubtitle: {
    fontSize: 14,
    color: '#d4af37',
    marginTop: 2,
    letterSpacing: 2,
    textTransform: 'uppercase',
  },
  headerDivider: {
    width: 60,
    height: 2,
    backgroundColor: '#d4af37',
    marginVertical: 12,
    borderRadius: 1,
  },
  headerVerse: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.7)',
    textAlign: 'center',
    fontStyle: 'italic',
    lineHeight: 18,
    paddingHorizontal: 10,
  },
  headerRef: {
    fontSize: 11,
    color: '#d4af37',
    marginTop: 4,
  },
  featuresContainer: {
    flex: 0.45,
    backgroundColor: '#0f1b33',
    paddingHorizontal: 20,
    paddingTop: 24,
  },
  featuresTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 16,
    letterSpacing: 0.5,
  },
  featuresGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  featureCard: {
    width: (width - 52) / 2,
    backgroundColor: '#1a2a4a',
    borderRadius: 16,
    padding: 18,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.1)',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  iconCircle: {
    width: 50,
    height: 50,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  featureName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  featureDesc: {
    fontSize: 11,
    color: 'rgba(255,255,255,0.5)',
    marginTop: 4,
  },
  LastRead: {
    fontSize: 12,
    color: '#d4af37',
    fontWeight: '600',
    marginTop: 5,
  },
});
