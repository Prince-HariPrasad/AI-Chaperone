import React, { useState, useEffect } from "react";
import { Image } from "expo-image";
import {
    StyleSheet,
    Text,
    View,
    Pressable,
    Platform,
    StatusBar,
    ScrollView,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useNavigation, useRoute } from "@react-navigation/native";
import { Color, Border, commonStyles } from "../GlobalStyles";

import LowerStatusBar from "../components/LowerStatusBar";
import UpperStatusBar from "../components/UpperStatusBar";
import { profilePics } from "../utils/ProfileUtil";

const PatientMainPage = () => {
    const navigation = useNavigation();
    const route = useRoute();

    const { userData } = route.params;
    const { role: userType, gender } = userData;

    const [profilepic, setProfilePic] = useState(null);

    useEffect(() => {
        setProfilePic(profilePics[gender[0] + userType[0]]);
    }, []);

    return (
        <LinearGradient
            style={[styles.patientMainPage, styles.iconLayout]}
            locations={[0, 1]}
            colors={["rgba(93, 204, 252, 0)", "#5dccfc"]}
        >
            <ScrollView style={[styles.scrollView]}>
                <UpperStatusBar
                    userType={userType}
                    profilePageButton={true}
                    userData={userData}
                />
                <View style={styles.profile}>
                    <Image
                        style={styles.profilepic}
                        contentFit="cover"
                        source={profilepic}
                    />
                    <View style={[commonStyles.rectanglePressableLayout, commonStyles.Bar]}>
                        <Text style={[commonStyles.textFont, commonStyles.centerText]}>
                            Hello There!
                        </Text>
                    </View>
                </View>
                <View
                    style={[
                        commonStyles.rectanglePressableLayout,
                        commonStyles.cardContainer,
                    ]}
                >
                    
                    <Text style={[commonStyles.textFont, commonStyles.subheading]}>Mysteria</Text>
                    <View style={[commonStyles.containerRow]}>
                        <View style={[commonStyles.cardComponent, commonStyles.center]}>
                            <Pressable
                                style={[commonStyles.center]}
                                onPress={() =>
                                    navigation.navigate("PatientVoiceChat", {
                                        userType: userType,
                                        userData: userData,
                                    })
                                }
                            >
                                <Image
                                    style={commonStyles.iconpic}
                                    contentFit="cover"
                                    source={require("../assets/components/mic2.png")}
                                />
                                <Text style={[commonStyles.textFont]}>Talk to me</Text>
                            </Pressable>
                        </View>
                        <View style={[commonStyles.cardComponent, commonStyles.center]}>
                            <Pressable
                                style={[commonStyles.center]}
                                onPress={() =>
                                    navigation.navigate("PatientChatBot", {
                                        userType: userType,
                                        userData: userData,
                                    })
                                }
                            >
                                <Image
                                    style={commonStyles.iconpic}
                                    contentFit="cover"
                                    source={require("../assets/components/chat.png")}
                                />
                                <Text style={[commonStyles.textFont]}>Chat With Me</Text>
                            </Pressable>
                        </View>
                    </View>
                </View>
                <View
                    style={[
                        commonStyles.rectanglePressableLayout,
                        commonStyles.cardContainer,
                        {marginBottom: 100}
                    ]}
                >
                    <View style={[commonStyles.containerRow]}>
                        <View style={[commonStyles.cardComponent, commonStyles.center]}>
                            <Text style={[commonStyles.textFont]}>About Me</Text>
                        </View>
                    </View>
                    <View style={[commonStyles.containerRow]}>
                        <View style={[commonStyles.cardComponent, commonStyles.center]}>
                            <Pressable
                                style={[commonStyles.center]}
                                onPress={() =>
                                    navigation.navigate("PatientTaskScheduler", {
                                        userType: userType,
                                        userData: userData,
                                    })
                                }
                            >
                                <Image
                                    source={require("../assets/components/task_schedule.png")}
                                    style={commonStyles.iconpic}
                                    contentFit="cover"
                                />
                                <Text style={[commonStyles.textFont]}>My Schedule</Text>
                            </Pressable>
                        </View>
                        <View style={[commonStyles.cardComponent, commonStyles.center]}>
                            <Pressable
                                style={[commonStyles.center]}
                                onPress={() =>
                                    navigation.navigate("MapInterface", {
                                        userType: userType,
                                        userData: userData,
                                    })
                                }
                            >
                                <Image
                                    style={commonStyles.iconpic}
                                    contentFit="cover"
                                    source={require("../assets/components/location.png")}
                                />
                                <Text style={[commonStyles.textFont]}>Go To Home</Text>
                            </Pressable>
                        </View>
                    </View>
                    <View style={[commonStyles.containerRow]}>
                        <View style={[commonStyles.cardComponent, commonStyles.center]}>
                            <Text style={[commonStyles.textFont]}>My Guardian</Text>
                            <Text style={[commonStyles.textFont]}>Name</Text>
                        </View>
                        <View style={[commonStyles.cardComponent, commonStyles.center]}>
                            <Text style={[commonStyles.textFont]}>My Doctor</Text>
                            <Text style={[commonStyles.textFont]}>Name</Text>
                        </View>
                    </View>
                </View>
            </ScrollView>
            <LowerStatusBar
                mainPage={true}
                userType={userType}
                homePage="PatientMainPage"
                userData={userData}
            />
        </LinearGradient>
    );
};

const styles = StyleSheet.create({
    iconLayout: {
        width: "100%",
        overflow: "hidden",
    },
    profile: {
        alignItems: "center",
        justifyContent: "center",
        display: "flex",
    },
    profilepic: {
        width: 150,
        height: 150,
        borderRadius: 50,
    },
    scrollView: {
        flexGrow: 1,
    },
    patientMainPage: {
        flex: 1,
        height: 812,
        backgroundColor: "transparent",
        overflow: "hidden",
        paddingTop: Platform.OS == "android" ? StatusBar.currentHeight : 0,
    },
});

export default PatientMainPage;
