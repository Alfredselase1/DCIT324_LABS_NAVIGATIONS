import React from "react";
import { FlatList, View, Text, StyleSheet, SafeAreaView } from "react-native";
import { courses } from "../data/dummyData";

export default function CoursesScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.heading}>My Courses</Text>
      <FlatList
        data={courses}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.code}>
              {item.code} - {item.title}
            </Text>
            <Text>{item.credits} credit hours</Text>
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
  code: { fontWeight: "bold", fontSize: 16 },
});
