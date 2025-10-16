import { auth } from "../config/firebase";
import Constants from "expo-constants";

const sendToBackend = async(endpoint, args, isAudioRequest) => {
    const ipAddress = Constants.expoConfig.extra.serverIPAddress;
    const idToken = await auth.currentUser.getIdToken();

    console.log("isAudioRequest:", isAudioRequest)
    console.log("Endpoint obtained:", endpoint)

    if(args["headers"]){
        args["headers"] = {...args["headers"], 
            'Authorization': `Bearer ${idToken}`,
        }
    } else {
        args["headers"] = {
            'Authorization': `Bearer ${idToken}`,
        }
    }

    const responsedata = await fetch(
        ipAddress + endpoint,
        args
    ).then(
        response => {
            console.log("Data Obtained!!\nStatus:", response.status)
            return isAudioRequest ? response : response.json()
        }
    ).catch((error) => {
        console.error(error);
        return {}
    })
    return responsedata;
}

export const getfromBackend = async (endpoint, params) => {
    if(params != null && params != {}){
        endpoint += "?"
        Object.keys(params).forEach(key => {
            const value = params[key]
            console.log("Key:", key, ", Value:",  value)
            endpoint += key + "=" + value + "&";
        });
        endpoint = endpoint.substring(0, endpoint.length - 1)
    }

    const responsedata = await sendToBackend(endpoint, {
        method: "GET"
    }, false)
    return responsedata;
}

export const postToBackend = async (endpoint, body, isPutRequest) => {
    const responsedata = await sendToBackend(endpoint, {
        method: isPutRequest ? "PUT" : "POST",
        headers: {
            "Content-Type":"application/json",
        },
        body: JSON.stringify(body)
    }, false)
    return responsedata;
}

export const postAudioToBackend = async (endpoint, uri) => {
    const formData = new FormData();
    formData.append("audioFile", {
        uri,
        type: "audio/wav",
        name: "recording.wav",
    });
    const responsedata = await sendToBackend(endpoint, {
        method: "POST",
        body: formData
    }, true)
    return responsedata;
}

export const deleteInBackend = async (endpoint, params) => {
    if(params != null){
        endpoint += "?"
        Object.keys(params).forEach(key => {
            const value = params[key]
            console.log("Key:", key, ", Value:",  value)
            endpoint += key + "=" + value + "&";
        });
        endpoint = endpoint.substring(0, endpoint.length - 1)
    }

    const responsedata = await sendToBackend(endpoint, {
        method: "DELETE",
    }, false)
    return responsedata;
}