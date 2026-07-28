import React, { useContext } from "react";
import { View, Text, Button, StyleSheet, SafeAreaView } from "react-native";
import { ProfileContext } from "../context/ProfileContext";

export default function ProfileScreen({ navigation }) {
  const { profile } = useContext(ProfileContext);

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.heading}>Profile</Text>
      <Text style={styles.row}>Name: {profile.name}</Text>
      <Text style={styles.row}>Index Number: {profile.indexNumber}</Text>
      <Text style={styles.row}>Programme: {profile.programme}</Text>
      <Text style={styles.row}>Level: {profile.level}</Text>
      <Text style={styles.row}>Bio: {profile.bio}</Text>

      <View style={{ marginTop: 20 }}>
        <Button
          title="Edit Profile"
          onPress={() =>
            navigation.navigate("EditProfile", { profile })
          }
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  heading: { fontSize: 22, fontWeight: "bold", marginBottom: 15 },
  row: { fontSize: 16, marginBottom: 8 },
});
