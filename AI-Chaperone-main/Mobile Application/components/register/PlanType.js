import React, { useState } from "react";
import { StyleSheet, View, TextInput, Pressable, Text } from "react-native";
import { Color, Border, FontSize, FontFamily } from "../../GlobalStyles";

const PlanType = (props) => {
    const options = ["Individual", "Organization"];
    const [selectedOption, setOption] = useState(options[0]);
    const [org_id, setOrgID] = useState(45389);

    const nextfn = props.nextFn;
    const goBack = () => props.goBack(2);

    const handleNext = () => {
        let data = {
            organization: org_id,
        };
        if (selectedOption === options[0]) {
            data = {
                organization: null,
                plan_id: 1,
            };
        }
        nextfn(data, 4);
    };

    const handleOptionSelected = (option) => {
        setOption(option);
    };

    return (
        <View style={styles.planType}>
            <Text style={styles.text}>
                Are you on the Individual Plan or part of an Organization?
            </Text>
            <View style={styles.slideContainer}>
                {options.map((option, index) => (
                    <Pressable
                        key={index}
                        style={[
                            styles.optionButton,
                            index === 0 && styles.firstOption,
                            index === options.length - 1 && styles.lastOption,
                            selectedOption === option &&
                                styles.selectedOptionButton,
                        ]}
                        onPress={() => handleOptionSelected(option)}
                    >
                        <Text style={styles.optionButtonText}>{option}</Text>
                    </Pressable>
                ))}
            </View>
            <View style={styles.row}>
                <Pressable style={styles.button} onPress={goBack}>
                    <Text style={styles.buttonText}>Back</Text>
                </Pressable>
                <Pressable style={styles.button} onPress={handleNext}>
                    <Text style={styles.buttonText}>Next</Text>
                </Pressable>
            </View>
        </View>
    );
};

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
    slideContainer: {
        flexDirection: "row",
        margin: 10,
    },
    optionButton: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        paddingVertical: 10,
        borderWidth: 1,
        borderColor: "gray",
    },
    firstOption: {
        borderBottomLeftRadius: 10,
        borderTopLeftRadius: 10,
    },
    lastOption: {
        borderBottomRightRadius: 10,
        borderTopRightRadius: 10,
    },
    selectedOptionButton: {
        backgroundColor: "lightblue",
    },
    optionButtonText: {
        fontSize: 16,
    },
    button: {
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
        flexDirection: "row",
        width: "100%",
        justifyContent: "space-between",
    },
    planType: {
        margin: 10,
        padding: 10,
        width: "100%",
    },
});

export default PlanType;
