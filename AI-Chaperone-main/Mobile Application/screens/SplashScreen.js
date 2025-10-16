import React, { useRef } from "react";
import { StyleSheet, View, Platform, StatusBar } from "react-native";
import { Video } from "expo-av";
import { Color } from "../GlobalStyles";

const SplashScreen = ({ onFinish }) => {
  const video = useRef(null);

  return (
    <View style={styles.splashScreen}>
      <Video
        ref={video}
        source={require("../assets/logo/Logo Animation.mp4")}
        style={styles.video}
        resizeMode="contain"
        shouldPlay
        isLooping={false}
        onPlaybackStatusUpdate={(status) => {
          if (status.didJustFinish) {
            onFinish();
          }
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  splashScreen: {
    flex: 1,
    backgroundColor: Color.whiteCode,
    justifyContent: "center",
    alignItems: "center",
    paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0,
  },
  video: {
    width: 250,
    height: 250,
  },
});

export default SplashScreen;
