import React, { useState, useEffect, createRef } from "react";
import {
    StyleSheet,
    View,
    Text,
    Pressable,
    Platform,
    StatusBar,
    Dimensions,
    TextInput,
    KeyboardAvoidingView,
    ToastAndroid,
    ScrollView,
} from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";
import { Color, FontFamily, FontSize, commonStyles } from "../GlobalStyles";
import { LinearGradient } from "expo-linear-gradient";

import { Messages } from "../components/ChatHistory";
import { Image } from "expo-image";
import { postToBackend } from "../utils/BackendUtil";
import { chatWithAgent } from "../utils/ChatbotUtil";

const EnquiryChatBot = () => {
    const navigation = useNavigation();
    const route = useRoute();
    const { userData } = route.params;
    const { role: userType, organization: org_id, user_id } = userData;

    const [query, setQuery] = useState("");
    const [history, setHistory] = useState([]);
    const textInputRef = createRef();

    const askQuestion = async () => {
        const question = query;
        setQuery("");
        textInputRef.current.clear();

        const userQuery = {
            role: "user",
            content: query,
            index: 1,
            key: 1,
        };
        setHistory((messages) => [...messages, userQuery]);

        const response = await chatWithAgent(question, 1, { org_id, user_id }, "enquiry");
        if (response && response["processed"]) {
            const chatbotResponse = response["response"];
            setHistory((messages) => [...messages, chatbotResponse]);
            console.log("New Messages added!!");
        } else {
            ToastAndroid.show(
                "Something went wrong!! Please wait...",
                ToastAndroid.LONG
            );
        }
    };

    return (
        <LinearGradient
            style={[styles.enquiryChatBot]}
            locations={[0, 1]}
            colors={[Color.gradientStartColor, Color.gradientEndColor]}
        >
            <View style={[styles.header]}>
                <Text style={[commonStyles.textFont, styles.headingFont]}>
                    Mysteria
                </Text>
            </View>
            <ScrollView>
                {history.map((element, index) => {
                    return <Messages message={element} key={index} />;
                })}
            </ScrollView>
            {history.length == 0 ? (
                <KeyboardAvoidingView
                    style={styles.messageInput}
                    behavior={Platform.OS === "ios" ? "padding" : "height"}
                >
                    <TextInput
                        multiline
                        style={[styles.message, styles.TextBox]}
                        placeholder={"Ask your Question"}
                        onChangeText={setQuery}
                        ref={textInputRef}
                    />
                    <View style={styles.submitButton}>
                        <Pressable
                            style={styles.pressableSend}
                            onPress={askQuestion}
                        >
                            <Image
                                style={[styles.askIcon, styles.iconLayout]}
                                contentFit="cover"
                                source={require("../assets/components/ask.png")}
                            />
                        </Pressable>
                    </View>
                </KeyboardAvoidingView>
            ) : (
                <Pressable
                    style={[styles.messageInput, styles.askAgainBox]}
                    onPress={() => setHistory([])}
                >
                    <Image
                        source={require("../assets/components/plus.png")}
                        contentFit="cover"
                        style={[styles.plusIcon, styles.iconLayout]}
                    />
                    <Text style={commonStyles.textFont}>Ask Again</Text>
                </Pressable>
            )}
        </LinearGradient>
    );
};

const styles = StyleSheet.create({
    messageInput: {
        marginHorizontal: 15,
        marginTop: 15,
        height: 60,
        maxHeight: 120,
        marginBottom: 10,
        paddingBottom: 10,
        alignItems: "center",
        display: "flex",
        flexDirection: "row",
    },
    askAgainBox: {
        backgroundColor: Color.colorPaleturquoise,
        justifyContent: "center",
        height: "auto",
        maxHeight: "6%",
        padding: 5,
        borderRadius: 20,
    },
    TextBox: {
        borderRadius: 30,
        flex: 5,
        padding: 15,
        borderWidth: 1,
        borderStyle: "solid",
        borderColor: Color.iconColor,
        height: "auto",
        backgroundColor: Color.lightCyan,
        alignSelf: "flex-start",
    },
    message: {
        fontSize: 16,
        fontFamily: FontFamily.inriaSansRegular,
        color: "#797986",
        height: "auto",
        textAlign: "left",
        letterSpacing: 0,
        textAlignVertical: "top",
    },
    submitButton: {
        maxHeight: "100%",
        maxWidth: "100%",
        marginLeft: "auto",
        alignItems: "center",
        justifyContent: "center",
        flex: 1,
    },
    pressableSend: {
        width: 55,
        borderRadius: "50%",
    },
    askIcon: {
        height: 55,
    },
    plusIcon: { 
        width: 20, 
        height: 20, 
        marginRight: 20 
    },
    iconLayout: {
        maxHeight: "100%",
        maxWidth: "100%",
        overflow: "hidden",
    },
    headingFont: {
        fontSize: FontSize.size_13xl,
    },
    header: {
        justifyContent: "center",
        alignItems: "center",
        margin: 10,
        paddingVertical: 20,
        borderBottomColor: Color.colorDarkgray,
        borderBottomWidth: 1,
    },
    enquiryChatBot: {
        flex: 1,
        overflow: "scroll",
        width: "100%",
        paddingTop: Platform.OS == "android" ? StatusBar.currentHeight : 0,
    },
});

export default EnquiryChatBot;
