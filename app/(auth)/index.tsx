import { LinearGradient } from "expo-linear-gradient";
import { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  Animated,
  KeyboardAvoidingView,
  Platform,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { supabase } from "../../lib/supabase";

export default function AuthScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [secure, setSecure] = useState(true);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  // Animation values
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(20)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 1000,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const handleLogin = async () => {
    setLoading(true);
    setErrorMsg("");

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) setErrorMsg(error.message);
    setLoading(false);
  };

  const handleSignup = async () => {
    setLoading(true);
    setErrorMsg("");

    const { error } = await supabase.auth.signUp({
      email,
      password,
    });

    if (error) setErrorMsg(error.message);
    setLoading(false);
  };

  return (
    <LinearGradient colors={["#EEF2FF", "#F5F7FA"]} style={{ flex: 1 }}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{
          flex: 1,
          justifyContent: "center",
          padding: 25,
        }}
      >
        <View>
          {/* Animated App Title */}
          <Animated.Text
            style={{
              fontSize: 40,
              fontWeight: "700",
              marginBottom: 6,
              color: "#4F46E5",
              letterSpacing: 1,
              textAlign: "center",
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            }}
          >
            Selah
          </Animated.Text>

          <Text
            style={{
              fontSize: 15,
              color: "#6B7280",
              marginBottom: 40,
              textAlign: "center",
            }}
          >
            Pause. Reflect. Grow.
          </Text>

          {/* Email */}
          <TextInput
            placeholder="Email"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            style={{
              backgroundColor: "white",
              padding: 15,
              borderRadius: 12,
              marginBottom: 15,
              fontSize: 16,
            }}
          />

          {/* Password */}
          <View
            style={{
              backgroundColor: "white",
              borderRadius: 12,
              marginBottom: 10,
              flexDirection: "row",
              alignItems: "center",
              paddingHorizontal: 15,
            }}
          >
            <TextInput
              placeholder="Password"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={secure}
              style={{
                flex: 1,
                paddingVertical: 15,
                fontSize: 16,
              }}
            />

            <TouchableOpacity onPress={() => setSecure(!secure)}>
              <Text style={{ color: "#4F46E5", fontWeight: "600" }}>
                {secure ? "Show" : "Hide"}
              </Text>
            </TouchableOpacity>
          </View>

          {/* Error Message */}
          {errorMsg ? (
            <Text
              style={{
                color: "#DC2626",
                marginBottom: 15,
              }}
            >
              {errorMsg}
            </Text>
          ) : null}

          {/* Login Button */}
          <TouchableOpacity
            onPress={handleLogin}
            disabled={loading}
            style={{
              backgroundColor: "#4F46E5",
              padding: 16,
              borderRadius: 12,
              alignItems: "center",
              marginBottom: 15,
              opacity: loading ? 0.7 : 1,
            }}
          >
            {loading ? (
              <ActivityIndicator color="white" />
            ) : (
              <Text
                style={{
                  color: "white",
                  fontSize: 16,
                  fontWeight: "600",
                }}
              >
                Login
              </Text>
            )}
          </TouchableOpacity>

          {/* Signup Button */}
          <TouchableOpacity
            onPress={handleSignup}
            disabled={loading}
            style={{
              backgroundColor: "white",
              padding: 16,
              borderRadius: 12,
              alignItems: "center",
              borderWidth: 1,
              borderColor: "#E5E7EB",
            }}
          >
            <Text
              style={{
                color: "#111827",
                fontSize: 16,
                fontWeight: "600",
              }}
            >
              Create Account
            </Text>
          </TouchableOpacity>

          <Text
            style={{
              textAlign: "center",
              marginTop: 30,
              color: "#9CA3AF",
              fontSize: 13,
            }}
          >
            By continuing, you agree to grow daily.
          </Text>
        </View>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}
