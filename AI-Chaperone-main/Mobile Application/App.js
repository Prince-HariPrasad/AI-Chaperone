import * as React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { useFonts } from "expo-font";

import DoctorLoginPage from "./screens/DoctorLoginPage";
import GuardianMainPage from "./screens/GuardianMainPage";
import DoctorHomePage from "./screens/DoctorHomePage";
import GuardianTrackLocation from "./screens/GuardianTrackLocation";
import GuardianTrackVitals from "./screens/GuardianTrackVitals";
import GuardianLoginPage from "./screens/GuardianLoginPage";
import PatientLoginPage from "./screens/PatientLoginPage";
import MapInterface from "./screens/MapInterfacePage";
import PatientMainPage from "./screens/PatientMainPage";
import PatientChatBot from "./screens/PatientChatBot";
import MAINLoginPage from "./screens/MAINLoginPage";
import RegisterPage from "./screens/RegisterPage";
import ProfilePage from "./screens/ProfilePage";
import MessagePage from "./screens/MessagePage";
import PatientVoiceChat from "./screens/PatientVoiceChat";
import SplashScreen from "./screens/SplashScreen";
import PatientOverviewPage from "./screens/PatientOverviewPage";
import EnquiryChatBot from "./screens/EnquiryChatBot";
import PatientTaskScheduler from "./screens/PatientTaskScheduler";

import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { registerRootComponent } from "expo";

import { auth, database } from "./config/firebase";
import { doc, getDoc } from "firebase/firestore";

const Stack = createNativeStackNavigator();

// Splash wrapper stack
const WaitScreenStack = ({ onSplashFinish }) => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="SplashScreen">
        {(props) => <SplashScreen {...props} onFinish={onSplashFinish} />}
      </Stack.Screen>
    </Stack.Navigator>
  );
};

const LoginStack = () => (
  <Stack.Navigator initialRouteName="MAINLoginPage" screenOptions={{ headerShown: false }}>
    <Stack.Screen name="DoctorLoginPage" component={DoctorLoginPage} />
    <Stack.Screen name="GuardianLoginPage" component={GuardianLoginPage} />
    <Stack.Screen name="PatientLoginPage" component={PatientLoginPage} />
    <Stack.Screen name="MAINLoginPage" component={MAINLoginPage} />
    <Stack.Screen name="RegisterPage" component={RegisterPage} />
  </Stack.Navigator>
);

const DoctorStack = ({ userData }) => (
  <Stack.Navigator initialRouteName="DoctorHomePage" screenOptions={{ headerShown: false }}>
    <Stack.Screen name="DoctorHomePage" component={DoctorHomePage} initialParams={{ userData }} />
    <Stack.Screen name="MessagePage" component={MessagePage} />
    <Stack.Screen name="PatientOverviewPage" component={PatientOverviewPage} />
    <Stack.Screen name="ProfilePage" component={ProfilePage} />
  </Stack.Navigator>
);

const GuardianStack = ({ userData }) => (
  <Stack.Navigator initialRouteName="GuardianMainPage" screenOptions={{ headerShown: false }}>
    <Stack.Screen name="GuardianMainPage" component={GuardianMainPage} initialParams={{ userData }} />
    <Stack.Screen name="GuardianTrackLocation" component={GuardianTrackLocation} />
    <Stack.Screen name="GuardianTrackVitals" component={GuardianTrackVitals} />
    <Stack.Screen name="ProfilePage" component={ProfilePage} />
    <Stack.Screen name="EnquiryChatBot" component={EnquiryChatBot} />
  </Stack.Navigator>
);

const PatientStack = ({ userData }) => (
  <Stack.Navigator initialRouteName="PatientMainPage" screenOptions={{ headerShown: false }}>
    <Stack.Screen name="PatientMainPage" component={PatientMainPage} initialParams={{ userData }} />
    <Stack.Screen name="MapInterface" component={MapInterface} />
    <Stack.Screen name="PatientChatBot" component={PatientChatBot} />
    <Stack.Screen name="PatientVoiceChat" component={PatientVoiceChat} />
    <Stack.Screen name="ProfilePage" component={ProfilePage} />
    <Stack.Screen name="PatientTaskScheduler" component={PatientTaskScheduler} />
  </Stack.Navigator>
);

const App = () => {
  const [showSplash, setShowSplash] = React.useState(true);
  const [isSignedIn, setIsSignedIn] = React.useState(null);
  const [userType, setUserType] = React.useState(null);
  const [userData, setUserData] = React.useState(null);

  const [fontsLoaded, error] = useFonts({
    "InriaSans-Light": require("./assets/fonts/InriaSans-Light.ttf"),
    "InriaSans-Regular": require("./assets/fonts/InriaSans-Regular.ttf"),
    "InriaSans-Bold": require("./assets/fonts/InriaSans-Bold.ttf"),
    "Inter-Regular": require("./assets/fonts/Inter-Regular.ttf"),
  });

  React.useEffect(() => {
    if (!showSplash) {
      const unsubscribe = auth.onAuthStateChanged(async (user) => {
        if (user) {
          const docSnap = await getDoc(doc(database, "users", user.uid));
          const data = docSnap.data();
          setUserType(data["role"]);
          setIsSignedIn(true);
          data["user"] = user;
          setUserData(data);
          console.log("User is logged in! Type: " + data["role"]);
        } else {
          setIsSignedIn(false);
          console.log("User is not logged in!!");
        }
      });

      return () => unsubscribe();
    }
  }, [showSplash]);

  if (!fontsLoaded && !error) return null;

  return (
    <NavigationContainer>
      {showSplash ? (
        <WaitScreenStack onSplashFinish={() => setShowSplash(false)} />
      ) : isSignedIn === null ? (
        null // Optional: Add a loading spinner here
      ) : isSignedIn ? (
        <>
          {userType === "Guardian" && <GuardianStack userData={userData} />}
          {userType === "Patient" && <PatientStack userData={userData} />}
          {userType === "Doctor" && <DoctorStack userData={userData} />}
        </>
      ) : (
        <LoginStack />
      )}
    </NavigationContainer>
  );
};

registerRootComponent(App);
export default App;
