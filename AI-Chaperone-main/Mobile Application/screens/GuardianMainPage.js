import React, {useState, useEffect} from "react";
import {
    StyleSheet,
    View,
    ScrollView,
    Text,
    Pressable,
    Platform,
    StatusBar,
} from "react-native";
import { Image } from "expo-image";
import { useNavigation, useRoute } from "@react-navigation/native";
import { Border, Color, commonStyles } from "../GlobalStyles";

import UpperStatusBar from "../components/UpperStatusBar";
import LowerStatusBar from "../components/LowerStatusBar";

import { getfromBackend } from "../utils/BackendUtil";
import { profilePics } from "../utils/ProfileUtil";

const PatientCard = (props) => {
    const patientCardData = props.data;

    return patientCardData && patientCardData.length > 0 ? (
        <View
            style={[
                commonStyles.rectanglePressableLayout,
                commonStyles.cardContainer,
                styles.patientDetails,
            ]}
        >
            <View style={[commonStyles.containerRow]}>
                <Image
                    style={styles.patientpic}
                    contentFit="cover"
                    source={
                        profilePics[
                            (patientCardData &&
                                patientCardData[0]["gender"][0] + "P") ||
                                "MP"
                        ]
                    }
                />
                <View style={commonStyles.center}>
                    <Text style={[commonStyles.textFont]}>
                        {patientCardData &&
                            patientCardData[0] &&
                            patientCardData[0]["name"]}
                    </Text>
                    <Text style={[commonStyles.textFont]}>
                        {patientCardData &&
                            patientCardData[0] &&
                            patientCardData[0]["disease_state"]}
                    </Text>
                </View>
            </View>
            <View style={[commonStyles.containerRow]}>
                <View style={[commonStyles.cardComponent, commonStyles.center]}>
                    <Image
                        style={commonStyles.iconpic}
                        contentFit="cover"
                        source={require("../assets/components/call.png")}
                    />
                    <Text style={[commonStyles.textFont]}>Speed Dial</Text>
                </View>
                <View style={[commonStyles.cardComponent, commonStyles.center]}>
                    <Image
                        style={commonStyles.iconpic}
                        contentFit="cover"
                        source={require("../assets/components/chat.png")}
                    />
                    <Text style={[commonStyles.textFont]}>Speed Contact</Text>
                </View>
            </View>
            <View style={[commonStyles.containerRow, commonStyles.cardComponent]}>
                <Image
                    style={commonStyles.iconpic}
                    contentFit="cover"
                    source={require("../assets/components/location.png")}
                />
                <Text style={[commonStyles.textFont]}>Find me</Text>
            </View>
            <View style={[commonStyles.containerRow, commonStyles.cardComponent]}>
                <Image
                    style={commonStyles.iconpic}
                    contentFit="cover"
                    source={require("../assets/components/report.png")}
                />
                <Text style={[commonStyles.textFont]}>Check my Progress</Text>
            </View>
        </View>
    ) : (
        <View
            style={[
                commonStyles.rectanglePressableLayout,
                commonStyles.cardContainer,
                styles.patientDetails,
            ]}
        >
            <Text style={[commonStyles.textFont]}>You have no patients!!</Text>
        </View>
    );
};

const GuardianMainPage = () => {
    const navigation = useNavigation();
    const route = useRoute();

    const { userData } = route.params;
    const { role: userType, gender } = userData;

    const [profilepic, setProfilePic] = useState(null);
    const [patientCardData, setPatientCardData] = useState(null);

    const fetchPatientData = async () => {
        endpoint = "/patients";
        const response = await getfromBackend(endpoint, null);
        console.log(response);
        setPatientCardData(response);
    };

    useEffect(() => {
        console.log("Running command...");
        setProfilePic(profilePics[gender[0] + userType[0]]);
        fetchPatientData();
        console.log("Obtained data!!");
    }, []);

    return (
        <View style={[styles.guardianMainPage]}>
            <ScrollView style={styles.scrollView}>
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
                <Text style={[commonStyles.textFont, commonStyles.subheading]}>
                    My Patient
                </Text>
                <PatientCard data={patientCardData} />
                <Pressable
                    style={[
                        commonStyles.rectanglePressableLayout,
                        styles.lastComponent,
                        commonStyles.containerRow,
                        {width: "auto", justifyContent: "space-between"}
                    ]}
                    onPress={() => navigation.navigate("EnquiryChatBot", {
                        userType,
                        userData
                    })}
                >
                    <Text style={[commonStyles.textFont]}>Any doubts? Ask Mysteria!</Text>
                    <Image
                        style={styles.enquiryIcon}
                        contentFit="cover"
                        source={require("../assets/components/live-chat.png")}
                    />
                </Pressable>
            </ScrollView>
            <LowerStatusBar
                homePage="GuardianMainPage"
                userType={userType}
                mainPage={true}
                userData={userData}
                style={styles.statusBarStyle}
            />
        </View>
    );
};

export const styles = StyleSheet.create({
    statusBarStyle: {
        position: "absolute",
        borderRadius: 0,
        bottom: 0,
        left: 0,
        right: 0,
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
    patientpic: {
        width: 100,
        height: 100,
        borderRadius: 50,
    },
    patientDetails: {
        padding: 10,
        margin: 10,
        alignItems: "center",
        justifyContent: "center",
    },
    enquiryIcon: {
        width: 40,
        height: 40,
    },
    lastComponent: {
        marginBottom: 60,
    },
    scrollView: {
        flexGrow: 1,
    },
    guardianMainPage: {
        backgroundColor: Color.colorPaleturquoise,
        flex: 1,
        height: "100%",
        overflow: "hidden",
        paddingTop: Platform.OS == "android" ? StatusBar.currentHeight : 0,
    },
});

export default GuardianMainPage;
