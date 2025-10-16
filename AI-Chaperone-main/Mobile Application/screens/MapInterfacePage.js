import React, { useState, useEffect } from "react";
import {
    StyleSheet,
    View,
    Text,
    Pressable,
    Platform,
    StatusBar,
    ToastAndroid,
    ActivityIndicator,
} from "react-native";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { useNavigation, useRoute } from "@react-navigation/native";
import MapView, { Marker } from "react-native-maps";
import Constants from "expo-constants";

import { Color, FontSize, FontFamily, commonStyles } from "../GlobalStyles";
import { profilePics } from "../utils/ProfileUtil";
import UpperStatusBar from "../components/UpperStatusBar";
import LowerStatusBar from "../components/LowerStatusBar";
import {
    fetchCurrentLocation,
    checkLocationPermission,
} from "../utils/LocationUtil";

const MapInterface = () => {
    const navigation = useNavigation();
    const route = useRoute();

    const { userData } = route.params;
    const { role: userType } = userData;

    const [permissionGranted, setPermissionGranted] = useState(null);
    const [currentLocation, setCurrentLocation] = useState(null);
    const [mapRef, setMapRef] = useState(null);

    const setupLocation = async () => {
        const locationAccess = await checkLocationPermission();
        if (locationAccess) {
            fetchCurrentLocation({ setCurrentLocation });
        }
        setPermissionGranted(locationAccess);
    };

    const favLocations = {
        "Home":{
            "latitude":12.9754751,
            "longitude":80.1942522,
            image: require("../assets/components/home.png"),
        },
        "Guardian's Home":{
            latitude: 12.979693, 
            longitude: 80.195125,
            // image: require("../assets/components/location.png"),
        },
    };

    const focusOnLocation = (data) => {
        if (data) {
            mapRef.animateToRegion({
                latitude: data.latitude,
                longitude: data.longitude,
                latitudeDelta: 0.015,
                longitudeDelta: 0.0121,
            }, 1000);
        }
    }

    useEffect(() => {
        setupLocation();
    }, []);

    return (
        <LinearGradient
            style={styles.patientCurrentLocation}
            locations={[0, 1]}
            colors={["rgba(93, 204, 252, 0)", "#5dccfc"]}
        >
            <UpperStatusBar
                userType={userType}
                notMainPage={true}
                userData={userData}
            />
            <View style={styles.mapContainerView}>
                {permissionGranted ? (
                    currentLocation ? (
                        <MapView
                            style={styles.mapView}
                            initialRegion={{
                                latitude: currentLocation.latitude,
                                longitude: currentLocation.longitude,
                                latitudeDelta: 0.015,
                                longitudeDelta: 0.0121,
                            }}
                            showsUserLocation={true}
                            showsMyLocationButton={true}
                            ref={map => setMapRef(map)}
                        >
                            {favLocations &&
                                Object.entries(favLocations).map(([key, location]) => (
                                    <Marker
                                        key={key}
                                        coordinate={{
                                            latitude: location.latitude,
                                            longitude: location.longitude,
                                        }}
                                        title={key}
                                    >
                                        {location.image && <Image 
                                            source={location.image}
                                            style={styles.iconpic}
                                            contentFit="contain"
                                        />}
                                    </Marker>
                                ))}
                        </MapView>
                    ) : (
                        <View>
                            <Text style={styles.currentLocation}>
                                Please Wait while we configure this.
                            </Text>
                            <ActivityIndicator
                                size={"large"}
                                color={Color.iconColor}
                            />
                        </View>
                    )
                ) : (
                    <View>
                        <Text style={styles.currentLocation}>
                            Location Access Denied by user.
                        </Text>
                    </View>
                )}
            </View>
            <View style={[commonStyles.rectanglePressableLayout, styles.infoWidget]}>
                <View style={[commonStyles.containerRow]}>
                    <Pressable 
                        style={[commonStyles.cardComponent, commonStyles.center]}
                        onPress={() => focusOnLocation(currentLocation)}
                    >
                        <Text style={[commonStyles.textFont]}>Current Location: {"Home"}</Text>
                    </Pressable>
                </View>
                <Text style={[commonStyles.textFont, commonStyles.subheading]}>Favourite Places</Text>
                <View style={[commonStyles.containerRow, styles.favSection]}>
                    {favLocations && Object.entries(favLocations).map(([key, location]) => (
                        <Pressable 
                            style={[commonStyles.cardComponent, commonStyles.center]} 
                            key={key}
                            onPress={() => focusOnLocation(location)}
                        >
                            <Text style={[commonStyles.textFont]}>{key}</Text>
                        </Pressable>
                    ))}
                </View>
            </View>
            {/* <LowerStatusBar
                mainPage={true}
                homePage="PatientMainPage"
                userType={userType}
            /> */}
        </LinearGradient>
    );
};

const styles = StyleSheet.create({
    infoWidget: {
        zIndex: 100,
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        marginBottom: 0,
    },
    favSection: {
        backgroundColor: Color.dimWhite,
        borderRadius: 10,
        flexWrap: "wrap",
    },
    currentLocation: {
        fontSize: FontSize.size_xl,
        fontFamily: FontFamily.inriaSansRegular,
        textAlign: "left",
        color: Color.blackCode,
        lineHeight: 30,
        letterSpacing: 0,
    },
    mapContainerView: {
        height: "auto",
        width: "100%",
        alignItems: "center",
        justifyContent: "center",
        padding: 10,
        backgroundColor: Color.dimWhite,
    },
    mapView: {
        width: "100%",
        height: "100%",
    },
    iconLayout: {
        maxHeight: "100%",
        maxWidth: "100%",
        overflow: "hidden",
    },
    iconpic: {
        width: 30,
        height: 30,
    },
    mapIcon: {
        borderRadius: 20,
        height: "100%",
        width: "100%",
        zIndex: 0,
    },
    vectorIcon: {
        height: "3.82%",
        width: "7.6%",
        zIndex: 100,
        position: "absolute",
    },
    patientCurrentLocation: {
        flex: 1,
        height: 812,
        backgroundColor: "transparent",
        overflow: "hidden",
        width: "100%",
        paddingTop: Platform.OS == "android" ? StatusBar.currentHeight : 0,
    },
});

export default MapInterface;
