import { Audio } from "expo-av";
import { Alert } from "react-native";

export const getMicrophonePermission = async () => {
    try {
        const { granted } = await Audio.requestPermissionsAsync();
        if (!granted) {
            Alert.alert("Permission", "Grant Permission to access Microphone");
            return false;
        }
        return true;
    } catch (e) {
        console.log(e);
        return false;
    }
};
