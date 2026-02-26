import { LinearGradient } from "expo-linear-gradient";
import { StyleSheet, Text, View } from "react-native";
import { darkTheme, lightTheme } from "../../constants/theme";
import { useTheme } from "../../context/ThemeContext";

export default function Home() {
  const { theme } = useTheme();
  const currentTheme = theme === "light" ? lightTheme : darkTheme;

  return (
    <LinearGradient colors={currentTheme.gradient} style={styles.container}>
      <Text style={[styles.title, { color: currentTheme.primary }]}>
        Welcome Back
      </Text>

      <View style={[styles.card, { backgroundColor: currentTheme.card }]}>
        <Text style={[styles.cardText, { color: currentTheme.text }]}>
          “Be still, and know that I am God.” – Psalm 46:10
        </Text>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: "center",
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 30,
  },
  card: {
    borderRadius: 20,
    padding: 24,
    elevation: 3,
  },
  cardText: {
    fontSize: 16,
    lineHeight: 24,
  },
});
