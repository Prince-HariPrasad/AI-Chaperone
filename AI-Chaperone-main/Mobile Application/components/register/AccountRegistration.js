import React, {useState} from 'react';
import { StyleSheet, View, TextInput, Text, Pressable, Alert } from 'react-native';
import { Color, Border, FontSize, FontFamily } from "../../GlobalStyles";

const AccountRegistration = (props) => {
    const [email, setEmail] = useState("");
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [reenterPassword, setReenterPassword] = useState("");

    const nextfn = props.nextFn;
    const goBack = () => props.goBack(3);

    const handleNext = () => {
        if(email.length === 0){
            Alert.alert("Alert!", "Enter a proper email!!");
            return;
        }
        if(username.length === 0){
            Alert.alert("Alert!", "Enter a proper username!!");
            return;
        }
        if(password.length < 8){
            Alert.alert("Alert","Enter a valid password!!");
            return;
        }
        if(password === reenterPassword){
            const data = { email, username, password };
            nextfn(data);
        } else {
            Alert.alert("Alert","Passwords are different");
        }
    }

    return (
        <View style={styles.accountRegistration}>
            <Text style={[styles.text, {margin: 10}]}>Almost there!!</Text>
            <View style={styles.InputStyle}>
                <TextInput style={[styles.text, styles.placeholderText]}
                placeholder="Email"
                autoCapitalize="none"
                keyboardType="email-address"
                textContentType="emailAddress"
                value={email}
                onChangeText={(text) => setEmail(text)}
                placeholderTextColor="rgba(60, 60, 67, 0.3)"/>
            </View>
            <View style={styles.InputStyle}>
                <TextInput style={[styles.text, styles.placeholderText]}
                placeholder="Username"
                autoCapitalize="none"
                textContentType="username"
                value={username}
                onChangeText={(text) => setUsername(text)}
                placeholderTextColor="rgba(60, 60, 67, 0.3)"/>
            </View>
            <View style={styles.InputStyle}>
                <TextInput style={[styles.text, styles.placeholderText]}
                placeholder="Password"
                autoCapitalize="none"
                autoCorrect={false}
                secureTextEntry={true}
                textContentType="password"
                value={password}
                onChangeText={(text) => setPassword(text)}
                placeholderTextColor="rgba(60, 60, 67, 0.3)"/>
            </View>
            <View style={styles.InputStyle}>
                <TextInput style={[styles.text, styles.placeholderText]}
                placeholder="Re-enter Password"
                autoCapitalize="none"
                autoCorrect={false}
                secureTextEntry={true}
                textContentType="password"
                value={reenterPassword}
                onChangeText={(text) => setReenterPassword(text)}
                placeholderTextColor="rgba(60, 60, 67, 0.3)"/>
            </View>
            <View style={styles.row}>
                <Pressable style={styles.button} onPress={goBack}>
                    <Text style={styles.buttonText}>Back</Text>
                </Pressable>
                <Pressable style={styles.button} onPress={handleNext}>
                    <Text style={styles.buttonText}>Submit</Text>
                </Pressable>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    text: {
        marginLeft: 10,
        fontSize: FontSize.size_xl,
        letterSpacing: 0,
        lineHeight: 30,
        fontFamily: FontFamily.inriaSansRegular,
        textAlign: "center",
        marginRight: 10,
    },
    placeholderText: {
        textAlign: "left",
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
        flexDirection:"row",
        alignItems: "center",
        marginBottom: 10,
        marginHorizontal: 10,
    },
    button:{
        width: "50%",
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
    row: {
        flexDirection: 'row',
        width: "100%",
        justifyContent: "space-between"
    },
    accountRegistration: {
        margin: 10,
        padding: 10,
        width: "100%",
    }
})

export default AccountRegistration