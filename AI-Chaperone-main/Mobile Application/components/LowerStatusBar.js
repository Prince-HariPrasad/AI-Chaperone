import * as React from "react";
import { StyleSheet, View, Text, Pressable, Alert } from "react-native";
import { Image } from "expo-image";
import { useNavigation } from "@react-navigation/core";
import { Color, FontSize, FontFamily, Border } from "../GlobalStyles";
import { logoutUser } from "../utils/LoginUtil";

const LowerStatusBar = (props) => {
    const navigation = useNavigation();
    const [logout, setLogout] = React.useState(false);

    const homePage =
        props.userType === "Doctor"
            ? "DoctorHomePage"
            : props.userType === "Guardian"
            ? "GuardianMainPage"
            : "PatientMainPage";

    return (
        <View
            style={[
                styles.LowerStatusBar,
                styles.BarLayout,
                props.style ? props.style : styles.LowerStatusBarPosition,
            ]}
        >
            <View style={styles.leftSection}>
                <Pressable
                    style={styles.vector}
                    onPress={() =>
                        navigation.navigate(homePage, {
                            userType: props.userType,
                            userData: props.userData,
                        })
                    }
                >
                    <Image
                        style={[styles.icon, styles.iconLayout]}
                        contentFit="cover"
                        source={require("../assets/components/home.png")}
                    />
                </Pressable>
                {props.mainPage ? (
                    <Pressable
                        style={styles.message}
                        onPress={() =>
                            navigation.navigate("MessagePage", {
                                homePage: props.homePage,
                                userType: props.userType,
                                userData: props.userData,
                            })
                        }
                    >
                        <Image
                            style={[styles.icon, styles.iconLayout]}
                            contentFit="cover"
                            source={require("../assets/components/message.png")}
                        />
                    </Pressable>
                ) : (
                    <Image
                        style={styles.message}
                        contentFit="cover"
                        source={require("../assets/components/message_highlighted.png")}
                    />
                )}
            </View>
            <Pressable onPress={() => logoutUser(setLogout)}>
                <Text style={styles.logout}>LOGOUT</Text>
            </Pressable>
        </View>
    );
};

export const styles = StyleSheet.create({
    LowerStatusBar: {
        display: "flex",
        flex: 1,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginHorizontal: 5,
        maxHeight: "6%",
        opacity: 1,
    },
    LowerStatusBarPosition: {
        bottom: "2%",
        left: 0,
        right: 0,
        position: "absolute",
    },
    BarLayout: {
        backgroundColor: Color.lightCyan,
        borderRadius: Border.br_21xl,
    },
    leftSection: {
        flexDirection: "row",
        alignItems: "center",
        marginLeft: 15,
    },
    vector: {
        width: 28,
        height: 28,
        marginRight: 5,
    },
    icon: {
        height: "100%",
        width: "100%",
    },
    iconLayout: {
        maxHeight: "100%",
        maxWidth: "100%",
        overflow: "hidden",
    },
    logout: {
        color: Color.lightBlue,
        fontSize: FontSize.bodyRegular17_size,
        lineHeight: 30,
        fontFamily: FontFamily.inriaSansBold,
        fontWeight: "700",
        textAlign: "center",
        letterSpacing: 0,
        marginRight: 10,
    },
    message: {
        borderRadius: Border.br_3xs,
        height: 48,
        width: 48,
        marginLeft: 5,
        overflow: "hidden",
    },
});

export default LowerStatusBar;
