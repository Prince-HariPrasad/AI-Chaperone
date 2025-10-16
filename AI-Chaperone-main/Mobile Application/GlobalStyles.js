import { StyleSheet } from "react-native";

/* fonts */
export const FontFamily = {
    interRegular: "Inter-Regular",
    inriaSansBold: "InriaSans-Bold",
    inriaSansRegular: "InriaSans-Regular",
    inriaSansLight: "InriaSans-Light",
    bodyRegular17: "SF Pro Text",
};
/* font sizes */
export const FontSize = {
    bodyRegular17_size: 17,
    size_smi: 13,
    size_15xl: 34,
    size_mini: 15,
    size_xl: 20,
    size_3xl: 22,
    size_13xl: 32,
    size_7xl: 26,
    size_11xl: 30,
};
/* Colors */
export const Color = {
    colorPaleturquoise: "#c7fcff",
    colorDarkgray: "#b2b2b2", //SignIn Button Color
    whiteCode: "#fff", //Code for White Color
    lightBlue: "#007aff",
    defaultTextColor: "rgba(60, 60, 67, 0.3)",
    blackCode: "#000",
    lightCyan: "#e1f8f7", //Common color for Views
    borderColor: "#85ccd5",
    iconColor: "#4eb1c2", //Color Cadet Blue
    colorDimgray: "#515959",
    dimWhite: "rgba(255, 255, 255, 0.7)",
    gradientStartColor: "#5dccfc",
    gradientEndColor: "rgba(93, 204, 252, 0)",
};
/* border radiuses */
export const Border = {
    br_31xl: 50,
    br_93xl_5: 113,
    br_sm: 14,
    br_6xl: 25,
    br_81xl: 100,
    br_11xs_3: 1,
    br_10xs_7: 3,
    br_3xs: 10,
    br_21xl: 40,
};

export const commonStyles = StyleSheet.create({
	rectanglePressableLayout: {
        borderColor: Color.borderColor,
        borderWidth: 1,
        borderStyle: "solid",
        borderRadius: Border.br_3xs,
        backgroundColor: Color.lightCyan,
        margin: 10,
        padding: 10,
        shadowOpacity: 1,
        elevation: 4,
        shadowRadius: 4,
        shadowOffset: {
            width: 0,
            height: 4,
        },
        shadowColor: "rgba(0, 0, 0, 0.25)",
    },
	Bar: {
        alignSelf: "center",
        alignItems: "center",
        justifyContent: "center",
        padding: 15,
        margin: 20,
        width: "60%",
        backgroundColor: Color.lightCyan,
        borderRadius: Border.br_21xl,
    },
    cardContainer: {
        padding: 10,
        margin: 20,
        borderRadius: 10,
        justifyContent: "center",
        alignItems: "center",
    },
	containerRow: {
        flexDirection: "row",
        justifyContent: "space-around",
        alignItems: "center",
        width: "100%",
        paddingHorizontal: 15,
    },
	cardComponent: {
        borderColor: Color.iconColor,
        borderWidth: 1,
        borderStyle: "solid",
        backgroundColor: Color.dimWhite,
        borderRadius: Border.br_3xs,
        margin: 10,
        padding: 10,
        justifyContent: "space-between",
    },
	textFont: {
        fontFamily: FontFamily.inriaSansRegular,
        fontSize: FontSize.size_xl,
        lineHeight: 30,
        color: Color.blackCode,
        letterSpacing: 0,
        width: "auto",
    },
	subheading: {
        width: "100%",
        textAlign: "left"
    },
	centerText: {
        textAlign: "center",
    },
	iconpic: {
        width: 50,
        height: 50,
    },
	center: {
        justifyContent: "center",
        alignItems: "center",
    },
});
