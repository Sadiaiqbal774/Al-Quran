import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, TextInput, FlatList, TouchableOpacity, ActivityIndicator } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function Search({ navigation }) {
  const [surahs, setSurahs] = useState([]);
  const [filteredSurahs, setFilteredSurahs] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSurahs = async () => {
      try {
        const response = await fetch("https://api.alquran.cloud/v1/quran/quran-uthmani");
        const data = await response.json();
        const surahList = data.data.surahs.map((surah) => ({
          number: surah.number,
          name: surah.name,
          englishName: surah.englishName,
          englishNameTranslation: surah.englishNameTranslation,
          numberOfAyahs: surah.numberOfAyahs,
        }));
        setSurahs(surahList);
        setFilteredSurahs(surahList);
      } catch (error) {
        console.error("Error fetching Surahs:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchSurahs();
  }, []);

  const handleSearch = (text) => {
    setSearchQuery(text);
    if (text) {
      const filtered = surahs.filter(
        (surah) =>
          surah.englishName.toLowerCase().includes(text.toLowerCase()) ||
          surah.name.includes(text) ||
          surah.number.toString() === text
      );
      setFilteredSurahs(filtered);
    } else {
      setFilteredSurahs(surahs);
    }
  };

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
    >
      <View style={styles.numberCircle}>
        <Text style={styles.numberText}>{item.number}</Text>
      </View>
      <View style={styles.surahInfo}>
        <Text style={styles.englishName}>{item.englishName}</Text>
        <Text style={styles.translation}>{item.englishNameTranslation}</Text>
        <Text style={styles.ayahCount}>{item.numberOfAyahs} Ayahs</Text>
      </View>
      <Text style={styles.arabicName}>{item.name}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color="#4a6da7" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search by name or number..."
          placeholderTextColor="#888"
          value={searchQuery}
          onChangeText={handleSearch}
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity onPress={() => handleSearch("")}>
            <Ionicons name="close-circle" size={20} color="#888" />
          </TouchableOpacity>
        )}
      </View>

      {loading ? (
        <ActivityIndicator size="large" color="#d4af37" style={{ marginTop: 50 }} />
      ) : filteredSurahs.length > 0 ? (
        <FlatList
          data={filteredSurahs}
          keyExtractor={(item) => item.number.toString()}
          renderItem={renderSurah}
          contentContainerStyle={styles.listContainer}
        />
      ) : (
        <View style={styles.emptyContainer}>
          <Ionicons name="search-outline" size={60} color="#ccc" />
          <Text style={styles.emptyText}>No Surahs found</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0f1b33", padding: 15 },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 10,
    marginBottom: 20,
    elevation: 3,
  },
  searchIcon: { marginRight: 10 },
  searchInput: { flex: 1, fontSize: 16, color: "#333" },
  listContainer: { paddingBottom: 20 },
  surahCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1a2a4a",
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "rgba(212, 175, 55, 0.2)",
  },
  numberCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(212, 175, 55, 0.1)",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 15,
    borderWidth: 1,
    borderColor: "#d4af37",
  },
  numberText: { color: "#d4af37", fontWeight: "bold" },
  surahInfo: { flex: 1 },
  englishName: { fontSize: 16, fontWeight: "bold", color: "#fff" },
  translation: { fontSize: 12, color: "#aaa", marginTop: 2 },
  ayahCount: { fontSize: 12, color: "#d4af37", marginTop: 2 },
  arabicName: { fontSize: 20, color: "#d4af37", fontWeight: "bold" },
  emptyContainer: { flex: 1, justifyContent: "center", alignItems: "center" },
  emptyText: { color: "#aaa", fontSize: 16, marginTop: 10 },
});
