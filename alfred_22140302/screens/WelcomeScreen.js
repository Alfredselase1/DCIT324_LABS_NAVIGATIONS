import React from "react";
import { View, Text, Button, StyleSheet, SafeAreaView } from "react-native";

export default function WelcomeScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.container}>
        <Text style={styles.title}>Campus Connect</Text>
        <Text style={styles.subtitle}>Your all-in-one UG student companion</Text>
        <Button
          title="Get Started"
          onPress={() => navigation.navigate("Main")}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 30,
    textAlign: "center",
  },
});
