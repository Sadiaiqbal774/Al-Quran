import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  StyleSheet,
  TouchableOpacity,
} from "react-native";

export default function SurahList({ navigation }) {
  const [surahs, setSurahs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchSurahs = async () => {
      try {
        const response = await fetch(
          "https://api.alquran.cloud/v1/quran/quran-uthmani"
        );
        if (!response.ok) throw new Error(`API Failed: ${response.status}`);
        const data = await response.json();

        const surahList = data.data.surahs.map((surah) => ({
          number: surah.number,
          name: surah.name,
          englishName: surah.englishName,
          englishNameTranslation: surah.englishNameTranslation,
          numberOfAyahs: surah.numberOfAyahs,
          revelationType: surah.revelationType,
        }));

        setSurahs(surahList);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchSurahs();
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#4a6da7" />
        <Text style={styles.loadingText}>Loading Surahs...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>{error}</Text>
      </View>
    );
  }

  const renderSurah = ({ item }) => (
    <TouchableOpacity
      style={styles.surahCard}
      onPress={() =>
        navigation.navigate("ReadQuran", {
          surahNumber: item.number,
          surahName: item.englishName,
          surahArabicName: item.name,
        })
      }
      activeOpacity={0.7}
    >
      <View style={styles.numberCircle}>
        <Text style={styles.numberText}>{item.number}</Text>
      </View>

      <View style={styles.surahInfo}>
        <Text style={styles.englishName}>{item.englishName}</Text>
        <Text style={styles.translation}>{item.englishNameTranslation}</Text>
        <Text style={styles.meta}>
          {item.revelationType} • {item.numberOfAyahs} Ayahs
        </Text>
      </View>

      <View style={styles.arabicNameContainer}>
        <Text style={styles.arabicName}>{item.name}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>📖 Surah List</Text>
        <Text style={styles.headerSub}>114 Surahs</Text>
      </View>
      <FlatList
        data={surahs}
        keyExtractor={(item) => item.number.toString()}
        renderItem={renderSurah}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f0f4f8",
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f0f4f8",
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: "#4a6da7",
  },
  error: {
    fontSize: 18,
    color: "red",
  },
  header: {
    backgroundColor: "#4a6da7",
    paddingVertical: 20,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
    alignItems: "center",
    elevation: 5,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#fff",
  },
  headerSub: {
    fontSize: 14,
    color: "#d0dff0",
    marginTop: 4,
  },
  listContent: {
    padding: 12,
    paddingBottom: 20,
  },
  surahCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 15,
    marginVertical: 4,
    borderRadius: 12,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  numberCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "#4a6da7",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },
  numberText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
  surahInfo: {
    flex: 1,
  },
  englishName: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#222",
  },
  translation: {
    fontSize: 13,
    color: "#666",
    marginTop: 2,
  },
  meta: {
    fontSize: 12,
    color: "#999",
    marginTop: 3,
  },
  arabicNameContainer: {
    marginLeft: 10,
  },
  arabicName: {
    fontSize: 22,
    color: "#4a6da7",
    fontWeight: "bold",
  },
});
