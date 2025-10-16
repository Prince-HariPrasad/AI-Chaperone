import React, { useState, useEffect } from "react";
import {
    View,
    Text,
    TextInput,
    FlatList,
    TouchableOpacity,
    StyleSheet,
    Alert,
	Platform,
	StatusBar,
	ScrollView,
} from "react-native";
import { Calendar } from "react-native-calendars";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useNavigation, useRoute } from "@react-navigation/native";
import * as Animatable from "react-native-animatable";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";

const PatientTaskScheduler = () => {
    const navigation = useNavigation();
    const route = useRoute();
    const { userType, userData } = route.params;

    const [selectedDate, setSelectedDate] = useState("");
    const [taskText, setTaskText] = useState("");
    const [tasks, setTasks] = useState({});
    const [markedDates, setMarkedDates] = useState({});

    useEffect(() => {
        loadTasks();
    }, []);

    const loadTasks = async () => {
        try {
            const stored = await AsyncStorage.getItem("tasks");
            if (stored) {
                const parsed = JSON.parse(stored);
                setTasks(parsed);
                updateMarkedDates(parsed);
            }
        } catch (e) {
            console.error(e);
        }
    };

    const saveTasks = async (updatedTasks) => {
        try {
            await AsyncStorage.setItem("tasks", JSON.stringify(updatedTasks));
        } catch (e) {
            console.error(e);
        }
    };

    const addTask = () => {
        if (!taskText || !selectedDate) {
            Alert.alert("Hold on!", "Please select a date and enter a task.");
            return;
        }

        const updatedTasks = {
            ...tasks,
            [selectedDate]: [
                ...(tasks[selectedDate] || []),
                { text: taskText, done: false },
            ],
        };

        setTasks(updatedTasks);
        setTaskText("");
        saveTasks(updatedTasks);
        updateMarkedDates(updatedTasks);
    };

    const markTaskAsDone = (date, index) => {
        const updatedTasks = { ...tasks };
        updatedTasks[date][index].done = true;
        setTasks(updatedTasks);
        saveTasks(updatedTasks);
        updateMarkedDates(updatedTasks);
    };

    const updateMarkedDates = (allTasks) => {
        const newMarked = {};

        Object.keys(allTasks).forEach((date) => {
            const tasksForDate = allTasks[date];
            const completed = tasksForDate.every((task) => task.done);
            newMarked[date] = {
                marked: true,
                dotColor: completed ? "green" : "red",
            };
        });

        setMarkedDates(newMarked);
    };

    return (
		<LinearGradient
			style={styles.patientTaskScheduler}
			locations={[0, 1]}
            colors={["rgba(93, 204, 252, 0)", "#5dccfc"]}
		>
			<ScrollView style={[styles.scrollView]}>
				<Animatable.View animation="fadeInUp" >
					<Text style={styles.title}>🗓️ Task Scheduler</Text>

					<Calendar
						onDayPress={(day) => setSelectedDate(day.dateString)}
						markedDates={{
							...markedDates,
							[selectedDate]: {
								selected: true,
								selectedColor: "#5dccfc",
							},
						}}
						style={styles.calendar}
						theme={{
							selectedDayBackgroundColor: "#5dccfc",
							arrowColor: "#007acc",
							todayTextColor: "#ff9933",
						}}
					/>

					<TextInput
						placeholder="Enter your task..."
						value={taskText}
						onChangeText={setTaskText}
						style={styles.input}
					/>

					<TouchableOpacity style={styles.addButton} onPress={addTask}>
						<Ionicons name="add-circle-outline" size={24} color="#fff" />
						<Text style={styles.addButtonText}>Add Task</Text>
					</TouchableOpacity>

					{selectedDate && tasks[selectedDate]?.length > 0 && (
						<>
							<Text style={styles.taskListTitle}>
								📌 Tasks for {selectedDate}
							</Text>
							<FlatList
								data={tasks[selectedDate]}
								keyExtractor={(_, index) => index.toString()}
								renderItem={({ item, index }) => (
									<Animatable.View
										animation="fadeInUp"
										duration={500}
										style={styles.taskItem}
									>
										<View style={styles.taskTextContainer}>
											<Ionicons
												name={
													item.done
														? "checkmark-circle"
														: "time"
												}
												size={20}
												color={item.done ? "green" : "#555"}
												style={{ marginRight: 8 }}
											/>
											<Text
												style={
													item.done
														? styles.doneTask
														: styles.pendingTask
												}
											>
												{item.text}
											</Text>
										</View>

										{!item.done && (
											<TouchableOpacity
												onPress={() =>
													markTaskAsDone(selectedDate, index)
												}
											>
												<Text style={styles.doneButton}>
													Mark Done
												</Text>
											</TouchableOpacity>
										)}
									</Animatable.View>
								)}
							/>
						</>
					)}
				</Animatable.View>
			</ScrollView>
		</LinearGradient>
    );
};

const styles = StyleSheet.create({
    title: {
        fontSize: 26,
        fontWeight: "bold",
        marginVertical: 10,
        textAlign: "center",
        color: "#007acc",
    },
    calendar: {
        borderRadius: 10,
        marginBottom: 15,
        backgroundColor: "#fff",
        elevation: 2,
    },
    input: {
        borderColor: "#007acc",
        borderWidth: 1,
        padding: 10,
        borderRadius: 8,
        backgroundColor: "#fff",
        marginBottom: 10,
    },
    addButton: {
        backgroundColor: "#007acc",
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        padding: 12,
        borderRadius: 10,
        marginBottom: 20,
        shadowColor: "#007acc",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
        elevation: 4,
    },
    addButtonText: {
        color: "#fff",
        marginLeft: 6,
        fontSize: 16,
        fontWeight: "bold",
    },
    taskListTitle: {
        fontSize: 18,
        marginBottom: 10,
        fontWeight: "600",
    },
    taskItem: {
        backgroundColor: "#fff",
        padding: 12,
        marginVertical: 6,
        borderRadius: 10,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        elevation: 3,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 4,
    },
    taskTextContainer: {
        flexDirection: "row",
        alignItems: "center",
        flexShrink: 1,
    },
    doneTask: {
        textDecorationLine: "line-through",
        color: "green",
        fontSize: 16,
    },
    pendingTask: {
        color: "#333",
        fontSize: 16,
    },
    doneButton: {
        backgroundColor: "#28a745",
        color: "#fff",
        paddingVertical: 4,
        paddingHorizontal: 8,
        borderRadius: 6,
        fontSize: 13,
        fontWeight: "bold",
    },
	scrollView: {
		padding: 20,
		flexGrow: 1,
	},
    patientTaskScheduler: {
        flex: 1,
        backgroundColor: "#f0f8ff",
		paddingTop: Platform.OS == "android" ? StatusBar.currentHeight : 0,
    },
});

export default PatientTaskScheduler;
