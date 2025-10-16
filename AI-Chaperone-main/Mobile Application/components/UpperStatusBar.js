import * as React from "react";
import { StyleSheet, View, Text, Pressable } from "react-native";
import { Image } from "expo-image";
import { Color, FontSize, FontFamily, Border } from "../GlobalStyles";
import { useNavigation } from "@react-navigation/core";

const UpperStatusBar = (props) => {
    const navigation = useNavigation();

    return (
        <View style={styles.UpperStatusBar}>
            <View style={styles.Bar}>
                <View style={styles.logo}>
                    <Image
                        style={styles.logoIcon}
                        contentFit="cover"
                        source={require("../assets/logo/AI Chaperone - Logo Short.jpg")}
                    />
                </View>
                {props.profilePageButton ? (
                    <Pressable
                        onPress={() =>
                            navigation.navigate("ProfilePage", {
                                userData: props.userData,
                            })
                        }
                    >
                        <Image
                            style={[styles.userprofile, styles.iconLayout]}
                            contentFit="cover"
                            source={require("../assets/icons/userprofile.png")}
                        />
                    </Pressable>
                ) : (
                    <Image
                        style={[styles.userprofile, styles.iconLayout]}
                        contentFit="cover"
                        source={require("../assets/icons/userprofile.png")}
                    />
                )}
            </View>
            <View style={styles.profileBar}>
                {props.userType === "Patient" ? (
                    <Pressable
                        onPress={() =>
                            navigation.navigate("PatientMainPage", {
                                userData: props.userData,
                            })
                        }
                    >
                        <Image
                            style={props.notMainPage ? styles.backarrow : {}}
                            contentFit="cover"
                            source={require("../assets/components/backarrow.png")}
                        />
                    </Pressable>
                ) : props.userType == "Doctor" ? (
                    <Image
                        style={[styles.DoctorIcon, styles.DoctorLayout]}
                        contentFit="cover"
                        source={require("../assets/icons/doctoricon.png")}
                    />
                ) : props.userType == "Guardian" ? (
                    <Image
                        style={[
                            styles.GuardianIcon,
                            styles.mdiguardianIconPosition,
                        ]}
                        contentFit="cover"
                        source={require("../assets/icons/guardian.png")}
                    />
                ) : null}
                <Text style={styles.lorepsum}>{props.userData.name}</Text>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    UpperStatusBar: {
        zIndex: 0,
    },
    Bar: {
        height: 61,
        backgroundColor: Color.dimWhite,
        borderRadius: Border.br_21xl,
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },
    logo: {
        justifyContent: "center",
        alignItems: "center",
        width: "auto",
        marginLeft: 10,
    },
    logobg: {
        height: 51,
        width: 48,
        position: "absolute",
        zIndex: 10,
    },
    logoIcon: {
        borderRadius: Border.br_93xl_5,
        width: 42,
        height: 45,
        zIndex: 100,
    },
    lorepsum: {
        fontWeight: "300",
        fontFamily: FontFamily.inriaSansLight,
        width: 200,
        height: 30,
        lineHeight: 30,
        fontSize: FontSize.bodyRegular17_size,
        textAlign: "right",
        color: Color.blackCode,
        letterSpacing: 0,
        marginRight: 5,
    },
    userprofile: {
        height: 50,
        width: 50,
        marginRight: 5,
        overflow: "hidden",
    },
    profileBar: {
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginHorizontal: 10,
        marginTop: 5,
    },
    DoctorLayout: {
        height: 48,
        width: 48,
        overflow: "hidden",
        marginLeft: 5,
    },
    GuardianIcon: {
        height: 42,
        overflow: "hidden",
        width: 48,
        marginLeft: 5,
    },
    backarrow: {
        width: 25,
        height: 20,
        // marginLeft: 10,
    },
});

export default UpperStatusBar;
