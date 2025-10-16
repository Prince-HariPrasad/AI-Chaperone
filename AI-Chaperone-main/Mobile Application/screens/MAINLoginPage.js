import * as React from "react";
import {
  Text,
  StyleSheet,
  View,
  Pressable,
  Platform,
  StatusBar,
} from "react-native";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { useNavigation } from "@react-navigation/native";
import {
  Color,
  FontFamily,
  FontSize,
} from "../GlobalStyles";

const MAINLoginPage = () => {
  const navigation = useNavigation();

  return (
    <LinearGradient
      colors={["#ffffff", "#c2e9fb", "#8ec5fc"]}
      style={styles.container}
    >
      {/* Logo at Top-Left */}
      <View style={styles.logoWrapper}>
        <Image
          style={styles.logo}
          contentFit="cover"
          source={require("../assets/logo/AI Chaperone - Logo.jpg")}
        />
      </View>

      {/* Centered Content */}
      <View style={styles.centerContent}>
        <Text style={styles.title}>AI CHAPERONE</Text>
        <Text style={styles.subtitle}>Login as</Text>

        <View style={styles.buttonContainer}>
          <Pressable
            style={styles.button}
            onPress={() => navigation.navigate("DoctorLoginPage")}
          >
            <Text style={styles.buttonText}>👨‍⚕️ Doctor</Text>
          </Pressable>
          <Pressable
            style={styles.button}
            onPress={() => navigation.navigate("PatientLoginPage")}
          >
            <Text style={styles.buttonText}>🧑‍💼 Patient</Text>
          </Pressable>
          <Pressable
            style={styles.button}
            onPress={() => navigation.navigate("GuardianLoginPage")}
          >
            <Text style={styles.buttonText}>👨‍👩‍👧 Guardian</Text>
          </Pressable>
        </View>

        <Pressable
          onPress={() => navigation.navigate("RegisterPage")}
          style={styles.link}
        >
          <Text style={styles.dontHaveAn}>
            Don’t have an account?
            <Text style={styles.createAccount}> Create account</Text>
          </Text>
        </Pressable>
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: Platform.OS === "android" ? StatusBar.currentHeight + 20 : 50,
    paddingHorizontal: 24,
  },
  logoWrapper: {
    position: "absolute",
    top: Platform.OS === "android" ? StatusBar.currentHeight + 10 : 40,
    left: 20,
    zIndex: 10,
  },
  logo: {
    width: 160, // Slightly bigger logo
    height: 70,
    resizeMode: "contain",
    borderRadius: 10,
  },
  centerContent: {
    flex: 1,
    justifyContent: "center", // Center vertically
    alignItems: "center",
  },
  title: {
    fontSize: 34,
    fontFamily: FontFamily.inriaSansBold,
    color: "#000",
    textAlign: "center",
  },
  subtitle: {
    marginTop: 6,
    fontSize: 22,
    fontFamily: FontFamily.inriaSansRegular,
    color: "#444",
    textAlign: "center",
    marginBottom: 20,
  },
  buttonContainer: {
    width: "100%",
    alignItems: "center",
    marginBottom: 30,
  },
  button: {
    width: "85%",
    paddingVertical: 15,
    borderRadius: 16,
    backgroundColor: "#4facfe",
    marginVertical: 10,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 6,
  },
  buttonText: {
    fontSize: 18,
    color: "white",
    fontFamily: FontFamily.interRegular,
  },
  link: {
    alignItems: "center",
  },
  dontHaveAn: {
    color: "#666",
    fontSize: 14,
    fontFamily: FontFamily.inriaSansRegular,
  },
  createAccount: {
    color: "#007aff",
    fontWeight: "700",
    fontFamily: FontFamily.inriaSansBold,
  },
});

export default MAINLoginPage;
