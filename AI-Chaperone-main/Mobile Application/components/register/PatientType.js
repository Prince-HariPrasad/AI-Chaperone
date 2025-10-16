import React, {useState} from 'react';
import { StyleSheet, View, TextInput, Pressable, Text, Alert } from 'react-native';
import { Picker } from "@react-native-picker/picker";
import { Color, Border, FontSize, FontFamily } from "../../GlobalStyles";

const PatientType = (props) => {

    const [type, setType] = useState(null);
    const [stage, setStage] = useState(null);
    const nextfn = props.nextFn;
    const goBack = () => props.goBack(1);

    const handleNext = () => {
        if(type == null){
            Alert.alert("Alert!", "Select a Type!!");
            return;
        }
        let data = {
            role: type
        };
        if(type === "Patient"){
            if(stage === null){
                Alert.alert("Alert!", "Select a disease state!!");
                return
            }
            data = { ...data, 'disease_state': stage}
        }
        nextfn(data, 3);
    }

    return (
        <View style={styles.patientType}>
            <View style={styles.label}>
                <Text style={styles.text}>I am a</Text>
                <Picker 
                selectedValue={type} 
                onValueChange={(value) => setType(value)}
                style={styles.PickerStyle}
                itemStyle={styles.pickerText}>
                    <Picker.Item label="----" value={null}/>
                    <Picker.Item label="Patient" value="Patient" />
                    <Picker.Item label="Guardian" value="Guardian"/>
                </Picker>
            </View>
            {type === "Patient" && <View style={[styles.diseaseSection]}>
                <Text style={styles.text}>I have</Text>
                <Picker 
                selectedValue={stage} 
                onValueChange={(value) => setStage(value)}
                style={[styles.PickerStyle, { width: "100%"}]}
                itemStyle={styles.pickerText}>
                    <Picker.Item label="----" value={null}/>
                    <Picker.Item label="Early Stage Alzheimer's" value="early" />
                    <Picker.Item label="Middle Stage Alzheimer's" value="middle"/>
                </Picker>
            </View>}
            <View style={styles.row}>
                <Pressable style={styles.button} onPress={goBack}>
                    <Text style={styles.buttonText}>Back</Text>
                </Pressable>
                <Pressable style={styles.button} onPress={handleNext}>
                    <Text style={styles.buttonText}>Next</Text>
                </Pressable>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    label: {
        flexDirection: 'row',
        justifyContent: "space-around",
        alignItems: "center",
    },
    diseaseSection: {
        backgroundColor: Color.dimWhite,
        alignItems: "center",
        padding: 10,
        marginVertical: 10,
    },
    pickerText: {
        fontSize: FontSize.bodyRegular17_size,
        fontFamily: FontFamily.inriaSansRegular,
    },
    text: {
        marginLeft: 10,
        fontSize: FontSize.size_xl,
        letterSpacing: 0,
        lineHeight: 30,
        fontFamily: FontFamily.inriaSansRegular,
        textAlign: "left",
        // flex: 1,
        marginRight: 10,
    },
    PickerStyle: {
        height: 67,
        width: "70%",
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
    patientType: {
        margin: 10,
        padding: 10,
        width: "100%",
    }
})

export default PatientType