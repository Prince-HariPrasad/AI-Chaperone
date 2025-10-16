import { Alert, Pressable, ToastAndroid, View } from "react-native";

import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../config/firebase";
import Constants from "expo-constants";

export const loginUser = async (email, password, role) => {
    const ipAddress = Constants.expoConfig.extra.serverIPAddress;
    const url = ipAddress + "/validate-user";

    // Validate User Role with Backend
    console.log("URL: " + url + "\nValidating user...");

    const data = {
        email: email,
        role: role,
    };

    response = await fetch(url, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
        },
        body: JSON.stringify(data),
    });
    console.log("Response arrived!!");
    console.log("Status", response.status);
    finaldata = await response.json();

    if (response.status == 400 || response.status == 406) {
        Alert.alert(finaldata.title, finaldata.message);
        return;
    }

    console.log("Logging in...");
    signInWithEmailAndPassword(auth, email, password)
        .then(() => {
            console.log("Login Success!!");
        })
        .catch((error) => {
            //In case of error, Check for code and generate an error message.
            if (error.code === "auth/invalid-credential") {
                message = "Invalid Credentials provided. Please try again.";
            }
            ToastAndroid.show(message, ToastAndroid.LONG);
        });
};

export const logoutUser = (setLogout) => {
    if (setLogout != null) {
        setLogout(true);
    }
    Alert.alert("Logging out", "Are you sure you want to logout?", [
        {
            text: "Cancel",
            style: "cancel",
        },
        {
            text: "Logout",
            onPress: () => {
                console.log("Logging out...");
                auth.signOut()
                    .then(() => {
                        console.log("User Logged out successfully!");
                        ToastAndroid.show(
                            "Logged out successfully!!",
                            ToastAndroid.LONG
                        );
                    })
                    .catch(() => {
                        console.log("Something wrong happened!");
                        ToastAndroid.show(
                            "Something went wrong! Please try again later.",
                            ToastAndroid.LONG
                        );
                    });
            },
        },
    ]);
};

export const registerUser = async (data) => {
    const ipAddress = Constants.expoConfig.extra.serverIPAddress;
    const url = ipAddress + "/register";

    const { email, password } = data

    response = await fetch(url, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
        },
        body: JSON.stringify(data),
    });

    console.log("Status", response.status);
    const finaldata = await response.json();
    console.log("Data Parsed!!");
    
    if (response.status == 500) {
        Alert.alert(finaldata.title, finaldata.message);
        return;
    }

    if(finaldata["proceedWithLogin"]){
        console.log("Registered Successfully!!");
        signInWithEmailAndPassword(auth, email, password)
        .then(() => {
            console.log("Login Success!!");
        })
        .catch((error) => {
            //In case of error, Check for code and generate an error message.
            if (error.code === "auth/invalid-credential") {
                message = "Invalid Credentials provided. Please try again.";
            }
            ToastAndroid.show(message, ToastAndroid.LONG);
        });
    }
}