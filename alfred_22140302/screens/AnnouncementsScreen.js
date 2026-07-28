import React from "react";
import { FlatList, View, Text, StyleSheet, SafeAreaView } from "react-native";
import { announcements } from "../data/dummyData";

export default function AnnouncementsScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.heading}>Announcements</Text>
      <FlatList
        data={announcements}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.itemTitle}>{item.title}</Text>
            <Text style={styles.itemDate}>{item.date}</Text>
            <Text>{item.text}</Text>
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
  itemTitle: { fontWeight: "bold", fontSize: 16 },
  itemDate: { color: "#666", marginBottom: 4 },
});
