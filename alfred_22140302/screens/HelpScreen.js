import React from "react";
import { FlatList, View, Text, StyleSheet, SafeAreaView } from "react-native";
import { faqs } from "../data/dummyData";

export default function HelpScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.heading}>Help & Support</Text>
      <FlatList
        data={faqs}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.question}>Q: {item.question}</Text>
            <Text style={styles.answer}>A: {item.answer}</Text>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  heading: { fontSize: 22, fontWeight: "bold", marginBottom: 15 },
  item: { marginBottom: 15 },
  question: { fontWeight: "bold" },
  answer: { marginTop: 3 },
});
