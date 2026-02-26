import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { StyleSheet, Switch, Text, TouchableOpacity, View } from "react-native";
import { darkTheme, lightTheme } from "../../constants/theme";
import { useTheme } from "../../context/ThemeContext";
import { supabase } from "../../lib/supabase";

export default function Profile() {
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();
  const currentTheme = theme === "light" ? lightTheme : darkTheme;

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.replace("/(auth)");
  };

  return (
    <LinearGradient colors={currentTheme.gradient} style={styles.container}>
      <Text style={[styles.title, { color: currentTheme.primary }]}>
        Profile
      </Text>

      <View style={[styles.card, { backgroundColor: currentTheme.card }]}>
        <View style={styles.settingRow}>
          <Text style={{ color: currentTheme.text }}>Dark Mode</Text>
          <Switch value={theme === "dark"} onValueChange={toggleTheme} />
        </View>
      </View>

      <TouchableOpacity
        style={[styles.logoutButton, { backgroundColor: currentTheme.primary }]}
        onPress={handleLogout}
      >
        <Text style={styles.logoutText}>Log Out</Text>
      </TouchableOpacity>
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
    padding: 20,
    marginBottom: 30,
  },
  settingRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  logoutButton: {
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: "center",
  },
  logoutText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
});
