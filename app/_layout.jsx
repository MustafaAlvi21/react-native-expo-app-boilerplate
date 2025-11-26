import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import { useEffect } from "react";
import "../global.css";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    GelionMedium: require("../assets/fonts/Gelion-Medium.ttf"),
    GelionRegular: require("../assets/fonts/Gelion-Regular.ttf"),
  });


  useEffect(() => {
    if (fontsLoaded) SplashScreen.hideAsync();
  }, [fontsLoaded]);

  if (!fontsLoaded) return null;

  return (
    <>
      <StatusBar style="dark" translucent={false} animated={true} backgroundColor="#61dafb" />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: "#fff" } }} />
    </>
  );
}
