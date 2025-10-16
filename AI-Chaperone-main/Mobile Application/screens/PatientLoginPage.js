import { useState } from "react";
import {
  Text,
  StyleSheet,
  View,
  Platform,
  StatusBar,
  Pressable,
  TextInput,
} from "react-native";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { useNavigation } from "@react-navigation/native";
import { Color, FontFamily, FontSize, Border } from "../GlobalStyles";

import { loginUser } from "../utils/LoginUtil";

const PatientLoginPage = () => {
  const navigation = useNavigation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const role = "Patient";

  const loginPatient = async () => {
    if (email !== "" && password !== "") {
      console.log("Logging user in...");
      await loginUser(email, password, role);
    }
  };

  return (
    <LinearGradient
      style={styles.patientLoginPage}
      locations={[0, 1]}
      colors={["rgba(255,255,255,0.9)", "#5dccfc"]}
    >
      {/* Watermark Logo */}
      <Image
        style={styles.watermark}
        contentFit="contain"
        source={require("../assets/logo/AI Chaperone - Logo Short.jpg")}
      />

      {/* Back Button */}
      <Pressable style={styles.vector} onPress={() => navigation.goBack()}>
        <Image
          style={styles.icon}
          contentFit="cover"
          source={require("../assets/components/backarrow.png")}
        />
      </Pressable>

      {/* Logo */}
      <View style={styles.logo}>
        <Image
          style={styles.doctorLoginPageItem}
          contentFit="cover"
          source={require("../assets/components/ellipse-1.png")}
        />
        <Image
          style={styles.logobig}
          contentFit="cover"
          source={require("../assets/logo/AI Chaperone - Logo Short.jpg")}
        />
      </View>

      {/* Title */}
      <Text style={styles.title}>Login</Text>
      <Text style={styles.signInTo}>Sign in to continue</Text>

      {/* Input Fields */}
      <View style={styles.InputView}>
        <View style={styles.InputStyle}>
          <TextInput
            style={styles.text}
            placeholder="Email"
            autoCapitalize="none"
            keyboardType="email-address"
            textContentType="emailAddress"
            value={email}
            onChangeText={(text) => setEmail(text)}
            placeholderTextColor="rgba(60, 60, 67, 0.4)"
          />
        </View>
        <View style={[styles.InputStyle, styles.PasswordStyle]}>
          <TextInput
            style={styles.text}
            placeholder="Password"
            autoCapitalize="none"
            autoCorrect={false}
            secureTextEntry={true}
            textContentType="password"
            value={password}
            onChangeText={(text) => setPassword(text)}
            placeholderTextColor="rgba(60, 60, 67, 0.4)"
          />
          <Text style={styles.link}>Forgot password?</Text>
        </View>
      </View>

      {/* Sign In Button */}
      <Pressable style={styles.button} onPress={loginPatient}>
        <Text style={styles.signIn}>Sign In</Text>
      </Pressable>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  patientLoginPage: {
    flex: 1,
    height: "100%",
    backgroundColor: "transparent",
    overflow: "hidden",
    width: "100%",
    paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0,
    position: "relative",
    justifyContent: "flex-start",
  },
  watermark: {
    position: "absolute",
    top: "25%",
    left: "10%",
    width: "80%",
    height: "50%",
    resizeMode: "contain",
    opacity: 0.05,
    zIndex: -1,
  },
  vector: {
    top: 44,
    width: 20,
    height: 15,
    left: 16,
    position: "absolute",
  },
  icon: {
    borderRadius: Border.br_31xl,
    height: "100%",
    width: "100%",
  },
  logo: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 50,
    marginBottom: 20,
  },
  doctorLoginPageItem: {
    width: 48,
    height: 51,
    position: "absolute",
    zIndex: 0,
  },
  logobig: {
    borderRadius: Border.br_93xl_5,
    width: 64,
    height: 68,
    zIndex: 1,
  },
  title: {
    fontSize: FontSize.size_15xl,
    color: Color.blackCode,
    fontFamily: FontFamily.inriaSansBold,
    textAlign: "center",
    marginTop: 10,
  },
  signInTo: {
    fontSize: 16,
    fontFamily: FontFamily.interRegular,
    color: "#444",
    textAlign: "center",
    marginTop: 4,
  },
  InputView: {
    marginTop: 50,
    paddingHorizontal: 20,
  },
  InputStyle: {
    shadowColor: "rgba(0, 0, 0, 0.15)",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 4,
    borderRadius: Border.br_6xl,
    borderColor: Color.lightBlue,
    borderWidth: 1,
    height: 65,
    backgroundColor: Color.whiteCode,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
    paddingHorizontal: 12,
  },
  PasswordStyle: {
    justifyContent: "space-between",
  },
  text: {
    fontSize: FontSize.bodyRegular17_size,
    fontFamily: FontFamily.inriaSansRegular,
    color: Color.defaultTextColor,
    flex: 1,
  },
  link: {
    fontSize: FontSize.size_smi,
    lineHeight: 18,
    color: Color.lightBlue,
    textAlign: "right",
    fontFamily: FontFamily.inriaSansBold,
    fontWeight: "700",
  },
  button: {
    position: "absolute",
    bottom: 30,
    width: "100%",
    paddingHorizontal: 24,
  },
  signIn: {
    backgroundColor: Color.lightBlue,
    color: "#fff",
    textAlign: "center",
    paddingVertical: 14,
    borderRadius: Border.br_sm,
    fontSize: 18,
    fontFamily: FontFamily.inriaSansBold,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
  },
});

export default PatientLoginPage;
