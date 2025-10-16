import { Audio } from "expo-av";
import { ToastAndroid } from "react-native";

import { getfromBackend, postToBackend, postAudioToBackend } from "../utils/BackendUtil";

export const audioConversation = async (uri, setSound, userData) => {
    const { org_id, user_id } = userData;
    try {
        const endpoint = "/talk/" + org_id + "_" + user_id + "?text_only=false";
        const response = await postAudioToBackend(endpoint, uri);

        if (response.ok) {
            console.log("Audio response arrived successfully!");
            const blob = await response.blob();
            const reader = new FileReader();
            reader.readAsDataURL(blob);
            reader.onloadend = async () => {
                const base64data = reader.result;
                console.log(base64data.length);
                console.log("Converting to Audio...");
                const { sound: audio } = await Audio.Sound.createAsync({
                    uri: base64data,
                });
                setSound(audio);
                console.log("Playing Audio...");
                await audio.playAsync();
            };

            const lastResponse = await fetchChatHistory(userData, true);
            return lastResponse["message"]["content"];
        } else {
            console.log("Error uploading audio:", response.status);
            rJSON = await response.json();
            console.log(rJSON);
            ToastAndroid.show(rJSON["error"], ToastAndroid.LONG);
            return ""
        }
    } catch (e) {
        console.log("Error!!:", e);
    }
};

export const fetchChatHistory = async (userData, last_response) => {
    const { org_id, user_id } = userData;
    const endpoint = "/chat/mysteria/" + org_id + "_" + user_id + "/history";
    const params = last_response != null ? { last_response: last_response } : null;

    const response = await getfromBackend(endpoint, params);
    return response
}

export const chatWithAgent = async (query, index, userData, agent) => {
    const { org_id, user_id } = userData;

    //Sending data to backend
    const endpoint = "/chat/"+agent+"/" + org_id + "_" + user_id;
    const data = {
        question: query,
    };
    const response = await postToBackend(endpoint, data);

    if (response && response["processed"]) {
        const newchat = {
            role: "chatbot",
            content: response.response,
            index: index + 1,
            key: index + 1,
        };

        return {
            processed: true,
            response: newchat,
        }
    }
    return {
        processed: false,
        response: {}
    };
    
}
