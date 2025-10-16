import * as React from "react";
import {
    StyleSheet,
    View,
    Text,
    Pressable,
    Platform,
    StatusBar,
} from "react-native";
import { Image } from "expo-image";
import { useNavigation, useRoute } from "@react-navigation/native";
import { Border, Color, FontSize, FontFamily } from "../GlobalStyles";
import UpperStatusBar from "../components/UpperStatusBar";
import LowerStatusBar from "../components/LowerStatusBar";

const GuardianTrackLocation = () => {
    const navigation = useNavigation();
    const route = useRoute();

    const { userData } = route.params;
    const { role: userType } = userData;

    return (
        <View style={styles.guadianTrackLocation}>
            <UpperStatusBar userType={userType} userData={userData} />
            <View style={styles.rectangleView}>
                <Text style={styles.currentLocation}>Current Location</Text>
            </View>
            <View style={styles.mapView}>
                <Image
                    style={[styles.mapIcon, styles.iconLayout]}
                    contentFit="cover"
                    source={require("../assets/map.png")}
                />
                <Image
                    style={[styles.vectorIcon, styles.iconLayout]}
                    contentFit="contain"
                    source={require("../assets/components/northarrow.png")}
                />
            </View>
            <LowerStatusBar
                mainPage={true}
                homePage="GuardianMainPage"
                userType={userType}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    rectangleView: {
        borderRadius: Border.br_3xs,
        borderColor: Color.borderColor,
        height: 40,
        backgroundColor: Color.lightCyan,
        borderWidth: 1,
        borderStyle: "solid",
        alignItems: "center",
        margin: 10,
    },
    currentLocation: {
        fontSize: FontSize.size_xl,
        fontFamily: FontFamily.inriaSansRegular,
        textAlign: "left",
        color: Color.blackCode,
        lineHeight: 30,
        letterSpacing: 0,
    },
    mapView: {
        height: "50%",
        width: "100%",
        alignItems: "center",
        justifyContent: "center",
        padding: 10,
    },
    iconLayout: {
        maxHeight: "100%",
        maxWidth: "100%",
        overflow: "hidden",
    },
    mapIcon: {
        borderRadius: 20,
        height: "100%",
        width: "100%",
        zIndex: 0,
    },
    vectorIcon: {
        height: "3.82%",
        width: "7.6%",
        zIndex: 100,
        position: "absolute",
    },
    guadianTrackLocation: {
        backgroundColor: Color.colorPaleturquoise,
        flex: 1,
        overflow: "hidden",
        width: "100%",
        paddingTop: Platform.OS == "android" ? StatusBar.currentHeight : 0,
    },
});

export default GuardianTrackLocation;
