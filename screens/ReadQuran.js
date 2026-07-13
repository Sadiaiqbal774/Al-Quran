import React, { useEffect, useState, useRef } from "react";
import { View, Text, FlatList, ActivityIndicator, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Context from "./context";

export default function ReadQuranScreen({ route }) {
  const { surahNumber, surahName, surahArabicName } = route.params;
  const { fontSize, arabicFontSize, isBookmarked, addBookmark, removeBookmark } = React.useContext(Context);

  const [verses, setVerses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedVerse, setSelectedVerse] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const flatListRef = useRef(null);

  useEffect(() => {
    const fetchSurah = async () => {
      try {
        const arabicRes = await fetch(
          `https://api.alquran.cloud/v1/surah/${surahNumber}/quran-uthmani`
        );
        const translationRes = await fetch(
          `https://api.alquran.cloud/v1/surah/${surahNumber}/en.sahih`
        );

        if (!arabicRes.ok) throw new Error(`Arabic API Failed: ${arabicRes.status}`);
        if (!translationRes.ok) throw new Error(`Translation API Failed: ${translationRes.status}`);

        const arabicData = await arabicRes.json();
        const translationData = await translationRes.json();

        const combined = arabicData.data.ayahs.map((ayah, index) => ({
          arabic: ayah.text,
          translation: translationData.data.ayahs[index]?.text || "Translation missing",
          number: ayah.numberInSurah,
          ruku: ayah.ruku,
          globalIndex: ayah.number,
        }));

        setVerses(combined);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchSurah();
  }, [surahNumber]);

  useEffect(() => {
    let interval;
    if (isPlaying && selectedVerse !== null) {
      interval = setInterval(() => {
        setSelectedVerse((prevIndex) => {
          const nextIndex = prevIndex + 1;
          if (nextIndex >= verses.length) {
            clearInterval(interval);
            setIsPlaying(false);
            return prevIndex;
          }
          flatListRef.current?.scrollToIndex({ index: nextIndex, animated: true });
          return nextIndex;
        });
      }, 2000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, selectedVerse]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#4a6da7" />
        <Text style={styles.loadingText}>Loading {surahName}...</Text>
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

  const toggleBookmark = () => {
    if (isBookmarked(surahNumber)) {
      removeBookmark(surahNumber);
    } else {
      addBookmark({
        number: surahNumber,
        name: surahArabicName,
        englishName: surahName,
        englishNameTranslation: verses[0]?.translation || "", // Approximation, ideally pass it from SurahList
        numberOfAyahs: verses.length,
      });
    }
  };

  const togglePlay = () => {
    if (isPlaying) {
      setIsPlaying(false);
    } else {
      setIsPlaying(true);
      if (selectedVerse === null) setSelectedVerse(0);
    }
  };

  const renderVerse = ({ item, index }) => (
    <TouchableOpacity
      onPress={() => setSelectedVerse(index)}
      style={[styles.verseRow, selectedVerse === index && styles.selectedRow]}
    >
      <View style={styles.translationContainer}>
        <Text style={[styles.translationText, { fontSize: fontSize }]}>{item.translation}</Text>
      </View>
      <View style={styles.separatorVertical} />
      <View style={styles.arabicContainer}>
        <Text style={[styles.arabicText, { fontSize: arabicFontSize }]}>{item.arabic}</Text>
        <Text style={styles.verseNumber}>({item.number})</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerInfo}>
          <Text style={styles.headerText}>{surahArabicName}</Text>
          <Text style={styles.headerSubText}>{surahName} • {verses.length} Ayahs</Text>
        </View>
        {selectedVerse !== null && (
          <TouchableOpacity onPress={togglePlay} style={styles.playButton}>
            <Ionicons name={isPlaying ? "pause" : "play"} size={24} color="#fff" />
          </TouchableOpacity>
        )}
        <TouchableOpacity onPress={toggleBookmark} style={styles.bookmarkButton}>
          <Ionicons name={isBookmarked(surahNumber) ? "bookmark" : "bookmark-outline"} size={24} color="#d4af37" />
        </TouchableOpacity>
      </View>

      <FlatList
        ref={flatListRef}
        data={verses}
        keyExtractor={(item) => item.globalIndex.toString()}
        renderItem={renderVerse}
        extraData={selectedVerse}
        initialNumToRender={10}
        maxToRenderPerBatch={5}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f0f4f8", padding: 10 },
  center: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#f0f4f8" },
  loadingText: { marginTop: 10, fontSize: 16, color: "#4a6da7" },
  error: { fontSize: 18, color: "red" },
  header: {
    backgroundColor: "#4a6da7",
    padding: 15,
    borderRadius: 15,
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
    elevation: 3,
  },
  headerInfo: {
    flex: 1,
  },
  headerText: { fontSize: 26, color: "#fff", fontWeight: "bold" },
  headerSubText: { fontSize: 14, color: "#d0dff0", marginTop: 4 },
  playButton: {
    backgroundColor: "#4CAF50",
    padding: 10,
    borderRadius: 50,
    marginRight: 10,
  },
  bookmarkButton: {
    padding: 10,
  },
  verseRow: {
    flexDirection: "row",
    backgroundColor: "#fff",
    paddingVertical: 15,
    paddingHorizontal: 10,
    marginVertical: 3,
    borderRadius: 10,
    elevation: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  selectedRow: { backgroundColor: "#d1e7fd", borderLeftWidth: 3, borderLeftColor: "#4a6da7" },
  separatorVertical: { width: 1, backgroundColor: "#ddd", height: "80%", marginHorizontal: 10, alignSelf: "center" },
  arabicContainer: { flex: 1, alignItems: "flex-end", paddingRight: 10 },
  arabicText: { textAlign: "right", fontWeight: "bold", color: "#222" },
  verseNumber: { fontSize: 16, color: "#555", textAlign: "right" },
  translationContainer: { flex: 1, paddingLeft: 10 },
  translationText: { textAlign: "left", fontWeight: "400", color: "#444" },
});
