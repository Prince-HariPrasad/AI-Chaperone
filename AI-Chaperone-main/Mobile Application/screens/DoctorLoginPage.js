import { useState } from "react";
import {
    Text,
    StyleSheet,
    View,
    Pressable,
    Platform,
    StatusBar,
    Alert,
    TextInput,
} from "react-native";
import { Image } from "expo-image";
import { useNavigation } from "@react-navigation/native";
import { Color, FontFamily, FontSize, Border } from "../GlobalStyles";
import { loginUser } from "../utils/LoginUtil";

const DoctorLoginPage = () => {
    const navigation = useNavigation();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const role = "Doctor";

    const loginDoctor = async () => {
        if (email !== "" && password !== "") {
            console.log("Logging user in...");
            await loginUser(email, password, role);
        }
    };

    return (
        <View style={styles.doctorLoginPage}>
            <Pressable
                style={styles.vector}
                onPress={() => navigation.goBack()}
            >
                <Image
                    style={styles.icon}
                    contentFit="cover"
                    source={require("../assets/components/backarrow.png")}
                />
            </Pressable>
            <View style={styles.logo}>
                <Image
                    style={styles.doctorLoginPageItem}
                    contentFit="cover"
                    source={require("../assets/components/ellipse-1.png")}
                />
                <Image
                    style={styles.logobig}
                    contentFit="cover"
                    source={require("../assets/logo/AI Chaperone - Logo Short.jpg")}
                />
            </View>
            <View style={styles.loginTitle}>
                <Text style={styles.title}>Login</Text>
                <Image
                    style={styles.doctoriconIcon}
                    contentFit="cover"
                    source={require("../assets/icons/doctoricon.png")}
                />
            </View>
            <Text style={[styles.signInTo, styles.signLayout]}>
                Sign in to continue
            </Text>
            <View style={styles.InputView}>
                <View style={styles.InputStyle}>
                    <TextInput
                        style={styles.text}
                        placeholder="Email"
                        autoCapitalize="none"
                        keyboardType="email-address"
                        textContentType="emailAddress"
                        value={email}
                        onChangeText={(text) => setEmail(text)}
                        placeholderTextColor="rgba(60, 60, 67, 0.3)"
                    />
                </View>
                <View style={[styles.InputStyle, styles.PasswordStyle]}>
                    <TextInput
                        style={styles.text}
                        placeholder="Password"
                        autoCapitalize="none"
                        autoCorrect={false}
                        secureTextEntry={true}
                        textContentType="password"
                        value={password}
                        onChangeText={(text) => setPassword(text)}
                        placeholderTextColor="rgba(60, 60, 67, 0.3)"
                    />
                    <Text style={styles.link}>Forgot password?</Text>
                </View>
            </View>
            <Pressable
                style={styles.button}
                onPress={async () => await loginDoctor()}
            >
                <Text style={[styles.signIn, styles.signLayout]}>Sign In</Text>
            </Pressable>
        </View>
    );
};

export const styles = StyleSheet.create({
    icon: {
        borderRadius: Border.br_31xl,
        height: "100%",
        width: "100%",
    },
    vector: {
        top: 44,
        width: 20,
        height: 15,
        left: 16,
    },
    logo: {
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        margin: 20,
    },
    doctorLoginPageItem: {
        width: 48,
        height: 51,
        zIndex: 0,
        position: "absolute",
    },
    logobig: {
        borderRadius: Border.br_93xl_5,
        width: 42,
        height: 45,
        zIndex: 100,
    },
    loginTitle: {
        display: "flex",
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 10,
    },
    doctoriconIcon: {
        width: 45,
        height: 45,
        marginLeft: 10,
    },
    title: {
        fontSize: FontSize.size_15xl,
        lineHeight: 41,
        color: Color.blackCode,
        width: "auto",
        fontFamily: FontFamily.inriaSansBold,
        fontWeight: "700",
        letterSpacing: 0,
    },
    InputView: {
        marginTop: 60,
        marginBottom: 20,
        paddingLeft: 3,
        paddingRight: 3,
    },
    InputStyle: {
        shadowColor: "rgba(0, 0, 0, 0.25)",
        shadowOffset: {
            width: 0,
            height: 4,
        },
        shadowRadius: 4,
        elevation: 4,
        shadowOpacity: 1,
        borderRadius: Border.br_6xl,
        borderStyle: "solid",
        borderColor: Color.lightBlue,
        borderWidth: 1,
        height: 67,
        backgroundColor: Color.whiteCode,
        overflow: "hidden",
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 10,
    },
    PasswordStyle: {
        justifyContent: "space-between",
    },
    text: {
        marginLeft: 10,
        fontSize: FontSize.bodyRegular17_size,
        letterSpacing: 0,
        lineHeight: 18,
        fontFamily: FontFamily.inriaSansRegular,
        color: Color.defaultTextColor,
        textAlign: "left",
        width: "auto",
        marginRight: 10,
    },
    link: {
        fontSize: FontSize.size_smi,
        lineHeight: 18,
        color: Color.lightBlue,
        textAlign: "right",
        fontFamily: FontFamily.inriaSansBold,
        fontWeight: "700",
        letterSpacing: 0,
        marginRight: 10,
    },
    signInTo: {
        fontFamily: FontFamily.interRegular,
        color: Color.colorDarkgray,
        height: 38,
        textAlign: "center",
    },
    button: {
        position: "absolute",
        bottom: 30,
        width: "100%",
        padding: 10,
    },
    signIn: {
        marginTop: 10,
        justifyContent: "center",
        textAlignVertical: "center",
        color: Color.whiteCode,
        textAlign: "center",
        fontFamily: FontFamily.inriaSansBold,
        fontWeight: "700",
        borderRadius: Border.br_sm,
        backgroundColor: Color.lightBlue,
        lineHeight: 30,
        fontSize: FontSize.bodyRegular17_size,
        letterSpacing: 0,
        height: 50,
    },
    doctorLoginPage: {
        flex: 1,
        height: 812,
        overflow: "hidden",
        width: "100%",
        backgroundColor: Color.colorPaleturquoise,
        paddingTop: Platform.OS == "android" ? StatusBar.currentHeight : 0,
    },
});

export default DoctorLoginPage;
