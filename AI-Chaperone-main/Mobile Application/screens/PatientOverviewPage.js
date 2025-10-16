import React, { useState, useEffect } from 'react';
import {
    StyleSheet,
    View,
    Text,
    Pressable,
	ScrollView,
    Platform,
    StatusBar,
    Dimensions
} from "react-native";
import { Image } from "expo-image";
import { useNavigation, useRoute } from "@react-navigation/native";
import { Color, Border, FontSize, FontFamily, commonStyles } from "../GlobalStyles";

import { profilePics } from "../utils/ProfileUtil";
import { getfromBackend } from '../utils/BackendUtil';
import { PieChart } from 'react-native-chart-kit';
import { chartConfig } from '../utils/ChartUtil';

const screenWidth = Dimensions.get("window").width;

const InfoTab = (props) => {
	const { age, disease_stage } = props.data;
    const { last_appointment, notes } = props.notesData;

    console.log(last_appointment)

    const appointment_date = last_appointment ? last_appointment.substring(0, 10).split("-").reverse().join("/") : ""
    console.log(appointment_date, notes)
	return (
		<View style={[styles.tabView]}>
            <View style={[styles.tabView, styles.sectionView]}>
                <View style={[commonStyles.containerRow, styles.innerChild]}>
                    <Text style={[commonStyles.textFont]}>Age:</Text>
                    <Text style={[commonStyles.textFont]}>{age}</Text>
                </View>
                <View style={[commonStyles.containerRow, styles.innerChild]}>
                    <Text style={[commonStyles.textFont]}>Disease Stage:</Text>
                    <Text style={[commonStyles.textFont]}>{disease_stage}</Text>
                </View>
            </View>
            <View style={[styles.tabView, styles.sectionView]}>
                <View style={[commonStyles.containerRow, styles.innerChild]}>
                    <Text style={[commonStyles.textFont]}>Last Appointment</Text>
                    <Text style={[commonStyles.textFont]}>{appointment_date}</Text>
                </View>
                <View style={[commonStyles.containerRow, styles.innerChild]}>
                    <Text style={[commonStyles.textFont]}>Notes:</Text>
                </View>
                <View style={[styles.tabView, styles.notesView]}>
                    <Text style={[commonStyles.textFont]}>{(notes && notes[appointment_date]) || ""}</Text>
                </View>
            </View>
		</View>
	)
}

const StatsTab = (props) => {
    const mhData = props.data;
    const {pie_chart: pieChartData} = mhData["mental_health"]
    return (
        <View style={[styles.tabView]}>
            <View style={[styles.tabView, styles.sectionView]}>
                <Text style={[commonStyles.textFont]}>Mental Health:</Text>
                <View style={[styles.tabView, styles.sectionView, {padding: 10}]}>
                    <PieChart 
                    data={pieChartData}
                    width={screenWidth - 60}
                    chartConfig={chartConfig}
                    height={190}
                    accessor='frequency'
                    backgroundColor='transparent'
                    // paddingLeft={15}
                    />
                </View>
            </View>
        </View>
    )
}

const PatientOverviewPage = () => {
	const route = useRoute();
	const { patientData } = route.params;
	const { name, user_id, organization: organization_id } = patientData;

	const tabs = ["Info", "Stats", "Daily"];

	const [selectedTab, setTab] = useState(tabs[0]);
    const [patientFullData, setPatientFullData] = useState({});
    const [patientMHData, setPatientMHData] = useState({});

    const fetchPatientData = async () => {
        console.log("Fetching Data...")
        const endPoint = "/patients/"+user_id
        const response = await getfromBackend(endPoint, {stats: true})
        console.log(response)
        setPatientFullData(response)
        setPatientMHData(response["health_data"])
    }

    useEffect(() => {
        fetchPatientData();
    }, [])

	return (
		<View style={[styles.patientOverviewPage]}>
			<ScrollView style={styles.scrollView}>
				<View style={{marginTop: 60}}/>
				<View style={styles.profile}>
					<Image
						style={styles.profilepic}
						contentFit="cover"
						source={profilePics["MP"]}
					/>
					<View style={[commonStyles.rectanglePressableLayout, commonStyles.Bar]}>
						<Text style={[commonStyles.textFontFont, commonStyles.centerText]}>{name}</Text>
					</View>
				</View>
				<View style={styles.slideContainer}>
					{tabs.map((tab, index) => (
						<Pressable
						key={index}
						style={[
							styles.optionButton,
							index === 0 && styles.firstOption,
							index === tabs.length - 1 && styles.lastOption,
							selectedTab === tab && styles.selectedOptionButton,
						]}
						onPress={() => setTab(tab)}
						>
							<Text style={styles.optionButtonText}>{tab}</Text>
						</Pressable>
					))}
				</View>
				{ selectedTab == tabs[0] && <InfoTab data={patientData} notesData={patientFullData}/>}
                { selectedTab == tabs[1] && <StatsTab data={patientMHData}/>}
			</ScrollView>
		</View>
	)
}

const styles = StyleSheet.create({
	tabView: {
		backgroundColor: Color.dimWhite,
        paddingVertical: 20,
	},
    sectionView: {
        margin: 10,
        borderRadius: 10,
    },
    notesView: {
        padding: 20,
        marginVertical: 0,
        marginHorizontal: 10,
        borderColor: Color.defaultTextColor, 
        borderWidth: 1,
        borderRadius: 10,
    },
    innerChild: {
        marginBottom: 10,
    },
	slideContainer: {
        flexDirection: 'row',
    },
	optionButton: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        paddingVertical: 10,
        borderWidth: 1,
        borderColor: Color.blackCode,
		borderBottomWidth: 0,
		borderLeftWidth: 1,
		borderRightWidth: 0,
    },
    firstOption: {
		borderLeftWidth: 0
    },
    lastOption: {
        
    },
    selectedOptionButton: {
        backgroundColor: Color.dimWhite,
    },
    optionButtonText: {
        fontSize: 16,
    },
	profile: {
        alignItems: "center",
        justifyContent: "center",
        display: "flex",
    },
    profilepic: {
        width: 150,
        height: 150,
        borderRadius: 50,
    },
	scrollView:{
		flexGrow: 1,
	},
    patientOverviewPage: {
        backgroundColor: Color.colorPaleturquoise,
        flex: 1,
        height: "100%",
        width: "100%",
        overflow: "hidden",
        paddingTop: Platform.OS == "android" ? StatusBar.currentHeight : 0,
    },
})

export default PatientOverviewPage