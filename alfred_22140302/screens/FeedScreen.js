import React from "react";
import {
  FlatList,
  TouchableOpacity,
  Text,
  StyleSheet,
  SafeAreaView,
} from "react-native";
import { feedEvents } from "../data/dummyData";

export default function FeedScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.heading}>Campus Feed</Text>
      <FlatList
        data={feedEvents}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.item}
            onPress={() => navigation.navigate("EventDetails", { event: item })}
          >
            <Text style={styles.itemTitle}>{item.title}</Text>
            <Text style={styles.itemDate}>{item.date}</Text>
          </TouchableOpacity>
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
  itemDate: { color: "#666" },
});
