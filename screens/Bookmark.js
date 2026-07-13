import React, { useContext } from "react";
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Context from "./context";

export default function Bookmark({ navigation }) {
  const { bookmarks, removeBookmark } = useContext(Context);

  const renderBookmark = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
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
      <View style={styles.info}>
        <Text style={styles.englishName}>{item.englishName}</Text>
        <Text style={styles.translation}>{item.englishNameTranslation}</Text>
        <Text style={styles.ayahCount}>{item.numberOfAyahs} Ayahs</Text>
      </View>
      <Text style={styles.arabicName}>{item.name}</Text>
      <TouchableOpacity
        style={styles.deleteButton}
        onPress={() => removeBookmark(item.number)}
      >
        <Ionicons name="trash-outline" size={20} color="#ff4444" />
      </TouchableOpacity>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {bookmarks.length > 0 ? (
        <FlatList
          data={bookmarks}
          keyExtractor={(item) => item.number.toString()}
          renderItem={renderBookmark}
          contentContainerStyle={styles.listContainer}
        />
      ) : (
        <View style={styles.emptyContainer}>
          <Ionicons name="bookmark-outline" size={80} color="#4a6da7" />
          <Text style={styles.emptyText}>No Bookmarks Yet</Text>
          <Text style={styles.emptySubText}>
            Read a Surah and tap the bookmark icon to save it here.
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0f1b33", padding: 15 },
  listContainer: { paddingBottom: 20 },
  card: {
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
  info: { flex: 1 },
  englishName: { fontSize: 16, fontWeight: "bold", color: "#fff" },
  translation: { fontSize: 12, color: "#aaa", marginTop: 2 },
  ayahCount: { fontSize: 12, color: "#d4af37", marginTop: 2 },
  arabicName: { fontSize: 20, color: "#d4af37", fontWeight: "bold", marginRight: 15 },
  deleteButton: {
    padding: 8,
    backgroundColor: "rgba(255, 68, 68, 0.1)",
    borderRadius: 8,
  },
  emptyContainer: { flex: 1, justifyContent: "center", alignItems: "center" },
  emptyText: { color: "#d4af37", fontSize: 20, fontWeight: "bold", marginTop: 20 },
  emptySubText: { color: "#aaa", fontSize: 14, marginTop: 10, textAlign: "center", paddingHorizontal: 40 },
});
