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
import LowerStatusBar from "../components/LowerStatusBar";
import { useNavigation, useRoute } from "@react-navigation/native";
import { Color, Border, FontFamily, FontSize } from "../GlobalStyles";
import UpperStatusBar from "../components/UpperStatusBar";

const ProfileElement = (props) => {
    return (
        <View style={styles.messageBoxLayout}>
            <View style={styles.leftLayout}>
                <Image
                    style={[
                        styles.userprofileblack,
                        styles.healthiconsuiLayout,
                    ]}
                    contentFit="cover"
                    source={require("../assets/icons/userprofileblack.png")}
                />
                <Text style={[styles.numberLayout, styles.messageText]}>
                    {props.number}
                </Text>
            </View>
            <Text style={[styles.lastSeenLayout, styles.messageText]}>
                {props.lastSent}
            </Text>
        </View>
    );
};

const messageData = [
    {
        id: 1,
        number: "1234567890",
        lastSeen: "41 min",
    },
    {
        id: 2,
        number: "1234567890",
        lastSeen: "1 hr",
    },
    {
        id: 3,
        number: "1234567890",
        lastSeen: "Yesterday",
    },
    {
        id: 4,
        number: "1234567890",
        lastSeen: "Sunday",
    },
];

const MessagePage = () => {
    const navigation = useNavigation();
    const route = useRoute();

    const { homePage, userData } = route.params;
    const { role: userType } = userData;

    return (
        <View style={styles.MessagePage}>
            <UpperStatusBar
                userType={userType}
                notMainPage={true}
                userData={userData}
            />
            <Text style={styles.messages}>MESSAGES</Text>
            <FlatList
                data={messageData}
                renderItem={({ item }) => (
                    <ProfileElement
                        number={item.number}
                        lastSent={item.lastSeen}
                    />
                )}
                keyExtractor={(item) => item.id}
                style={styles.messageDataBox}
            />
            <LowerStatusBar
                homePage={homePage}
                userType={userType}
                userData={userData}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    healthiconsuiLayout: {
        height: 48,
        width: 48,
        overflow: "hidden",
    },
    messages: {
        fontSize: FontSize.size_13xl,
        fontFamily: FontFamily.inriaSansRegular,
        color: Color.blackCode,
        lineHeight: 30,
        textAlign: "center",
        letterSpacing: 0,
        margin: 10,
    },
    messageDataBox: {
        marginTop: 10,
        marginHorizontal: 10,
    },
    messageBoxLayout: {
        height: 77,
        padding: 5,
        marginTop: 10,
        borderColor: Color.iconColor,
        borderRadius: Border.br_3xs,
        borderWidth: 1,
        borderStyle: "solid",
        backgroundColor: Color.lightCyan,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "stretch",
    },
    leftLayout: {
        flexDirection: "row",
    },
    messageText: {
        fontFamily: FontFamily.inriaSansLight,
        fontWeight: "300",
        lineHeight: 30,
        textAlign: "center",
        color: Color.blackCode,
        letterSpacing: 0,
    },
    numberLayout: {
        fontSize: FontSize.size_3xl,
        paddingLeft: 5,
    },
    lastSeenLayout: {
        fontSize: FontSize.size_mini,
        paddingRight: 10,
    },
    userprofileblack: {
        height: 48,
    },
    MessagePage: {
        backgroundColor: Color.colorPaleturquoise,
        flex: 1,
        height: 812,
        overflow: "hidden",
        width: "100%",
        paddingTop: Platform.OS == "android" ? StatusBar.currentHeight : 0,
    },
});

export default MessagePage;
