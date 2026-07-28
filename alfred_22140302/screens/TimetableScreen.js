import React from "react";
import { FlatList, View, Text, StyleSheet, SafeAreaView } from "react-native";
import { timetable } from "../data/dummyData";

export default function TimetableScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.heading}>Timetable</Text>
      <FlatList
        data={timetable}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.day}>
              {item.day} | {item.time}
            </Text>
            <Text>
              {item.course} - {item.venue}
            </Text>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  heading: { fontSize: 22, fontWeight: "bold", marginBottom: 15 },
  item: { marginBottom: 15, paddingBottom: 10, borderBottomWidth: 1, borderColor: "#eee" },
  day: { fontWeight: "bold" },
});
