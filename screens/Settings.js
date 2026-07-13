import React, { useContext } from "react";
import { View, Text, StyleSheet, TouchableOpacity, Switch } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Context from "./context";

export default function Settings() {
  const { fontSize, setFontSize, arabicFontSize, setArabicFontSize, darkMode, setDarkMode } = useContext(Context);

  const adjustFontSize = (type, action) => {
    if (type === "arabic") {
      if (action === "increase" && arabicFontSize < 40) setArabicFontSize(arabicFontSize + 2);
      if (action === "decrease" && arabicFontSize > 16) setArabicFontSize(arabicFontSize - 2);
    } else {
      if (action === "increase" && fontSize < 30) setFontSize(fontSize + 2);
      if (action === "decrease" && fontSize > 12) setFontSize(fontSize - 2);
    }
  };

  return (
    <View style={styles.container}>
      {/* Preview Section */}
      <View style={styles.previewCard}>
        <Text style={styles.sectionTitle}>Preview</Text>
        <Text style={[styles.arabicPreview, { fontSize: arabicFontSize }]}>
          بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ
        </Text>
        <Text style={[styles.englishPreview, { fontSize: fontSize }]}>
          In the name of Allah, the Most Gracious, the Most Merciful
        </Text>
      </View>

      {/* Font Settings */}
      <View style={styles.settingsCard}>
        <Text style={styles.sectionTitle}>Font Sizes</Text>
        
        <View style={styles.settingRow}>
          <Text style={styles.settingLabel}>Arabic Font Size</Text>
          <View style={styles.controls}>
            <TouchableOpacity onPress={() => adjustFontSize("arabic", "decrease")} style={styles.btn}>
              <Ionicons name="remove" size={20} color="#fff" />
            </TouchableOpacity>
            <Text style={styles.sizeText}>{arabicFontSize}</Text>
            <TouchableOpacity onPress={() => adjustFontSize("arabic", "increase")} style={styles.btn}>
              <Ionicons name="add" size={20} color="#fff" />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.settingRow}>
          <Text style={styles.settingLabel}>Translation Font Size</Text>
          <View style={styles.controls}>
            <TouchableOpacity onPress={() => adjustFontSize("english", "decrease")} style={styles.btn}>
              <Ionicons name="remove" size={20} color="#fff" />
            </TouchableOpacity>
            <Text style={styles.sizeText}>{fontSize}</Text>
            <TouchableOpacity onPress={() => adjustFontSize("english", "increase")} style={styles.btn}>
              <Ionicons name="add" size={20} color="#fff" />
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Theme Settings */}
      <View style={styles.settingsCard}>
        <View style={styles.settingRow}>
          <Text style={styles.settingLabel}>Dark Mode</Text>
          <Switch
            trackColor={{ false: "#767577", true: "#d4af37" }}
            thumbColor={darkMode ? "#fff" : "#f4f3f4"}
            onValueChange={() => setDarkMode(!darkMode)}
            value={darkMode}
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0f1b33", padding: 15 },
  previewCard: {
    backgroundColor: "#1a2a4a",
    padding: 20,
    borderRadius: 15,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "rgba(212, 175, 55, 0.3)",
    alignItems: "center",
  },
  arabicPreview: { color: "#d4af37", fontWeight: "bold", textAlign: "center", marginVertical: 10 },
  englishPreview: { color: "#fff", textAlign: "center", marginTop: 10 },
  settingsCard: {
    backgroundColor: "#1a2a4a",
    padding: 20,
    borderRadius: 15,
    marginBottom: 20,
  },
  sectionTitle: { color: "#aaa", fontSize: 14, textTransform: "uppercase", marginBottom: 15, letterSpacing: 1 },
  settingRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginVertical: 10 },
  settingLabel: { color: "#fff", fontSize: 16 },
  controls: { flexDirection: "row", alignItems: "center", backgroundColor: "#0f1b33", borderRadius: 10, padding: 5 },
  btn: { padding: 5, backgroundColor: "#4a6da7", borderRadius: 8 },
  sizeText: { color: "#fff", fontSize: 16, width: 30, textAlign: "center", marginHorizontal: 10 },
});
