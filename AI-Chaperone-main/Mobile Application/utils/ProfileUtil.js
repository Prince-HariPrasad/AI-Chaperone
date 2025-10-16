import { ToastAndroid } from "react-native";
import { deleteInBackend, getfromBackend } from "./BackendUtil";

export const fetchProfileData = async () => {
    const endpoint = "/profile";
    const data = await getfromBackend(endpoint, null)
    // console.log("Data fetched:", data)
    console.log("Process ended!!");
    return data;
}

export const clearHistory = async (chat_id) => {
    const endpoint = "/chat/mysteria/"+chat_id+"/history";

    const response = await deleteInBackend(endpoint)
    if(response && response["processed"]){
        ToastAndroid.show("Chat History Deleted Successfully!!", ToastAndroid.LONG);
    } else {
        ToastAndroid.show("Something went wrong!! Try again!!", ToastAndroid.LONG);
    }
}

export const profilePics = {
    'MG': require("../assets/profilepic/Male Guardian.jpeg"),
    'FG': require("../assets/profilepic/Female Guardian.jpeg"),
    'MP': require("../assets/profilepic/Male Patient.jpeg"),
    'FP': require("../assets/profilepic/Female Patient.jpeg"),
    'MD': require("../assets/profilepic/Male Doctor.jpeg"),
    'FD': require("../assets/profilepic/Female Doctor.jpeg"),   
}