import React from "react";
import { StatusBar } from "expo-status-bar";
import { NavigationContainer } from "@react-navigation/native";
import { ProfileProvider } from "./context/ProfileContext";
import RootStack from "./navigation/RootStack";

export default function App() {
  return (
    <ProfileProvider>
      <NavigationContainer>
        <StatusBar style="auto" />
        <RootStack />
      </NavigationContainer>
    </ProfileProvider>
  );
}
