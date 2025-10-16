import * as React from "react";
import {
    StyleSheet,
    Text,
    View,
    Platform,
    StatusBar,
    Pressable,
    TouchableOpacity,
    ToastAndroid,
    Image,
    ScrollView,
    Alert,
} from "react-native";
import { Color, Border, FontSize, FontFamily, commonStyles } from "../GlobalStyles";

import UpperStatusBar from "../components/UpperStatusBar";
import { useRoute } from "@react-navigation/core";
import LowerStatusBar from "../components/LowerStatusBar";

import { logoutUser } from "../utils/LoginUtil";
import {
    fetchProfileData,
    clearHistory,
    profilePics,
} from "../utils/ProfileUtil";

const ProfilePage = () => {
    const route = useRoute();

    const { userData } = route.params;
    const { role: userType, gender, organization: org_id, user_id } = userData;

    const [profilepic, setProfilePic] = React.useState(null);
    const [profileData, setProfileData] = React.useState({});

    const chat_id = org_id + "_" + user_id;

    const fetchData = async () => {
        data = await fetchProfileData();
        setProfileData(data);
        // console.log("Data fetched successfully!!");
    };

    React.useEffect(() => {
        setProfilePic(profilePics[gender[0] + userType[0]]);
        fetchData();
    }, []);

    return (
        <View style={styles.profilePage}>
            <ScrollView style={styles.scrollView}>
                <UpperStatusBar userType={userType} userData={userData} />
                <View style={styles.whiteContainer}>
                    <Image
                        style={[styles.profilepic, styles.innerChild]}
                        contentFit="cover"
                        source={profilepic}
                    />
                    <Text style={[styles.text, styles.innerChild]}>
                        {profileData["name"]}
                    </Text>
                    <Text style={[styles.text, styles.innerChild]}>
                        {profileData["role"]}
                    </Text>
                    <Text style={[styles.text, styles.innerChild]}>
                        User ID: {profileData["user_id"]}
                    </Text>
                    <TouchableOpacity
                        onPress={() => logoutUser(null)}
                        style={[styles.button, styles.innerChild]}
                    >
                        <Text style={styles.text}>Sign Out</Text>
                    </TouchableOpacity>
                </View>
                {userType === "Patient" ? (
                    <View style={styles.whiteContainer}>
                        <Text
                            style={[
                                styles.text,
                                commonStyles.subheading,
                                styles.innerChild,
                            ]}
                        >
                            Details
                        </Text>
                        <View style={[commonStyles.containerRow, styles.containerRow, styles.innerChild]}>
                            <Text style={[styles.text]}>Organization:</Text>
                            <Text style={[styles.text]}>
                                {profileData["org_name"]}
                            </Text>
                        </View>
                        <View style={[commonStyles.containerRow, styles.containerRow, styles.innerChild]}>
                            <Text style={[styles.text]}>Doctor:</Text>
                            <Text style={[styles.text]}>
                                {profileData["doctor_name"]}
                            </Text>
                        </View>
                        <View style={[commonStyles.containerRow, styles.containerRow, styles.innerChild]}>
                            <Text style={[styles.text]}>Guardian:</Text>
                            <Text style={[styles.text]}>
                                {profileData["guardian_name"]}
                            </Text>
                        </View>
                    </View>
                ) : (
                    <View style={[styles.whiteContainer]}>
                        <Text
                            style={[
                                styles.text,
                                commonStyles.subheading,
                                styles.innerChild,
                            ]}
                        >
                            Organization
                        </Text>
                        <View style={[commonStyles.containerRow, styles.containerRow, styles.innerChild]}>
                            <Text style={[styles.text]}>Organization:</Text>
                            <Text style={[styles.text]}>
                                {profileData["org_name"]}
                            </Text>
                        </View>
                        <View style={[commonStyles.containerRow, styles.containerRow, styles.innerChild]}>
                            <Text style={[styles.text]}>Reporting To:</Text>
                            <Text style={[styles.text]}>
                                {profileData["reporting_to"]}
                            </Text>
                        </View>
                        <View style={[commonStyles.containerRow, styles.containerRow, styles.innerChild]}>
                            <Text style={[styles.text]}>Org. Plan:</Text>
                            <Text style={[styles.text]}>
                                {(profileData["plan"] &&
                                    profileData["plan"]["name"]) ||
                                    "null"}
                            </Text>
                        </View>
                    </View>
                )}
                <View style={[styles.whiteContainer]}>
                    <Text
                        style={[
                            styles.text,
                            commonStyles.subheading,
                            styles.innerChild,
                        ]}
                    >
                        User Details
                    </Text>
                    <View style={[commonStyles.containerRow, styles.containerRow, styles.innerChild]}>
                        <Text style={[styles.text]}>Age:</Text>
                        <Text style={[styles.text]}>{profileData["age"]}</Text>
                    </View>
                    <View style={[commonStyles.containerRow, styles.containerRow, styles.innerChild]}>
                        <Text style={[styles.text]}>Email:</Text>
                        <Text style={[styles.text]}>
                            {profileData["email"]}
                        </Text>
                    </View>
                    <View style={[commonStyles.containerRow, styles.containerRow, styles.innerChild]}>
                        <Text style={[styles.text]}>Username:</Text>
                        <Text style={[styles.text]}>
                            {profileData["username"]}
                        </Text>
                    </View>
                </View>
                {userType === "Patient" ? (
                    <View>
                        <Text style={[styles.text, commonStyles.subheading]}>
                            Chat
                        </Text>
                        <View style={styles.divider} />
                        <View style={styles.buttonContainer}>
                            <TouchableOpacity
                                onPress={async () => await clearHistory(chat_id)}
                                style={styles.button}
                            >
                                <Text style={styles.text}>Clear History</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                ) : null}
                <View style={[styles.whiteContainer, { marginBottom: 100 }]}>
                    <Text
                        style={[
                            styles.text,
                            commonStyles.subheading,
                            styles.innerChild,
                        ]}
                    >
                        Plan Details
                    </Text>
                    <View style={[commonStyles.containerRow, styles.containerRow, styles.innerChild]}>
                        <Text style={[styles.text]}>Plan Type:</Text>
                        <Text style={[styles.text]}>
                            {profileData["plan"] && profileData["plan"]["type"]}
                        </Text>
                    </View>
                    <View style={[commonStyles.containerRow, styles.containerRow, styles.innerChild]}>
                        <Text style={[styles.text]}>Valid till:</Text>
                        <Text style={[styles.text]}>
                            {profileData["plan"] &&
                                profileData["plan"]["validity_days"]}{" "}
                            days
                        </Text>
                    </View>
                    <TouchableOpacity
                        onPress={() => {
                            Alert.alert("Test", "Testing...");
                        }}
                        style={[styles.button, styles.innerChild]}
                    >
                        <Text style={styles.text}>Upgrade</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
            <LowerStatusBar
                mainPage={true}
                userType={userType}
                homePage="DoctorHomePage"
                userData={userData}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    divider: {
        height: 1,
        backgroundColor: Color.iconColor,
        marginVertical: 10,
    },
    innerChild: {
        marginBottom: 10,
    },
    whiteContainer: {
        backgroundColor: Color.dimWhite,
        padding: 10,
        margin: 20,
        borderRadius: 10,
        justifyContent: "center",
        alignItems: "center",
    },
    containerRow: {
        justifyContent: "space-between",
    },
    profilepic: {
        width: 150,
        height: 150,
        borderRadius: 50,
    },
    buttonContainer: {
        flex: 1,
        justifyContent: "flex-start",
        alignItems: "center",
    },
    scrollView: {
        flexGrow: 1,
    },
    button: {
        backgroundColor: Color.lightCyan,
        borderColor: Color.iconColor,
        borderRadius: Border.br_3xs,
        borderWidth: 1,
        borderStyle: "solid",
        justifyContent: "center",
        padding: 15,
        marginBottom: 10,
    },
    text: {
        fontFamily: FontFamily.inriaSansRegular,
        fontSize: FontSize.size_xl,
        color: Color.blackCode,
    },
    profilePage: {
        backgroundColor: Color.colorPaleturquoise,
        flex: 1,
        height: 812,
        width: "100%",
        overflow: "hidden",
        paddingTop: Platform.OS == "android" ? StatusBar.currentHeight : 0,
    },
});

export default ProfilePage;
