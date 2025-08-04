
import { View, Image, StyleSheet, StatusBar, AppState, Linking } from "react-native";
import React, { useEffect } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createStackNavigator } from "@react-navigation/stack";
import { requestTrackingPermissionsAsync } from "expo-tracking-transparency";
import { TaskProvider } from "./src/context/TaskContext";
import { HamsterProvider } from "./src/context/HamsterContext";
import { GameProvider } from "./src/context/GameContext";
import PreviewScreen from "./src/screens/PreviewScreen";
import WelcomeScreen from "./src/screens/WelcomeScreen";
import AddUserScreen from "./src/screens/AddUserScreen";
import HomeScreen from "./src/screens/HomeScreen";
import FeedingScreen from "./src/screens/FeedingScreen";
import PlayScreen from "./src/screens/PlayScreen";
import HygieneScreen from "./src/screens/HygieneScreen";
import TrainingScreen from "./src/screens/TrainingScreen";
import HealthScreens from "./src/screens/HealthScreens";
import SettingsScreen from "./src/screens/SettingsScreen";
import MeetScreen from "./src/screens/MeetScreen";
import { navigationRef, replace } from './src/navigationRef';


const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

const home = require("./assets/tab/home.png");
const pet = require("./assets/tab/pet.png");
const settings = require("./assets/tab/settings.png");

const TabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused }) => {
          let icon;
          let iconOpacity = focused ? 1 : 0.6;

          if (route.name === "HomeTab") {
            icon = home;
          } else if (route.name === "Meet") {
            icon = pet;
          } else if (route.name === "Settings") {
            icon = settings;
          } 
          
          return (
            <View style={styles.iconWrapper}>
               <Image source={icon} style={[styles.icon, { opacity: iconOpacity }]} />
            </View>
          );
        },
        tabBarStyle: styles.tabBar,
        tabBarShowLabel: false,
      })}
    >
      <Tab.Screen name="HomeTab" component={HomeScreen} options={{ headerShown: false }} />
      <Tab.Screen name="Meet" component={MeetScreen} options={{ headerShown: false }} />
      <Tab.Screen name="Settings" component={SettingsScreen} options={{ headerShown: false }} />
    </Tab.Navigator>
  );
};

export default function App() {

  useEffect(() => {
  const handleDeepLink = (url) => {
    if (!url || globalThis.__deeplinkRedirected) return;

    globalThis.__deeplinkRedirected = true;
    replace('Preview');
  };

  Linking.getInitialURL().then(handleDeepLink);

  const subscription = Linking.addEventListener('url', ({ url }) => {
    handleDeepLink(url);
  });

  return () => subscription.remove();
}, []);

  const getPermission = async () => {
    if (AppState.currentState === "active") {
      await requestTrackingPermissionsAsync();
    } else {
      setTimeout(() => getPermission(), 100);
    }
  };

  useEffect(() => {
    getPermission();
  }, []);

  return (
    <GameProvider>
    <HamsterProvider>
    <TaskProvider>
      <NavigationContainer ref={navigationRef}>
      <StatusBar 
            barStyle="light-content" 
            backgroundColor="transparent" 
            translucent 
          />
        <Stack.Navigator initialRouteName="Preview">
          <Stack.Screen name="Preview" component={PreviewScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Welcome" component={WelcomeScreen} options={{ headerShown: false }} />
          <Stack.Screen name="AddUser" component={AddUserScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Home" component={TabNavigator} options={{ headerShown: false }} />  
          <Stack.Screen name="Feeding" component={FeedingScreen} options={{ headerShown: false }} /> 
          <Stack.Screen name="Play" component={PlayScreen} options={{ headerShown: false }} /> 
          <Stack.Screen name="Hygiene" component={HygieneScreen} options={{ headerShown: false }} /> 
          <Stack.Screen name="Training" component={TrainingScreen} options={{ headerShown: false }} /> 
          <Stack.Screen name="Health" component={HealthScreens} options={{ headerShown: false }} /> 
        </Stack.Navigator>
      </NavigationContainer>
      </TaskProvider>
      </HamsterProvider>
      </GameProvider>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: "#525252", 
    position: "absolute",
    height: 70,
    marginHorizontal: 10,
    borderTopRightRadius: 20,
    borderTopLeftRadius: 10,
  },
  iconWrapper: {
    marginTop: 30,
    alignItems: "center",
    justifyContent: "center",
  },
  icon: {
    resizeMode: "contain",
  },
  activeIndicator: {

  },
});
