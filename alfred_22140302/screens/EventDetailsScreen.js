import React from "react";
import { View, Text, Button, StyleSheet, SafeAreaView } from "react-native";

export default function EventDetailsScreen({ route, navigation }) {
  const { event } = route.params;

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>{event.title}</Text>
      <Text style={styles.date}>{event.date}</Text>
      <Text style={styles.description}>{event.description}</Text>

      <View style={{ marginTop: 20 }}>
        <Button title="Back to Feed" onPress={() => navigation.goBack()} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 8 },
  date: { color: "#666", marginBottom: 15 },
  description: { fontSize: 16, lineHeight: 22 },
});
