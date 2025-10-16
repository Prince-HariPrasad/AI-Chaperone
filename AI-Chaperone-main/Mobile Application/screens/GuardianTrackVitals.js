import * as React from "react";
import {
    StyleSheet,
    View,
    Text,
    Pressable,
    Platform,
    StatusBar,
    FlatList,
} from "react-native";
import { Image } from "expo-image";
import { useNavigation, useRoute } from "@react-navigation/native";
import { Color, Border, FontSize, FontFamily } from "../GlobalStyles";
import UpperStatusBar from "../components/UpperStatusBar";
import LowerStatusBar from "../components/LowerStatusBar";

const PatientVitalsCard = (props) => {
    return (
        <View style={styles.vitalsBox}>
            <View style={styles.vitalsBoxLeftSection}>
                <Image
                    style={[props.data.iconStyle]}
                    contentFit="cover"
                    source={props.data.icon}
                />
            </View>
            <View style={styles.vitalsBoxRightSection}>
                <Text style={styles.headingText}>{props.data.heading}</Text>
                <Text style={styles.valueText}>{props.data.value}</Text>
            </View>
        </View>
    );
};

const GuardianTrackVitals = () => {
    const navigation = useNavigation();

    const route = useRoute();
    const { userData } = route.params;
    const { role: userType } = userData;

    const VitalsData = [
        {
            id: 1,
            heading: "Blood Pressure",
            value: "140/90",
            icon: require("../assets/health/Blood_Pressure.png"),
            iconStyle: styles.bpIcon,
        },
        {
            id: 2,
            heading: "Glucose Level",
            value: "89-72",
            icon: require("../assets/health/glucoselevel.png"),
            iconStyle: styles.glucoseIcon,
        },
        {
            id: 3,
            heading: "Heart Rate",
            value: "95",
            icon: require("../assets/health/heart.png"),
            iconStyle: styles.heartIcon,
        },
        {
            id: 4,
            heading: "Steps",
            value: "12,456",
            icon: require("../assets/health/footsteps.png"),
            iconStyle: styles.footstepsIcon,
        },
    ];

    return (
        <View style={styles.guardianTrackVitals}>
            <UpperStatusBar userType={userType} userData={userData} />
            <View style={styles.guardianTrackVitalsChild}>
                <Text style={styles.vitals}>Vitals</Text>
            </View>
            <FlatList
                data={VitalsData}
                renderItem={({ item }) => <PatientVitalsCard data={item} />}
                keyExtractor={(item) => item.id}
                style={styles.vitalsInfo}
            />
            <LowerStatusBar
                homePage="GuardianMainPage"
                mainPage={true}
                userType={userType}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    vitalsInfo: {
        // width: "90%",
        // height: "70%",
        marginBottom: "20%",
        marginTop: 15,
        marginHorizontal: 10,
    },
    vitalsBox: {
        height: 105,
        marginTop: 5,
        marginBottom: 5,
        borderColor: Color.iconColor,
        borderRadius: Border.br_3xs,
        borderWidth: 1,
        borderStyle: "solid",
        backgroundColor: Color.lightCyan,
        flexDirection: "row",
    },
    vitalsBoxLeftSection: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    vitalsBoxRightSection: {
        flexDirection: "column",
        marginLeft: 10,
        flex: 3,
    },
    headingText: {
        color: "rgba(0, 0, 0, 0.64)",
        fontSize: FontSize.size_13xl,
        fontFamily: FontFamily.inriaSansRegular,
        textAlign: "left",
        letterSpacing: 0,
    },
    iconPosition: {
        maxHeight: "90%",
        maxWidth: "20%",
        overflow: "hidden",
    },
    valueText: {
        color: Color.blackCode,
        fontSize: FontSize.size_13xl,
        fontFamily: FontFamily.inriaSansRegular,
        textAlign: "left",
        letterSpacing: 0,
    },
    guardianTrackVitalsChild: {
        height: 61,
        marginHorizontal: 10,
        marginTop: 20,
        backgroundColor: Color.lightCyan,
        borderRadius: Border.br_21xl,
        alignItems: "center",
        justifyContent: "center",
    },
    vitals: {
        fontSize: 35,
        width: 100,
        height: 35,
        fontFamily: FontFamily.inriaSansRegular,
        lineHeight: 35,
        textAlign: "center",
        color: Color.blackCode,
        letterSpacing: 0,
    },
    heartIcon: {
        width: 55,
        height: 55,
    },
    bpIcon: {
        height: 100,
        width: 100,
    },
    glucoseIcon: {
        width: 60,
        height: 60,
    },
    footstepsIcon: {
        width: 60,
        height: 60,
    },
    guardianTrackVitals: {
        backgroundColor: Color.colorPaleturquoise,
        flex: 1,
        height: 812,
        overflow: "hidden",
        width: "100%",
        paddingTop: Platform.OS == "android" ? StatusBar.currentHeight : 0,
    },
});

export default GuardianTrackVitals;
