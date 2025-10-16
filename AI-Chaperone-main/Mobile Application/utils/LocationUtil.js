import { ToastAndroid, Platform } from "react-native";
import * as Location from "expo-location";

export const checkLocationPermission = async () => {
    console.log("Fetching Location Permission Status...")
    const permissionStatus = await Location.getForegroundPermissionsAsync();
    if(permissionStatus.granted)
    {
        console.log("Location Permission Status: ", permissionStatus.status)
        return true;
    }

    //Request for Location access if not provided.
    console.log("Location Access not provided. Requesting for Access...")
    const response = await Location.requestForegroundPermissionsAsync()
    if(response.granted)
    {
        console.log("Location Permission Granted")
        return true;
    }
    console.log("Location Access denied by user.")
    return false;
};

export const fetchCurrentLocation = async ({ setCurrentLocation }) => {
    console.log("Fetching Location...")
    // console.log(GetLocation)
    Location.getCurrentPositionAsync({})
    .then(
        (position) => {
            console.log("Location Obtained!!", position)
            setCurrentLocation(position.coords);
        }
    ).catch(
        (error) => {
            console.log("Error!!", error);
            ToastAndroid.show(
                "Something went wrong while fetching location. Please try later.",
                ToastAndroid.LONG
            );
        }
    )
    console.log("Location fetched successfully!!")
};
