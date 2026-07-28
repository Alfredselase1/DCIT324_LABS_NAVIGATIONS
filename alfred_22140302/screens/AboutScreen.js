import React from "react";
import { View, Text, StyleSheet, SafeAreaView } from "react-native";

export default function AboutScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.heading}>Campus Connect</Text>
      <Text style={styles.text}>
        A simple UG-style student app for announcements, courses, timetable,
        and campus news.
      </Text>
      <Text style={styles.text}>Built by: Alfred Kosipa</Text>
      <Text style={styles.text}>Student ID: 22140302</Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  heading: { fontSize: 22, fontWeight: "bold", marginBottom: 15 },
  text: { fontSize: 16, marginBottom: 8 },
});
