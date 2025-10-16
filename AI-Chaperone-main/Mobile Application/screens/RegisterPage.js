import {
    View,
    StyleSheet,
    Platform,
    StatusBar,
    Image,
    Text,
    TextInput,
    Pressable,
    Alert,
    ScrollView,
} from "react-native";
import { useState } from "react";
import { Color, Border, FontSize, FontFamily, commonStyles } from "../GlobalStyles";
import { useNavigation } from "@react-navigation/core";

import PersonalInfo from "../components/register/PersonalInfo";
import PatientType from "../components/register/PatientType";
import PlanType from "../components/register/PlanType";
import AccountRegistration from "../components/register/AccountRegistration";

import { registerUser } from "../utils/LoginUtil";

const RegisterPage = () => {
    const navigation = useNavigation();
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({});

    const moveNextStep = (data, step) => {
        setFormData({ ...formData, ...data });
        console.log({ ...formData, ...data });
        setStep(step);
    };

    const submitFn = async (data) => {
        const finalData = { ...formData, ...data };
        setFormData(finalData);
        console.log(finalData);
        await registerUser(finalData);
    };

    return (
        <ScrollView style={styles.RegisterPage}>
            <View style={styles.mainLogo}>
                <Image
                    style={styles.logobg}
                    contentFit="cover"
                    source={require("../assets/components/ellipse-12.png")}
                />
                <Image
                    style={styles.logobig}
                    contentFit="cover"
                    source={require("../assets/logo/logobig.png")}
                />
            </View>
            <View style={commonStyles.Bar}>
                <Text style={styles.aiChaperone}>AI CHAPERONE</Text>
            </View>
            <Text style={styles.register}>Registration</Text>
            <View style={styles.formView}>
                {step === 1 && <PersonalInfo nextFn={moveNextStep} />}
                {step === 2 && (
                    <PatientType nextFn={moveNextStep} goBack={setStep} />
                )}
                {step === 3 && (
                    <PlanType nextFn={moveNextStep} goBack={setStep} />
                )}
                {step === 4 && (
                    <AccountRegistration nextFn={submitFn} goBack={setStep} />
                )}
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    mainLogo: {
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        marginTop: 20,
    },
    logobg: {
        width: 120,
        height: 120,
        zIndex: 0,
    },
    logobig: {
        borderRadius: Border.br_93xl_5,
        width: 105,
        height: 106,
        zIndex: 100,
        position: "absolute",
    },
    aiChaperone: {
        fontSize: FontSize.size_11xl,
        fontFamily: FontFamily.inriaSansRegular,
        lineHeight: 30,
        color: Color.blackCode,
        letterSpacing: 0,
    },
    register: {
        fontSize: 33,
        lineHeight: 41,
        marginBottom: 20,
        textAlign: "center",
        color: Color.blackCode,
        letterSpacing: 0,
        fontFamily: FontFamily.inriaSansBold,
        fontWeight: "700",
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
        marginHorizontal: 10,
    },
    text: {
        marginLeft: 10,
        fontSize: FontSize.bodyRegular17_size,
        letterSpacing: 0,
        lineHeight: 18,
        fontFamily: FontFamily.inriaSansRegular,
        color: Color.defaultTextColor,
        textAlign: "left",
        flex: 1,
        marginRight: 10,
    },
    button: {
        width: "100%",
        padding: 10,
        marginBottom: 30,
    },
    buttonText: {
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
    formView: {
        margin: 10,
        padding: 10,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: Color.dimWhite,
    },
    RegisterPage: {
        backgroundColor: Color.colorPaleturquoise,
        flex: 1,
        height: 812,
        overflow: "hidden",
        width: "100%",
        paddingTop: Platform.OS == "android" ? StatusBar.currentHeight : 0,
    },
});

export default RegisterPage;
