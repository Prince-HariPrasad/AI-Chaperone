import { useState, useEffect } from "react";
import {
    StyleSheet,
    Text,
    View,
    Platform,
    StatusBar,
    Pressable,
    ToastAndroid,
    Alert,
} from "react-native";
import { Image } from "expo-image";
import { Audio } from "expo-av";
import { useNavigation, useRoute } from "@react-navigation/native";
import { Border, Color, FontSize, FontFamily, commonStyles } from "../GlobalStyles";

import { audioConversation } from "../utils/ChatbotUtil";
import { getMicrophonePermission } from "../utils/PermissionUtil";

const PatientVoiceChat = () => {
    const route = useRoute();
    const { userType, userData } = route.params;

    const [isRecording, setIsRecording] = useState(false);
    const [text, setText] = useState("");
    const [recording, setRecording] = useState();
    const [loading, setLoading] = useState(true);
    const [sound, setSound] = useState();

    const { organization: org_id, user_id } = userData;

    const recordingOptions = {
        android: {
            extension: ".wav",
            outPutFormat: Audio.AndroidOutputFormat.MPEG_4,
            androidEncoder: Audio.AndroidAudioEncoder.AAC,
            sampleRate: 44100,
            numberOfChannels: 2,
            bitRate: 128000,
        },
        ios: {
            extension: ".wav",
            audioQuality: Audio.IOSAudioQuality.HIGH,
            linearPCMBitDepth: 16,
            linearPCMIsBigEndian: false,
            linearPCMIsFloat: false,
            sampleRate: 44100,
            numberOfChannels: 2,
            bitRate: 128000,
        },
    };

    const startRecording = async () => {
        const hasPermission = await getMicrophonePermission();
        if (!hasPermission) return;
        try {
            await Audio.setAudioModeAsync({
                allowsRecordingIOS: true,
                playsInSilentModeIOS: true,
            });
            setIsRecording(true);
            const { recording } = await Audio.Recording.createAsync(
                recordingOptions
            );
            setRecording(recording);
        } catch (e) {
            console.log("Failed to Start Recording!!");
            Alert.alert("Error", "Failed to start Recording!!");
            console.log(e);
        }
    };

    const stopRecording = async () => {
        try {
            setIsRecording(false);
            setLoading(true);
            setText("...")
            await recording?.stopAndUnloadAsync();
            await Audio.setAudioModeAsync({
                allowsRecordingIOS: false,
                // playsInSilentModeIOS: false
            });

            const uri = recording?.getURI();
            console.log("URI: ", uri);

            //Send audio to backend
            const transcript = await audioConversation(uri, setSound, { org_id, user_id });
            setText(transcript);
        } catch (e) {
            console.log("Failed to stop Recording", error);
            Alert.alert("Error!", "Failed to stop Recording");
        }
    };

    useEffect(() => {
        return sound
            ? () => {
                  console.log("Response Audio played successfully!!!");
                  sound.unloadAsync();
              }
            : undefined;
    }, [sound]);

    return (
        <View style={styles.PatientVoiceChat}>
            <View style={[commonStyles.center]}>
                <Pressable
                    style={styles.hero}
                    onPress={isRecording ? stopRecording : startRecording}
                >
                    <Image
                        style={styles.darkBG}
                        contentFit="cover"
                        source={require("../assets/components/ellipse-4.png")}
                    />
                    <Image
                        style={styles.lightEllipse}
                        contentFit="cover"
                        source={require("../assets/components/ellipse-5.png")}
                    />
                    <Image
                        style={styles.mic2}
                        contentFit="cover"
                        source={require("../assets/components/mic2.png")}
                    />
                </Pressable>
                <Text style={[styles.text, commonStyles.rectanglePressableLayout, styles.textBG]}>
                    {isRecording ? "Recording" : "Voice Chat"}
                </Text>
            </View>
            {text && text.length > 0 && (<View style={[commonStyles.rectanglePressableLayout, {width: "95%"}]}>
                <Text style={[commonStyles.textFont, commonStyles.subheading]}>Chatbot</Text>
                <Text style={[commonStyles.textFont, styles.chatbotBox]}>{text}</Text>
            </View>)}
        </View>
    );
};

const styles = StyleSheet.create({
    chatbotBox: {
        backgroundColor: Color.dimWhite, 
        borderRadius: 10, 
        padding: 10
    },
    hero: {
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 20,
    },
    mic2: {
        width: 110,
        height: 110,
        position: "absolute",
        zIndex: 100,
    },
    darkBG: {
        width: 167,
        height: 167,
        zIndex: 10,
    },
    lightEllipse: {
        width: 150,
        height: 150,
        position: "absolute",
        zIndex: 50,
    },
    text: {
        fontFamily: FontFamily.inriaSansRegular,
        fontSize: FontSize.size_xl,
        color: Color.blackCode,
    },
    textBG: {
        borderColor: Color.iconColor,
        borderWidth: 0,
    },
    PatientVoiceChat: {
        backgroundColor: Color.colorPaleturquoise,
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        height: "100%",
        overflow: "hidden",
        paddingTop: Platform.OS == "android" ? StatusBar.currentHeight : 0,
    },
});

export default PatientVoiceChat;
