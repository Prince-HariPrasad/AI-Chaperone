import { useRef, useEffect } from "react";
import { StyleSheet, View, Text } from "react-native";
import { Image } from "expo-image";
import { Color, FontSize, FontFamily, Border } from "../GlobalStyles";
import { KeyboardAwareFlatList } from "react-native-keyboard-aware-scroll-view";

const UserMsg = (props) => {
    return (
        <View style={[styles.UserMsg, props.style?props.style:{}]}>
            <View style={styles.logoContainer}>
                <Image
                    style={styles.userEllipseLayout}
                    contentFit="cover"
                    source={require("../assets/components/ellipse-6.png")}
                />
                <Image
                    style={styles.ProfileLayout}
                    contentFit="cover"
                    source={require("../assets/icons/userprofile.png")}
                />
            </View>
            <Text style={[styles.UserTextBox, styles.UserMsgPosition, styles.rectangleLayout]}>
                {props.text}
            </Text>
        </View>
    )
}

const ChatbotMsg = (props) => {
    // console.log("Loading: ",props.isLoading)
    return (
        <View style={[styles.ChatbotMsg]}>
            <View style={[styles.logoContainer, styles.ChatbotLogo]}>
                <Image
                    style={styles.chatbotEllipseLayout}
                    contentFit="cover"
                    source={require("../assets/components/ellipse-1.png")}
                />
                <Image
                    style={styles.LogoLayout}
                    contentFit="cover"
                    source={require("../assets/logo/logo.png")}
                />
            </View>
            <Text style={[styles.ChatbotTextBox, styles.ChatbotMsgPosition, styles.rectangleLayout]} 
                // onLayout={handleLayout}
            >
                {props.text}
            </Text>
        </View>
    )
}


export const Messages = ({ message }) => {
    if(message.role=="user"){
        return <UserMsg text={message.content} />
    } else {
        return <ChatbotMsg text={message.content} loading={message.isLoading}/>
    }
}

const ChatHistory = (props) => {
    const historyRef = useRef(null);

    useEffect(
        () => historyRef.current.scrollToEnd({ animated: true }), [props.messages]
    )
    return (
        <KeyboardAwareFlatList 
            data={props.messages}
            ref={historyRef}
            renderItem={({item}) => <Messages message={item}/>}
            keyExtractor={item => item.index}
            contentContainerStyle = {{ paddingBottom: 20 }}
            style={[props.style, styles.ChatHistory]}
        />
    )
}

const styles = StyleSheet.create({
    ChatHistory: {
        flex: 1,
        paddingHorizontal: 10,
        overflow: "scroll"
    },
    UserMsg: {
        flexDirection: "row-reverse",
        marginVertical: 10,
    },
    ChatbotMsg:{
        flexDirection: "row",
        marginVertical: 10,
    },
    logoContainer: {
        justifyContent: 'center',
        alignItems: "center",
        alignSelf: "flex-start"
    },
    ChatbotLogo: {
        width: 'auto',
    },
    ProfileLayout: {
        height: 45,
        width: 45,
        position: "absolute",
        zIndex: 10,
        overflow: "hidden",
        borderRadius: Border.br_93xl_5,
    },
    LogoLayout: {
        height: 45,
        width: 42,
        borderRadius: Border.br_93xl_5,
        zIndex: 10,
        position: "absolute"
    },
    userEllipseLayout: {
        height: 45,
        width: 45,
        zIndex: 5,
    },
    chatbotEllipseLayout: {
        height: 51,
        width: 48,
        zIndex: 5,
    },
    rectangleLayout: {
        width: "auto",
        maxWidth: "80%",
        borderWidth: 1,
        borderColor: Color.iconColor,
        borderStyle: "solid",
        backgroundColor: Color.lightCyan,
        borderRadius: Border.br_3xs,
    },
    UserMsgPosition: {
        alignSelf: "flex-end",
        position: "relative",
        top: 20,
        right: 20,
    },
    ChatbotMsgPosition: {
        marginRight: "auto",
        position: "relative",
        top: 20,
        left: -20,
        zIndex: 0,
    },
    UserTextBox: {
        textAlign: "right",
        paddingVertical: 10,
        paddingHorizontal: 20,
    },
    ChatbotTextBox: {
        textAlign: "left",
        paddingVertical: 10,
        paddingHorizontal: 20,
    },
});

export default ChatHistory;