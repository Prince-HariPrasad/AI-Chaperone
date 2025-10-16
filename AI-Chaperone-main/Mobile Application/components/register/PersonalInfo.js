import React, {useState} from 'react';
import { StyleSheet, View, TextInput, Pressable, Text, Alert } from 'react-native';
import { Picker } from "@react-native-picker/picker";
import { Color, Border, FontSize, FontFamily } from "../../GlobalStyles";

const PersonalInfo = (props) => {
    const [name, setName] = useState("");
    const [age, setAge] = useState(-1);
    const [gender, setGender] = useState(null);

    const nextfn = props.nextFn;

    const handleNext = () => {
        if(name.length === 0){
            Alert.alert("Alert!", "Enter a valid name!!");
            return;
        }
        if(age < 0){
            Alert.alert("Alert!", "Enter a valid age!!");
            return;
        }
        if(gender == null){
            Alert.alert("Alert!", "Select a gender!!");
            return;
        }

        const data = {
            name,
            age,
            gender
        };
        nextfn(data, 2);
    }

    return (
        <View style={styles.personalInfo}>
            <View style={styles.InputStyle}>
                <TextInput style={styles.text}
                placeholder="Name"
                autoCapitalize="none"
                textContentType="name"
                value={name}
                onChangeText={(text) => setName(text)}
                placeholderTextColor="rgba(60, 60, 67, 0.3)"/>
            </View>
            <View style={styles.InputStyle}>
                <TextInput style={styles.text}
                placeholder="Age"
                autoCapitalize="none"
                textContentType="none"
                value={age}
                onChangeText={(age) => setAge(age)}
                placeholderTextColor="rgba(60, 60, 67, 0.3)"/>
            </View>
            <Picker 
            selectedValue={gender} 
            onValueChange={(value) => setGender(value)}
            style={styles.InputStyle}>
                <Picker.Item label="--Select--" value={null}/>
                <Picker.Item label="Male" value="Male"/>
                <Picker.Item label="Female" value="Female"/>
                <Picker.Item label="Other" value="Other"/>
            </Picker>
            <Pressable style={styles.button} onPress={handleNext}>
                <Text style={styles.buttonText}>Next</Text>
            </Pressable>
        </View>
    )
}

const styles = StyleSheet.create({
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
    personalInfo: {
        margin: 10,
        padding: 10,
        width: "100%",
    }
})

export default PersonalInfo