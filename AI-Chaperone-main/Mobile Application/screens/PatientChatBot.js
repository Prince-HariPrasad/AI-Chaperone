import React, { useState, useEffect, createRef } from "react";
import {
    StyleSheet,
    View,
    Text,
    Pressable,
    Platform,
    StatusBar,
    TextInput,
    KeyboardAvoidingView,
    ToastAndroid
} from "react-native";
import { Image } from "expo-image";
import { useNavigation, useRoute } from "@react-navigation/native";

import UpperStatusBar from "../components/UpperStatusBar.js";
import { Border, Color, FontSize, FontFamily } from "../GlobalStyles";
import ChatHistory from "../components/ChatHistory.js";
import { chatWithAgent, fetchChatHistory } from "../utils/ChatbotUtil.js";

const PatientChatBot = () => {
    const navigation = useNavigation();
    const route = useRoute();
    const { userData } = route.params;
    const { role: userType, organization: org_id, user_id } = userData;

    const [messages, setMessages] = useState([]);
    const [userMessage, setUserMessage] = useState("");
    const [index, setIndex] = useState(0);

    const textInputRef = createRef();

    const fetchHistory = async () => {
        const response = await fetchChatHistory({org_id, user_id});
        setMessages(response["history"]);
        setIndex(response["history"].length + 3);
    };

    const passRequest = async () => {
        //Obtaining User message
        const query = userMessage;
        setUserMessage("");
        textInputRef.current.clear()

        const newquestionchat = {
            role: "user",
            content: query,
            index,
            key: index,
        };
        setMessages((messages) => [...messages, newquestionchat]);
        
        const response = await chatWithAgent(query, index, { org_id: org_id, user_id: user_id }, "mysteria");

        //Handling Response
        if (response && response["processed"]) {
            const newchat = response["response"];
            setMessages((messages) => [...messages, newchat]);
            console.log("New Messages added!!");
            setIndex(index + 2);
        } else {
            ToastAndroid.show("Something went wrong!! Please try later!!", ToastAndroid.LONG)
        }
    };

    useEffect(() => {
        fetchHistory();
    }, []);

    return (
        <View style={styles.patientChatBot}>
            <UpperStatusBar
                userType={userType}
                notMainPage={true}
                userData={userData}
            />
            <View style={styles.historyView}>
                <ChatHistory
                    messages={messages}
                    style={styles.ChatHistoryPosition}
                />
            </View>
            <KeyboardAvoidingView
                style={styles.messageInput}
                behavior={Platform.OS === "ios" ? "padding" : "height"}
            >
                <TextInput
                    multiline
                    style={[styles.message, styles.TextBox]}
                    placeholder={"Message"}
                    onChangeText={setUserMessage}
                    ref={textInputRef}
                />
                <View style={styles.submitButton}>
                    <Image
                        style={styles.ellipseIcon}
                        contentFit="cover"
                        source={require("../assets/components/ellipse-11.png")}
                    />
                    <Pressable
                        style={styles.PressableMic}
                        onPress={passRequest}
                    >
                        {userMessage.length > 0 ? (
                            <Image
                                style={[styles.sendIcon, styles.iconLayout]}
                                contentFit="cover"
                                source={require("../assets/components/send-icon.png")}
                            />
                        ) : (
                            <Image
                                style={[styles.vectorIcon, styles.iconLayout]}
                                contentFit="cover"
                                source={require("../assets/components/mic.png")}
                            />
                        )}
                    </Pressable>
                </View>
            </KeyboardAvoidingView>
        </View>
    );
};

const styles = StyleSheet.create({
    historyView: {
        flex: 10,
        marginTop: 10,
    },
    ChatHistoryPosition: {
        width: "100%",
        height: "100%",
        flex: 1,
    },
    iconLayout: {
        maxHeight: "100%",
        maxWidth: "100%",
        overflow: "hidden",
    },
    messageInput: {
        marginHorizontal: 15,
        marginTop: 15,
        height: 60,
        maxHeight: 120,
        marginBottom: 10,
        paddingBottom: 10,
        alignContent: "center",
        display: "flex",
        flexDirection: "row",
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
    ellipseIcon: {
        width: 50,
        height: 50,
        zIndex: 0,
    },
    PressableMic: {
        width: 30,
        zIndex: 100,
        position: "absolute",
    },
    sendIcon: {
        height: 30,
    },
    vectorIcon: {
        height: 40,
    },
    patientChatBot: {
        backgroundColor: Color.colorPaleturquoise,
        flex: 1,
        overflow: "scroll",
        width: "100%",
        paddingTop: Platform.OS == "android" ? StatusBar.currentHeight : 0,
    },
});

export default PatientChatBot;
