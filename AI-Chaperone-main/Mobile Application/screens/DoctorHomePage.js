import * as React from "react";
import {
    StyleSheet,
    View,
    Text,
    Pressable,
    ScrollView,
    Platform,
    StatusBar,
} from "react-native";
import { Image } from "expo-image";
import { useNavigation, useRoute } from "@react-navigation/native";
import { Color, Border, commonStyles } from "../GlobalStyles";

import LowerStatusBar from "../components/LowerStatusBar";
import UpperStatusBar from "../components/UpperStatusBar";

import { profilePics } from "../utils/ProfileUtil";

const PMSComponent = (props) => {
    const patientData = {
        name: "Roshith P B",
        age: 20,
        job: "IDK",
        disease_stage: "Early",
        user_id: 10001
    };
    const navigation = props.navigation;

    return (
        // patientData && patientData.length > 0 ?
        <View
            style={[
                commonStyles.rectanglePressableLayout,
                commonStyles.cardContainer,
                styles.patientDetails,
            ]}
        >
            <View style={[commonStyles.containerRow]}>
                <Pressable
                    style={styles.patientCard}
                    onPress={() => {
                        navigation.navigate("PatientOverviewPage", {
                            patientData,
                        });
                    }}
                >
                    <Image
                        style={styles.patientpic}
                        contentFit="cover"
                        source={profilePics["MP"]}
                    />
                    <Text style={[commonStyles.textFont, { marginTop: 10 }]}>
                        Name
                    </Text>
                    <Text style={[commonStyles.textFont]}>Age</Text>
                    <Text style={[commonStyles.textFont]}>Stage</Text>
                </Pressable>
                <View style={styles.patientCard}>
                    <Image
                        style={styles.patientpic}
                        contentFit="cover"
                        source={profilePics["MP"]}
                    />
                    <Text style={[commonStyles.textFont, { marginTop: 10 }]}>
                        Name
                    </Text>
                    <Text style={[commonStyles.textFont]}>Age</Text>
                    <Text style={[commonStyles.textFont]}>Stage</Text>
                </View>
            </View>
        </View>
        // :
        // <View style={[commonStyles.rectanglePressableLayout, commonStyles.cardContainer, styles.patientDetails]}>
        // 	<Text style={[commonStyles.textFont]}>You have no patients!!</Text>
        // </View>
    );
};

const DoctorHomePage = () => {
    const navigation = useNavigation();
    const route = useRoute();

    const { userData } = route.params;
    const { role: userType, gender } = userData;
    // console.log(userType);

    const [profilepic, setProfilePic] = React.useState(null);

    React.useEffect(() => {
        console.log("Running command...");
        setProfilePic(profilePics[gender[0] + userType[0]]);
        console.log("Obtained data!!");
    }, []);

    return (
        <View style={[styles.doctorHomePage]}>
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
                    Your Patients
                </Text>
                <PMSComponent navigation={navigation} />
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
    patientCard: {
        borderColor: Color.iconColor,
        borderWidth: 1,
        borderStyle: "solid",
        backgroundColor: Color.dimWhite,
        borderRadius: Border.br_3xs,
        padding: 15,
        width: "auto",
        alignItems: "center",
    },
    patientDetails: {
        padding: 10,
        margin: 10,
        alignItems: "center",
        justifyContent: "center",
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
    scrollView: {
        flexGrow: 1,
    },
    doctorHomePage: {
        backgroundColor: Color.colorPaleturquoise,
        flex: 1,
        height: "100%",
        width: "100%",
        overflow: "hidden",
        paddingTop: Platform.OS == "android" ? StatusBar.currentHeight : 0,
    },
});

export default DoctorHomePage;
